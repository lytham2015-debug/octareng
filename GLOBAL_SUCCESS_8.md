# OctarEng — Global Success 8 aligned curriculum
Version: gs8-aligned-v1

## Scope
Topics and language objectives aligned with the publisher's English 8 Global Success curriculum (teacher training material and public curriculum overview).
Official textbook: https://taphuan.nxbgd.vn/tap-huan/doc-sach/sgk-tieng-anh-8-global-success.4879728870#page=0
Examples, vocabulary selections, original reading passages, dialogues, quizzes and writing prompts are supplementary learning materials, not a reproduction of the textbook. This is not an official publisher-endorsed product.

The active seven-section runner and its regeneration paths use the new curriculum; the legacy banks remain in the repository, not in the active 12-unit flow. One original passage and dialogue per unit, each with five questions, are provided; retries shuffle their answers rather than changing the passage. Grammar, vocabulary, sentence and game sessions select ten items. The pronunciation and speaking objectives are study guidance, not a new graded phonetics/speaking module. Writing has a prompt and planning guide rather than a model essay. Vocabulary cards contain definitions, not a complete IPA/example bank.

## Compatibility
Unit numbers, profile data, aggregate progress, 700-point scale and existing saved work stay unchanged. New attempt activity IDs are prefixed with gs8-aligned-v1, and new question IDs carry the version. Old aggregate scores remain historical scores, not proof of completion under the revised curriculum. No new Firestore rules, collections or production deploy are included. Requires the preceding detailed-learning-attempts patch.

## Local validation
```sh
npm run lint
node --import tsx tests/curriculum.integration.ts
npm run build
npm run dev
```
In local test mode, open all seven tabs of any unit, especially units 5, 6, 7 and 10. Submit both a reading and a writing attempt, check Firebase's students/{uid}/attempts, sign out and sign back in to verify progress. Try regeneration, audio playback, game, and viewing on mobile. Do not deploy before testing.
