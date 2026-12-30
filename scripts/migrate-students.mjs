// Authorized operator only. Source CSV MUST be a sanitized copy of the Students tab.
// No passwords, old hashes, service account keys or student records should be committed.
import fs from 'node:fs';
import { createHash, randomBytes } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { parse } from 'csv-parse/sync';
import { initializeApp, deleteApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore } from 'firebase-admin/firestore';

const args = process.argv.slice(2);
const value = name => args[args.indexOf(name) + 1];
const project = args.includes('--project') ? value('--project') : '';
const file = args.includes('--csv') ? value('--csv') : '';
const apply = args.includes('--apply'), plan = args.includes('--plan');
if (!file || !project || (apply && (!args.includes('--confirm-project') || value('--confirm-project') !== project))) {
  throw new Error('Usage: npm run migrate:students -- --project PROJECT --csv /path/students.csv [--plan | --apply --confirm-project PROJECT]');
}
if (apply && plan) throw new Error('Choose only one of --plan or --apply.');
const parsed = parse(fs.readFileSync(file), { bom: true, skip_empty_lines: true, trim: true });
const header = (parsed.shift() || []).map(String);
if (header.some(field => /pass(?:word|wd)?|credential|secret/i.test(field))) throw new Error('Remove credential/password columns from the CSV copy first.');
if (new Set(header).size !== header.length) throw new Error('Duplicate CSV column headings.');
for (const field of ['studentId','fullName','class','email','avatar','xp','coins','hearts','level','currentUnit','completedLessons','badges','streakDays']) {
  if (!header.includes(field)) throw new Error('Missing CSV column: ' + field);
}
const seen = new Set();
const rows = parsed.map((cells, index) => {
  const line = index + 2;
  if (cells.length !== header.length) throw new Error('Inconsistent columns at row ' + line);
  const row = Object.fromEntries(header.map((k,i) => [k, cells[i]]));
  const email = row.email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || seen.has(email)) throw new Error('Invalid or duplicate email at row ' + line);
  seen.add(email);
  if (!row.studentId || !row.fullName) throw new Error('Missing student ID or name at row ' + line);
  const number = (key, min = 0, max = Number.MAX_SAFE_INTEGER) => {
    const n = Number(row[key]);
    if (row[key] === '' || !Number.isFinite(n) || n < min || n > max) throw new Error('Invalid ' + key + ' at row ' + line);
    return n;
  };
  const list = key => {
    let decoded;
    try { decoded = JSON.parse(row[key] || '[]'); } catch { throw new Error('Invalid JSON in ' + key + ' at row ' + line); }
    if (!Array.isArray(decoded) || decoded.some(x => typeof x !== 'string')) throw new Error('Malformed list in ' + key + ' at row ' + line);
    return [...new Set(decoded)];
  };
  const currentUnit = Math.floor(number('currentUnit',1,12));
  const lastActiveDate = row.lastLogin && /^\d{4}-\d{2}-\d{2}/.test(row.lastLogin) ? row.lastLogin.slice(0,10) : new Date().toISOString().slice(0,10);
  const id = 'legacy_' + createHash('sha256').update(project + ':' + email).digest('hex').slice(0,40);
  const legacyAverageScore = row.averageScore ? number('averageScore',0,100) : null;
  return { line, id, profile: {
    id, email, fullName: row.fullName, className: row.class, avatar: row.avatar || '🐙',
    xp: number('xp'), coins: number('coins'), hearts: number('hearts',0,5), maxHearts: 5, level: number('level',1),
    streak: number('streakDays'), lastActiveDate, completedLessons: list('completedLessons'), badges: list('badges'),
    completedVocabulary: [], completedGrammar: [], completedReading: [], completedListening: [], completedWriting: [], completedSpeaking: [],
    lessonStars: {}, lessonScores: {}, unlockedUnits: Array.from({length:currentUnit},(_,i)=>i+1),
    history: [], totalStudyTime: 0, settings: { theme:'light', language:'vi', notifications:true, soundEffects:true, bgMusic:false, reminderEnabled:true, reminderTime:'20:00' },
    legacyStudentId: row.studentId, legacyAverageScore, legacyCurrentLesson: row.currentLesson || ''
  }};
});
console.log('Validated ' + rows.length + ' records. No student email, name or password printed.');
if (!apply && !plan) {
  console.log('Validation only; nothing read from or written to Firebase.');
  process.exit(0);
}
const emulator = project.startsWith('demo-');
if (emulator && (!process.env.FIREBASE_AUTH_EMULATOR_HOST || !process.env.FIRESTORE_EMULATOR_HOST)) throw new Error('Demo project requires both emulator hosts.');
if (!emulator && (process.env.FIREBASE_AUTH_EMULATOR_HOST || process.env.FIRESTORE_EMULATOR_HOST)) throw new Error('Remove emulator environment variables before cloud migration.');
// Preflight ALL rows before the first mutation. A concurrent account creation can
// still cause an individual failure; never replace an existing record.
if (apply) {
  const check = spawnSync(process.execPath, [process.argv[1], '--project', project, '--csv', file, '--plan'], {stdio:'inherit'});
  if (check.error || check.status !== 0) throw new Error('Preflight failed; no migration writes attempted.');
}
const app = initializeApp({projectId: project});
const auth = getAuth(app), db = getFirestore(app);
let imported = 0, already = 0, ready = 0, conflicts = 0;
try {
  for (const record of rows) {
    const { id, line, profile } = record;
    try {
      let existing;
      try { existing = await auth.getUserByEmail(profile.email); } catch (error) { if (error.code !== 'auth/user-not-found') throw error; }
      if (existing && existing.uid !== id) {
        conflicts++; console.log('REVIEW row ' + line + ': email already exists with a different UID. No changes.'); continue;
      }
      const doc = db.doc('students/' + id);
      const rank = db.doc('leaderboard/' + id);
      const saved = await doc.get();
      if (saved.exists) {
        if (saved.data().legacyStudentId === profile.legacyStudentId && existing?.uid === id) already++;
        else { conflicts++; console.log('REVIEW row ' + line + ': existing profile. No changes.'); }
        continue;
      }
      const savedRank = await rank.get();
      if (savedRank.exists) { conflicts++; console.log('REVIEW row ' + line + ': existing ranking entry. No changes.'); continue; }
      ready++;
      if (!apply) continue;
      if (!existing) {
        // No migration of legacy passwords. Each account gets a cryptographic secret which is never printed.
        // Student uses Firebase "Forgot Password" or supported Google sign-in, proving email ownership.
        await auth.createUser({ uid:id, email:profile.email, emailVerified:false, displayName:profile.fullName, password:randomBytes(32).toString('base64url') });
      }
      const batch = db.batch();
      batch.create(doc, profile);
      batch.create(rank, {xp:profile.xp, level:profile.level, streak:profile.streak});
      await batch.commit();
      imported++;
    } catch (error) {
      conflicts++; console.log('REVIEW row ' + line + ': migration error (' + (error.code || 'unknown') + '); no existing profile overwritten.');
    }
  }
  console.log(JSON.stringify({ mode:apply?'apply':'plan',total:rows.length,ready,imported,already,conflicts }));
  if (conflicts) process.exitCode = 2;
} finally { await db.terminate(); await deleteApp(app); }
