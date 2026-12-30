import { CURRICULUM_VERSION } from '../data/globalSuccess8Scope';
import { UserProfile, LearningHistoryItem, UserSettings, LessonType, UnitTopicProgress } from '../types';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, onAuthStateChanged, sendPasswordResetEmail, updateProfile as updateAuthProfile } from 'firebase/auth';
import type { User } from 'firebase/auth';
import type { AttemptDetails, LearningAttempt } from './LearningAttempt';
import { auth, authError, googleSignIn, loadOrCreateProfile, persistProfile } from './FirebaseService';

const DEFAULT_SETTINGS: UserSettings = {
  theme: 'light',
  language: 'vi',
  notifications: true,
  soundEffects: true,
  bgMusic: false,
  reminderEnabled: true,
  reminderTime: '20:00'
};

export const DEFAULT_STUDENT_PROFILE: Omit<UserProfile, 'id' | 'email' | 'fullName' | 'className' | 'avatar'> = {
  level: 1,
  xp: 0,
  coins: 50,
  hearts: 5,
  maxHearts: 5,
  streak: 1,
  lastActiveDate: new Date().toISOString().split('T')[0],
  completedLessons: [],
  completedVocabulary: [],
  completedGrammar: [],
  completedReading: [],
  completedListening: [],
  completedWriting: [],
  completedSpeaking: [],
  lessonStars: {},
  lessonScores: {},
  unlockedUnits: [1],
  totalStudyTime: 0,
  badges: ['badge_first_step'],
  history: [],
  settings: DEFAULT_SETTINGS
};

export class UserService {
  private static profile: UserProfile | null = null;
  private static busy = false;
  private static generation = 0;
  private static writes: Promise<void> = Promise.resolve();
  private static writeError = false;
  // Failed writes stay queued for the same signed-in student and are retried with the next save.
  private static pendingAttempts = new Map<string, LearningAttempt>();
  private static pendingOwner: string | null = null;

  public static getUser(): UserProfile {
    return (this.profile?.id === auth.currentUser?.uid ? this.profile : null) || {
      ...DEFAULT_STUDENT_PROFILE, lastActiveDate: new Date().toISOString().split('T')[0],
      id: 'st_guest', fullName: 'Học sinh', email: '', className: '', avatar: '🐙'
    };
  }

  public static isSessionActive(): boolean {
    return !!this.profile && this.profile.id === auth.currentUser?.uid;
  }

  private static async activate(identity: User, data?: {fullName?: string; className?: string; avatar?: string}): Promise<UserProfile> {
    const defaults: UserProfile = {
      ...DEFAULT_STUDENT_PROFILE, lastActiveDate: new Date().toISOString().split('T')[0],
      id: identity.uid, email: identity.email || '', fullName: data?.fullName || identity.displayName || 'Học sinh',
      className: data?.className || 'Chưa cập nhật lớp', avatar: data?.avatar || '🐙'
    };
    const profile = await loadOrCreateProfile(identity, defaults);
    if (auth.currentUser?.uid !== identity.uid) throw new Error('Phiên đã thay đổi.');
    if (this.pendingOwner !== identity.uid) {
      this.pendingAttempts.clear();
      this.pendingOwner = identity.uid;
      this.writeError = false;
    }
    this.profile = profile;
    return this.checkDailyStreakForUser(profile);
  }

  public static observeSession(onChange: (profile: UserProfile | null) => void, onError: (message: string) => void): () => void {
    let mounted = true;
    const unsubscribe = onAuthStateChanged(auth, async identity => {
      const generation = ++this.generation;
      if (this.busy) return;
      if (!identity) {
        this.profile = null;
        if (mounted) onChange(null);
        return;
      }
      if (this.profile && this.profile.id !== identity.uid) {
        this.profile = null;
        if (mounted) onChange(null);
      }
      try {
        const profile = await this.activate(identity);
        if (mounted && generation === this.generation) onChange(profile);
      } catch (error) {
        if (mounted && generation === this.generation) {
          this.profile = null;
          onChange(null);
          onError(authError(error));
        }
      }
    });
    return () => { mounted = false; unsubscribe(); };
  }

