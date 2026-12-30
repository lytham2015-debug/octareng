import { initializeApp } from 'firebase/app';
import { connectAuthEmulator, getAuth, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import { connectFirestoreEmulator, initializeFirestore, doc, getDocFromServer, runTransaction, writeBatch, collection, getDocsFromServer, query, orderBy, limit } from 'firebase/firestore';
import type { User } from 'firebase/auth';
import type { UserProfile, LeaderboardUser } from '../types';
import type { LearningAttempt } from './LearningAttempt';

const env = (import.meta.env ?? {}) as Partial<ImportMetaEnv>;
export const isCloudProduction = env.VITE_FIREBASE_MODE === 'cloud';
export const isEmulator = env.VITE_FIREBASE_MODE !== 'cloud-test' && !isCloudProduction;
// A missing build configuration must never connect a public web site to localhost.
if (isEmulator && typeof window !== 'undefined' && !['localhost', '127.0.0.1', '[::1]'].includes(window.location.hostname)) {
  throw new Error('Firebase Cloud chưa được cấu hình cho bản deploy.');
}
const projectId = isEmulator ? 'demo-octareng-test' : env.VITE_FIREBASE_PROJECT_ID;
if (!isEmulator && (!projectId || !env.VITE_FIREBASE_API_KEY || !env.VITE_FIREBASE_AUTH_DOMAIN || !env.VITE_FIREBASE_APP_ID)) {
  throw new Error('Thiếu cấu hình Firebase project thử nghiệm (.env.local).');
}

const app = initializeApp(isEmulator ? {
  apiKey: 'demo-api-key', authDomain: 'demo-octareng-test.firebaseapp.com',
  projectId, appId: '1:000000000000:web:0000000000000000000000'
} : {
  apiKey: env.VITE_FIREBASE_API_KEY, authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId, appId: env.VITE_FIREBASE_APP_ID
}, 'octareng-firebase-test');

export const auth = getAuth(app);
export const db = initializeFirestore(app, { ignoreUndefinedProperties: true });
if (isEmulator) {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
}

const profileRef = (uid: string) => doc(db, 'students', uid);
const rankRef = (uid: string) => doc(db, 'leaderboard', uid);
const rankingFields = (profile: UserProfile) => ({
  xp: profile.xp, level: profile.level, streak: profile.streak
});
export async function fetchFirebaseLeaderboard(): Promise<LeaderboardUser[]> {
  if (!auth.currentUser) return [];
  const ranks = await getDocsFromServer(query(collection(db, 'leaderboard'), orderBy('xp', 'desc'), limit(50)));
  return ranks.docs.map((entry, index) => {
    const data = entry.data();
    return {
      id: entry.id, name: 'Octar-' + entry.id.slice(-6).toUpperCase(),
      className: '', avatar: '🐙', xp: Number(data.xp), level: Number(data.level),
      weeklyStreak: Number(data.streak), rank: index + 1
    };
  });
}
export async function loadOrCreateProfile(identity: User, defaults: UserProfile): Promise<UserProfile> {
  const ref = profileRef(identity.uid);
  return runTransaction(db, async transaction => {
    const snapshot = await transaction.get(ref);
    const profile = snapshot.exists() ? { ...defaults, ...snapshot.data(), id: identity.uid, email: identity.email || '' } as UserProfile : defaults;
    // Commit only the minimal projection; never expose email or a full profile through the leaderboard.
    if (!snapshot.exists()) transaction.set(ref, profile);
    transaction.set(rankRef(identity.uid), rankingFields(profile));
    return profile;
  });
}

export async function persistProfile(profile: UserProfile, attempts: LearningAttempt[] = []): Promise<void> {
  const current = auth.currentUser;
  if (!current || current.uid !== profile.id) throw new Error('Phiên đăng nhập không hợp lệ.');
  const batch = writeBatch(db);
  batch.set(profileRef(current.uid), { ...profile, id: current.uid, email: current.email || '' });
  batch.set(rankRef(current.uid), rankingFields(profile));
  for (const attempt of attempts) {
    if (attempt.studentId !== current.uid) throw new Error('Bài làm không thuộc tài khoản hiện tại.');
    batch.set(doc(db, 'students', current.uid, 'attempts', attempt.id), attempt);
  }
  await batch.commit();
}

// Owner-only query, ordered for a future student history / authorized teacher workflow.
export async function readOwnAttempts(): Promise<LearningAttempt[]> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Vui lòng đăng nhập.');
  const result = await getDocsFromServer(query(collection(db, 'students', uid, 'attempts'), orderBy('submittedAt', 'desc'), limit(100)));
  return result.docs.map(entry => entry.data() as LearningAttempt);
}

export async function readProfile(uid: string): Promise<UserProfile | null> {
  const snapshot = await getDocFromServer(profileRef(uid));
  return snapshot.exists() ? snapshot.data() as UserProfile : null;
}

export function googleSignIn() {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  return signInWithPopup(auth, provider);
}

export function authError(error: unknown): string {
  const code = (error as { code?: string })?.code;
  switch (code) {
    case 'auth/email-already-in-use': return 'Email này đã có tài khoản. Hãy đăng nhập.';
    case 'auth/invalid-email': return 'Địa chỉ email không hợp lệ.';
    case 'auth/weak-password': return 'Mật khẩu không đủ mạnh (ít nhất 6 ký tự).';
    case 'auth/invalid-credential': case 'auth/wrong-password': case 'auth/user-not-found':
      return 'Email hoặc mật khẩu không đúng.';
    case 'auth/popup-closed-by-user': case 'auth/cancelled-popup-request': return 'Bạn đã hủy đăng nhập Google.';
    case 'auth/popup-blocked': return 'Trình duyệt đã chặn cửa sổ Google. Vui lòng cho phép popup.';
    case 'auth/account-exists-with-different-credential': return 'Email đã dùng phương thức đăng nhập khác. Hãy đăng nhập bằng phương thức cũ.';
    case 'auth/too-many-requests': return 'Có quá nhiều lần thử. Vui lòng thử lại sau.';
    case 'auth/network-request-failed': case 'unavailable': case 'firestore/unavailable':
      return 'Không kết nối được Firebase. Kiểm tra mạng hoặc Firebase Emulator.';
    case 'auth/operation-not-allowed': case 'auth/unauthorized-domain':
      return 'Phương thức đăng nhập hoặc tên miền chưa được bật trong Firebase.';
    case 'permission-denied': case 'firestore/permission-denied': return 'Firestore từ chối truy cập. Kiểm tra Security Rules.';
    default: return 'Không thể hoàn tất yêu cầu Firebase. Vui lòng thử lại hoặc kiểm tra cấu hình.';
  }
}
