# Firebase: detailed submitted learning attempts (test branch)

## Data model
The existing `students/{uid}` profile, progress and anonymous leaderboard remain unchanged.
Each submitted lesson, Unit section or completed speaking evaluation creates a separate document:
`students/{uid}/attempts/{randomUUID}`.

- schemaVersion, id, studentId, activityId, unitId, title, section, kind
- submittedAt (client ISO time), durationSeconds (elapsed time, includes pauses), score (0–100)
- answers: displayed question snapshot, options, selected/typed answer (null if unanswered), expected answer, correctness and feedback
- writing (when present): submitted essay, prompt, assessment feedback, corrected text, strengths, improvements, suggestions, automated/fallback assessment flag

Separate submissions preserve retakes, including generated question text. Long text fields are bounded (essay input 12,000 characters; other text may be shortened). Speaking stores recognized text and feedback, not raw audio. No drafts or AI chat transcripts are collected by this change. Old Sheets data does not contain these details, so migration cannot reconstruct historical responses.

## Security and synchronization
Only the authenticated owner can read/list/create their submissions. A submitted document can be retried with identical content but cannot be edited or deleted by the student client. Administrator access must be explicitly restricted to authorized educators/operators; there is no teacher dashboard or teacher client grant yet. Do not share students' personal data in Git or chat. Determine notice/consent, retention, access and deletion procedures before real deployment.

Profile, ranking and queued attempt writes are batched. Failed submissions stay in memory and can be retried via manual sync while the tab is open; reload/close during an interrupted sync can still lose unsynced work. Cross-device concurrent updates to profile summaries may overwrite one another; individual submitted attempt documents have distinct IDs. Client-side scores, times and answers are not server-verified and must not be treated as tamper-proof examination or research evidence. The writing fallback flag distinguishes local/server heuristic evaluation from normal automated evaluation.

## Local testing
Keep the app in default emulator mode (do NOT point at the real Firebase project).
Terminal 1: `npm run emulators`
Terminal 2: `npm run test:auth` and `node --import tsx tests/attempts.service.ts`
Terminal 3: `npm run dev` then open http://localhost:3101.
Sign in as a fake student, submit a quiz, submit a writing assignment, retry a quiz, and verify that each creates a distinct attempts document; reload and log in again. Test speaking with a supported microphone/browser (no audio storage). Verify progress, ranking and sync failure feedback.
For a separate Firebase Cloud staging project only, publish updated rules first and test with fake records. Do not change production rules or merge main until data migration and staging verification are complete.
