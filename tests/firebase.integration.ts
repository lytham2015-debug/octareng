// Run ONLY against the demo emulators, never a cloud Firebase project.
import assert from 'node:assert/strict';
import { initializeApp, deleteApp } from 'firebase/app';
import { getAuth, connectAuthEmulator, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, sendPasswordResetEmail } from 'firebase/auth';
import { getFirestore, connectFirestoreEmulator, doc, getDocFromServer, setDoc, terminate, collection, getDocsFromServer, writeBatch, query, orderBy } from 'firebase/firestore';

const config = { projectId: 'demo-octareng-test', apiKey: 'demo-api-key', appId: '1:000000000000:web:0000000000000000000000' };
function client(name: string) {
  const app = initializeApp(config, name);
  const auth = getAuth(app);
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
  const db = getFirestore(app);
  connectFirestoreEmulator(db, '127.0.0.1', 8080);
  return {app, auth, db};
}
const a = client('student-a'), b = client('student-b');
const stamp = Date.now();
const emailA = `qa-a-${stamp}@example.test`, emailB = `qa-b-${stamp}@example.test`;
const password = 'TestOnly!1234';
let passed = 0;
const pass = (message: string) => { passed++; console.log('PASS', message); };
const denied = (error: any) => error?.code === 'permission-denied';

try {
  const accountA = await createUserWithEmailAndPassword(a.auth, emailA, password);
  const uidA = accountA.user.uid;
  const refA = doc(a.db, 'students', uidA);
  const batch = writeBatch(a.db);
  batch.set(refA, {id: uidA, email: emailA, xp: 25, coins: 50, level: 1, streak: 2});
  batch.set(doc(a.db, 'leaderboard', uidA), {xp:25, level:1, streak:2});
  await batch.commit();
  pass('register and save private student progress');
  await signOut(a.auth);
  await assert.rejects(() => getDocFromServer(refA), denied);
  pass('unauthenticated read denied');
  await assert.rejects(() => signInWithEmailAndPassword(a.auth, emailA, 'wrong-password'));
  assert.equal(a.auth.currentUser, null);
  pass('incorrect password rejected');
  const signedIn = await signInWithEmailAndPassword(a.auth, emailA, password);
  assert.equal(signedIn.user.uid, uidA);
  assert.equal((await getDocFromServer(refA)).data()?.xp, 25);
  pass('same UID and saved progress after login');
  await sendPasswordResetEmail(a.auth, emailA);
  pass('password reset request accepted by emulator');
  const accountB = await createUserWithEmailAndPassword(b.auth, emailB, password);
  const uidB = accountB.user.uid;
  assert.notEqual(uidA, uidB);
  await setDoc(doc(b.db, 'students', uidB), {id: uidB, email: emailB, xp: 0});
  await assert.rejects(() => getDocFromServer(doc(b.db, 'students', uidA)), denied);
  await assert.rejects(() => setDoc(doc(b.db, 'students', uidA), {id: uidA, email: emailA, xp: 999}), denied);
  pass('student B cannot read or write student A');
  const ranking = await getDocsFromServer(query(collection(b.db, 'leaderboard'), orderBy('xp', 'desc')));
  const entry = ranking.docs.find(d => d.id === uidA);
  assert.deepEqual(entry?.data(), {xp:25, level:1, streak:2});
  pass('authenticated leaderboard shows anonymous metrics only');
  await assert.rejects(() => setDoc(doc(b.db, 'leaderboard', uidA), {xp:999, level:1, streak:2}), denied);
  await assert.rejects(() => setDoc(doc(a.db, 'leaderboard', uidA), {xp:999, level:1, streak:2}), denied);
  await assert.rejects(() => setDoc(doc(a.db, 'leaderboard', uidA), {xp:25, level:1, streak:2, email:emailA}), denied);
  pass('ranking forgery and private fields denied');
  await signOut(b.auth);
  await assert.rejects(() => getDocsFromServer(collection(b.db, 'leaderboard')), denied);
  pass('unauthenticated ranking read denied');
  await assert.rejects(() => getDocsFromServer(collection(a.db, 'students')), denied);
  pass('private student collection cannot be listed');
  await assert.rejects(() => setDoc(refA, {id: uidB, email: emailA, xp: 10}), denied);
  await assert.rejects(() => setDoc(refA, {id: uidA, email: emailB, xp: 10}), denied);
  pass('forged profile UID/email rejected');
  await signOut(a.auth);
  await assert.rejects(() => createUserWithEmailAndPassword(a.auth, emailA, password));
  pass('duplicate email rejected');
  console.log(`${passed}/12 checks passed`);
} finally {
  for (const c of [a, b]) {
    await signOut(c.auth).catch(() => {});
    await terminate(c.db);
    await deleteApp(c.app);
  }
}