  public static async logout(): Promise<void> {
    // Wait for pending progress writes; do not silently discard failed writes.
    let timeout: ReturnType<typeof setTimeout> | undefined;
    try {
      await Promise.race([this.writes, new Promise<never>((_, reject) => {
        timeout = setTimeout(() => reject(new Error('Đồng bộ chưa hoàn tất. Kiểm tra mạng rồi thử lại.')), 8000);
      })]);
    } finally { if (timeout) clearTimeout(timeout); }
    if (this.writeError || this.pendingAttempts.size) throw new Error('Tiến độ chưa được đồng bộ. Hãy đồng bộ lại ở Hồ sơ trước khi đăng xuất.');
    await signOut(auth);
    this.profile = null;
    this.pendingAttempts.clear();
    this.pendingOwner = null;
  }

  public static async saveUser(user: UserProfile, attempt?: LearningAttempt): Promise<boolean> {
    if (!this.isSessionActive() || user.id !== auth.currentUser?.uid) return false;
    this.profile = user;
    if (attempt) {
      this.pendingOwner = user.id;
      this.pendingAttempts.set(attempt.id, attempt);
    }
    const snapshot = JSON.parse(JSON.stringify(user)) as UserProfile;
    const queuedIds = Array.from(this.pendingAttempts.keys());
    const save = this.writes.then(async () => {
      if (auth.currentUser?.uid !== snapshot.id || this.pendingOwner !== snapshot.id) {
        throw new Error('Phiên đăng nhập đã thay đổi.');
      }
      const pending = queuedIds.map(id => this.pendingAttempts.get(id)).filter((item): item is LearningAttempt => !!item);
      for (let i = 0; i < Math.max(1, pending.length); i += 10) {
        const chunk = pending.slice(i, i + 10);
        await persistProfile(snapshot, chunk);
        for (const item of chunk) this.pendingAttempts.delete(item.id);
      }
    });
    this.writes = save.then(() => { this.writeError = false; }, () => {
      this.writeError = true;
      window.dispatchEvent(new CustomEvent('octareng-sync-error'));
    });
    try { await save; return true; } catch { return false; }
  }

  private static async authenticate(operation: () => Promise<User>, data?: {fullName?: string; className?: string; avatar?: string}): Promise<{success: boolean; message: string; user?: UserProfile}> {
    if (this.busy || this.isSessionActive()) return { success: false, message: 'Vui lòng hoàn tất phiên hiện tại trước.' };
    this.busy = true;
    let identity: User | null = null;
    try {
      identity = await operation();
      const user = await this.activate(identity, data);
      return { success: true, message: 'Đăng nhập thành công!', user };
    } catch (error) {
      if (identity && auth.currentUser?.uid === identity.uid) await signOut(auth).catch(() => {});
      this.profile = null;
      return { success: false, message: authError(error) };
    } finally { this.busy = false; }
  }

  public static registerNewStudent(data: {fullName: string; className: string; email: string; avatar: string; password?: string}) {
    return this.authenticate(async () => {
      const credential = await createUserWithEmailAndPassword(auth, data.email.trim().toLowerCase(), data.password || '');
      // Registration remains valid even if setting the display name fails.
      await updateAuthProfile(credential.user, {displayName: data.fullName}).catch(() => {});
      return credential.user;
    }, data);
  }

  public static authenticateStudent(email: string, password: string, _className?: string) {
    return this.authenticate(async () => (await signInWithEmailAndPassword(auth, email.trim().toLowerCase(), password)).user);
  }

  public static authenticateGoogle(className?: string) {
    return this.authenticate(async () => (await googleSignIn()).user, {className});
  }

  public static async resetPassword(email: string): Promise<void> {
    await sendPasswordResetEmail(auth, email.trim().toLowerCase());
  }

  private static getDaysDifference(dateStr1: string, dateStr2: string): number {
    if (!dateStr1 || !dateStr2) return 999;
    const d1 = new Date(dateStr1 + 'T00:00:00');
    const d2 = new Date(dateStr2 + 'T00:00:00');
    if (isNaN(d1.getTime()) || isNaN(d2.getTime())) return 999;
    const diffTime = d2.getTime() - d1.getTime();
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
  }

