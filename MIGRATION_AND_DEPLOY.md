# OctarEng – Firebase release candidate: do not merge/deploy until cutover checks pass

The original ZIP corresponds to main commit a6bb9ab3a6468f9493c85699683b1c4619a9d554. This candidate includes Firebase Authentication, updated login UI, an anonymous Firestore leaderboard and a non-destructive migration utility. The old Sheets API is disabled on this candidate because its authentication is not appropriate for cloud migration. The existing production site is unaffected until deployment.

## 1. Prepare migration input (administrator)

Open the actual Google Sheet used by the deployed app (Students tab). Make a private copy and remove the full passwordHash/password column from the **copy only**. Do NOT send or commit any password, credential, private key or student data in a chat or repository. Export only the sanitized Students tab to CSV, kept outside the project (e.g. Downloads/students-safe.csv). Headers correspond to the original Apps Script HEADERS, except passwordHash. The importer validates each row, including duplicate email and malformed numbers/lists. It preserves XP, coins, hearts, level, streak, badges, completedLessons, name, class, email and current unit (constructs unlocked units), legacy average score/lesson metadata; it cannot recover lesson-level details that were never in the Sheet. Check the real columns before proceeding.

```bash
npm ci
npm run migrate:students -- --project demo-octareng-test --csv /absolute/path/to/students-safe.csv
```

The command above validates CSV only, doesn't access any Firebase project. For **cloud test** use the confirmed Firebase project and Google Application Default Credentials (ADC) of a permitted administrator with Firebase Authentication Admin and Firestore read/write access. Never download or share a service-account private key. Use ADC from local gcloud authentication if appropriate. Review permissions and project identity before running; see official Firebase Admin SDK documentation.

```bash
npm run migrate:students -- --project YOUR_CONFIRMED_FIREBASE_PROJECT_ID --csv /absolute/path/to/students-safe.csv --plan
```

Plan only reads account/profile conflicts, never writes. Review any duplicate/existing account manually; no record is overwritten or automatically linked to a pre-existing UID. Do not apply while there are conflicts. Create a pre-migration backup and confirm target project (a separate staging project recommended), review totals. Only then:

```bash
npm run migrate:students -- --project YOUR_CONFIRMED_FIREBASE_PROJECT_ID --csv /absolute/path/to/students-safe.csv --apply --confirm-project YOUR_CONFIRMED_FIREBASE_PROJECT_ID
```

Do NOT run yet against a real production database. Apply creates new Firebase Authentication identities with unshared random passwords, and Firestore student/leaderboard documents with deterministic legacy UID. The old password is never copied. Students must reset via Forgot Password, or use Google where provider/account matching is supported. Test reset and returning Google accounts in staging. Existing Auth accounts with differing UIDs are reported as conflicts, never overwritten. Rerunning resumes missing profiles for deterministic migration accounts and skips already imported profiles. The Sheet is not modified.

The leaderboard keeps XP ranking using a separate collection with only xp, level, streak. It shows aliases like Octar-XXXXXX instead of exposing other students' emails, full names, classes or private records to all signed-in users. Own profile name is visible to oneself. Private students collection remains get-own only. Client-side score submission is still not tamper-proof; server-side validation is needed before using scores for high-stakes awards.

## 2. Stage Cloud Run

- Confirm existing Google Cloud project, service name, region, URL and deployed revision. Record current traffic split and existing runtime secrets; DO NOT share secrets in chat.
- Apply new Firestore rules on the **staging** Firebase project first. Test with fake records, migration plan/apply against emulator or staging data. Verify Auth + Firestore + leaderboard using Google and Email/Password, cross-account denials, refresh, old migrated account reset (first login), learning, AI APIs.
- Add staging hostname to Firebase Authentication Authorized domains. Build-time VITE_FIREBASE vars must be set at build, not merely runtime; use VITE_FIREBASE_MODE=cloud-test for a staging app. Cloud Run starts `npm start` (production static files), listens on injected PORT and 0.0.0.0. Configure existing Gemini key at runtime via secure configuration. No production keys go into Git.
- Production cutover: select production Firebase target and confirmed migration export, review/resolve every collision, back up old data, freeze writes briefly and confirm final counts, apply migration deliberately, remove legacy Apps Script public access after successful verification. Configure VITE_FIREBASE_MODE=cloud for production build; add actual authorized hostname (never authorize localhost on production). Use current Cloud Run service; deploy as new no-traffic revision, validate revision tag first then promote traffic deliberately. Roll back traffic to last healthy revision if failures occur (data writes may need reconciliation). The old Google Sheets database must remain backed up.
- Do not merge or push this candidate to main before completing these checks, especially when AI Studio is synced with main. Keep branch feature/firebase-auth as a draft PR. Review existing AI service authentication, performance, and student privacy before a public launch.
