import assert from 'node:assert/strict';
import { COMPREHENSIVE_UNITS } from '../src/data/comprehensiveUnits';
import { CURRICULUM_VERSION, GS8_SCOPE } from '../src/data/globalSuccess8Scope';
import { generateDynamicUnitData, generateSectionQuestions } from '../src/services/unitQuestionBank';
import type { Question } from '../src/types';

function check(questions: Question[], expected: number) {
  assert.equal(questions.length, expected);
  assert.equal(new Set(questions.map(q => q.id)).size, questions.length);
  for (const q of questions) {
    assert.ok(q.id.startsWith(CURRICULUM_VERSION));
    if (q.type === 'SENTENCE_BUILDING') {
      assert.deepEqual([...q.wordsToOrder!].sort(), String(q.correctAnswer).split(' ').sort());
    } else {
      assert.equal(new Set(q.options).size, q.options!.length, q.id);
      assert.ok(q.options!.includes(String(q.correctAnswer)), q.id);
    }
  }
}
assert.equal(COMPREHENSIVE_UNITS.length, 12);
assert.deepEqual(COMPREHENSIVE_UNITS.map(u=>u.id), GS8_SCOPE.map(s=>s.id));
for (const unit of COMPREHENSIVE_UNITS) {
  for (let i=0;i<3;i++) {
    const active=generateDynamicUnitData(unit,'local-test');
    assert.equal(active.id, unit.id);
    assert.equal(active.grammarSection.title, GS8_SCOPE[unit.id-1].focus);
    assert.equal(active.writingSection.prompt, GS8_SCOPE[unit.id-1].writing[1]);
    check(active.vocabularySection.practiceQuestions,10);
    check(active.grammarSection.practiceQuestions,10);
    check(active.sentenceSection.questions,10);
    check(active.gameSection.gameQuestions,10);
    check(active.readingSection.questions,5);
    check(active.listeningSection!.questions,5);
    const expectedWords = new Set(active.vocabularySection.words.map(w=>w.id.replace(/-w(\d+)$/, '-v$1')));
    assert.ok(active.vocabularySection.practiceQuestions.every(q=>expectedWords.has(q.id)));
    for(const section of ['vocabulary','grammar','sentence','game','reading','listening'] as const) {
      check(generateSectionQuestions(unit.id,section,'local-test').questions, ['reading','listening'].includes(section)?5:10);
    }
  }
  console.log('PASS Unit',unit.id,unit.title);
}
assert.ok(COMPREHENSIVE_UNITS[9].grammarSection.title.includes('đại từ sở hữu'));
assert.ok(!JSON.stringify(COMPREHENSIVE_UNITS[9]).includes('Future Continuous'));
console.log('12/12 units — scope, generation, retry and answer validity');