  public static updateProfile(updates: Partial<UserProfile>): UserProfile {
    const user = this.getUser();
    const updated = { ...user, ...updates };
    this.saveUser(updated);
    return updated;
  }

  public static checkDailyStreak(): UserProfile {
    const user = this.getUser();
    return this.checkDailyStreakForUser(user);
  }

  public static checkDailyStreakForUser(user: UserProfile): UserProfile {
    const today = new Date().toISOString().split('T')[0];

    if (!user.lastActiveDate) {
      return user;
    }

    if (user.lastActiveDate === today) {
      return user;
    }

    const diffDays = this.getDaysDifference(user.lastActiveDate, today);

    let updatedStreak = user.streak || 0;
    let updatedStreakFreeze = user.streakFreezeCount || 0;

    if (diffDays > 1) {
      if (updatedStreakFreeze > 0) {
        // Protected by streak freeze!
        updatedStreakFreeze -= 1;
      } else {
        // Skipped 1 or more days -> Streak resets to 0 until completing a task again
        updatedStreak = 0;
      }
    }

    const updatedUser: UserProfile = {
      ...user,
      streak: updatedStreak,
      streakFreezeCount: updatedStreakFreeze,
      hearts: user.maxHearts // refill hearts on new day
    };

    if (updatedStreak !== user.streak || user.hearts !== user.maxHearts) {
      this.saveUser(updatedUser);
    }
    return updatedUser;
  }

  public static addRewards(xpGained: number, coinsGained: number): { user: UserProfile; leveledUp: boolean } {
    const user = this.getUser();
    let newXP = user.xp + xpGained;
    let newCoins = user.coins + coinsGained;
    let newLevel = user.level;
    let leveledUp = false;

    const xpForNextLevel = newLevel * 150;
    if (newXP >= xpForNextLevel) {
      newLevel += 1;
      leveledUp = true;
    }

    const updated = {
      ...user,
      xp: newXP,
      coins: newCoins,
      level: newLevel
    };

    this.saveUser(updated);
    return { user: updated, leveledUp };
  }

  public static deductHeart(): { user: UserProfile; outOfHearts: boolean } {
    const user = this.getUser();
    const newHearts = Math.max(0, user.hearts - 1);
    const updated = { ...user, hearts: newHearts };
    this.saveUser(updated);
    return { user: updated, outOfHearts: newHearts === 0 };
  }

  public static refillHearts(): UserProfile {
    const user = this.getUser();
    const updated = { ...user, hearts: user.maxHearts };
    this.saveUser(updated);
    return updated;
  }

  private static makeAttempt(
    user: UserProfile, kind: LearningAttempt['kind'], activityId: string, unitId: number | null,
    title: string, section: string, score: number, details: AttemptDetails
  ): LearningAttempt {
    return {
      schemaVersion: 1, id: crypto.randomUUID(), studentId: user.id, kind, activityId, unitId, title, section,
      submittedAt: new Date().toISOString(), score: Math.min(100, Math.max(0, Math.round(score))),
      durationSeconds: details.durationSeconds, answers: details.answers,
      ...(details.writing ? { writing: details.writing } : {})
    };
  }

  public static recordSpeakingAttempt(activityId: string, title: string, score: number, details: AttemptDetails): void {
    if (!this.isSessionActive()) return;
    const user = this.getUser();
    this.saveUser(user, this.makeAttempt(user, 'speaking', activityId, null, title, 'SPEAKING', score, details));
  }

  public static recordLessonCompletion(
    lessonId: string, 
    lessonTitle: string, 
    unitTitle: string, 
    unitId: number,
    score: number, 
    xpEarned: number, 
    coinsEarned: number,
    lessonType?: LessonType,
    details?: AttemptDetails
  ): { user: UserProfile; leveledUp: boolean } {
    const user = this.getUser();
    
    let stars = 1;
    if (score >= 90) stars = 3;
    else if (score >= 70) stars = 2;

    const updatedCompletedLessons = Array.from(new Set([...(user.completedLessons || []), lessonId]));
    const updatedStars = { ...(user.lessonStars || {}), [lessonId]: Math.max((user.lessonStars || {})[lessonId] || 0, stars) };
    const updatedScores = { ...(user.lessonScores || {}), [lessonId]: Math.max((user.lessonScores || {})[lessonId] || 0, score) };
    const updatedUnlockedUnits = Array.from(new Set([...(user.unlockedUnits || [1]), unitId, unitId + 1]));

    const vocabList = Array.from(user.completedVocabulary || []);
    const grammarList = Array.from(user.completedGrammar || []);
    const readingList = Array.from(user.completedReading || []);
    const listeningList = Array.from(user.completedListening || []);
    const writingList = Array.from(user.completedWriting || []);
    const speakingList = Array.from(user.completedSpeaking || []);

    if (lessonType === 'VOCABULARY' && !vocabList.includes(lessonId)) vocabList.push(lessonId);
    if (lessonType === 'GRAMMAR' && !grammarList.includes(lessonId)) grammarList.push(lessonId);
    if (lessonType === 'READING' && !readingList.includes(lessonId)) readingList.push(lessonId);
    if (lessonType === 'LISTENING' && !listeningList.includes(lessonId)) listeningList.push(lessonId);
    if (lessonType === 'WRITING' && !writingList.includes(lessonId)) writingList.push(lessonId);
    if (lessonType === 'SPEAKING' && !speakingList.includes(lessonId)) speakingList.push(lessonId);

    const newHistoryItem: LearningHistoryItem = {
      id: `h_${Date.now()}`,
      lessonId,
      lessonTitle,
      unitTitle,
      completedAt: new Date().toLocaleDateString('vi-VN'),
      score,
      xpEarned,
      coinsEarned
    };

    let newXP = user.xp + xpEarned;
    let newCoins = user.coins + coinsEarned;
    let newLevel = user.level;
    let leveledUp = false;

    if (newXP >= newLevel * 150) {
      newLevel += 1;
      leveledUp = true;
    }

    const today = new Date().toISOString().split('T')[0];
    let newStreak = user.streak || 0;
    if (user.lastActiveDate !== today) {
      if (!user.lastActiveDate) {
        newStreak = 1;
      } else {
        const diffDays = this.getDaysDifference(user.lastActiveDate, today);
        if (diffDays === 1) {
          newStreak = (user.streak || 0) + 1;
        } else {
          newStreak = 1;
        }
      }
    }

    const updatedUser: UserProfile = {
      ...user,
      xp: newXP,
      coins: newCoins,
      level: newLevel,
      streak: newStreak,
      lastActiveDate: today,
      completedLessons: updatedCompletedLessons,
      completedVocabulary: vocabList,
      completedGrammar: grammarList,
      completedReading: readingList,
      completedListening: listeningList,
      completedWriting: writingList,
      completedSpeaking: speakingList,
      lessonStars: updatedStars,
      lessonScores: updatedScores,
      unlockedUnits: updatedUnlockedUnits,
      totalStudyTime: (user.totalStudyTime || 0) + 5,
      history: [newHistoryItem, ...(user.history || [])]
    };
    
    this.saveUser(updatedUser, details ? this.makeAttempt(user, 'lesson', lessonId, unitId, lessonTitle, lessonType || 'LESSON', score, details) : undefined);
    return { user: updatedUser, leveledUp };
  }

  public static getUnitTopicProgress(unitId: number): UnitTopicProgress {
    const user = this.getUser();
    const existing = user.unitTopicProgress?.[unitId];
    if (existing) return existing;
    return {
      unitId,
      vocabScore: 0,
      vocabularyScore: 0,
      grammarScore: 0,
      readingScore: 0,
      sentenceScore: 0,
      writingScore: 0,
      gameScore: 0,
      totalScore: 0,
      isCompleted: false,
      stars: 0,
      unlockedSections: ['VOCABULARY', 'GRAMMAR', 'READING', 'LISTENING', 'SENTENCE', 'WRITING', 'GAME']
    };
  }

  public static recordUnitTopicSectionCompletion(
    unitId: number,
    unitTitle: string,
    sectionType: 'vocabulary' | 'grammar' | 'reading' | 'listening' | 'sentence' | 'writing' | 'game',
    sectionName: string,
    score: number, // 0 - 100
    xpEarned: number,
    coinsEarned: number,
    details?: AttemptDetails
  ): { user: UserProfile; progress: UnitTopicProgress; leveledUp: boolean } {
    const user = this.getUser();
    const currentProgress = this.getUnitTopicProgress(unitId);

    const scoreKeyMap = {
      vocabulary: 'vocabularyScore',
      grammar: 'grammarScore',
      reading: 'readingScore',
      listening: 'listeningScore',
      sentence: 'sentenceScore',
      writing: 'writingScore',
      game: 'gameScore'
    } as const;

    const key = scoreKeyMap[sectionType];
    const oldScore = currentProgress[key] || 0;
    const newScore = Math.max(oldScore, score);

    const updatedUnitProgress: UnitTopicProgress = {
      ...currentProgress,
      [key]: newScore
    };

    const total = 
      (updatedUnitProgress.vocabularyScore || 0) +
      (updatedUnitProgress.grammarScore || 0) +
      (updatedUnitProgress.readingScore || 0) +
      (updatedUnitProgress.listeningScore || 0) +
      (updatedUnitProgress.sentenceScore || 0) +
      (updatedUnitProgress.writingScore || 0) +
      (updatedUnitProgress.gameScore || 0);

    updatedUnitProgress.totalScore = total;
    updatedUnitProgress.lastCompletedAt = new Date().toISOString();

    let stars = 0;
    if (total >= 500) stars = 3;
    else if (total >= 300) stars = 2;
    else if (total >= 150) stars = 1;
    updatedUnitProgress.stars = stars;

    if (total >= 300) {
      updatedUnitProgress.isCompleted = true;
    }

    const allUnitProgress = {
      ...(user.unitTopicProgress || {}),
      [unitId]: updatedUnitProgress
    };

    // Add to history
    const historyItem: LearningHistoryItem = {
      id: `ut_${unitId}_${sectionType}_${Date.now()}`,
      lessonId: `unit_${unitId}_${sectionType}`,
      lessonTitle: `Unit ${unitId}: ${sectionName}`,
      unitTitle: unitTitle,
      completedAt: new Date().toLocaleDateString('vi-VN'),
      score,
      xpEarned,
      coinsEarned
    };

    let newXP = user.xp + xpEarned;
    let newCoins = user.coins + coinsEarned;
    let newLevel = user.level;
    let leveledUp = false;

    if (newXP >= newLevel * 150) {
      newLevel += 1;
      leveledUp = true;
    }

    const today = new Date().toISOString().split('T')[0];
    let newStreak = user.streak || 0;
    if (user.lastActiveDate !== today) {
      if (!user.lastActiveDate) {
        newStreak = 1;
      } else {
        const diffDays = this.getDaysDifference(user.lastActiveDate, today);
        if (diffDays === 1) {
          newStreak = (user.streak || 0) + 1;
        } else {
          newStreak = 1;
        }
      }
    }

    const updatedUnlockedUnits = Array.from(new Set([...(user.unlockedUnits || [1]), unitId, unitId + 1]));

    const updatedUser: UserProfile = {
      ...user,
      xp: newXP,
      coins: newCoins,
      level: newLevel,
      streak: newStreak,
      lastActiveDate: today,
      unitTopicProgress: allUnitProgress,
      unlockedUnits: updatedUnlockedUnits,
      totalStudyTime: (user.totalStudyTime || 0) + 5,
      history: [historyItem, ...(user.history || [])]
    };

    this.saveUser(updatedUser, details ? this.makeAttempt(user, 'unit-section', `${CURRICULUM_VERSION}:unit_${unitId}_${sectionType}`, unitId, sectionName, sectionType.toUpperCase(), score, details) : undefined);
    return { user: updatedUser, progress: updatedUnitProgress, leveledUp };
  }
}
