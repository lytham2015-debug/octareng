import { getGS8Skills } from './globalSuccess8Skills';
import type { Question, UnitTopicComprehensive, VocabWord } from '../types';
import { CURRICULUM_VERSION, getGS8Scope, type Item } from './globalSuccess8Scope';

const complete = ([sentence, correct]: Item) =>
  sentence.replace('___', correct === '—' ? '' : correct).replace(/\s+/g, ' ').trim().replace(/^\p{Ll}/u, c => c.toUpperCase());

function mc(id: string, prompt: string, correct: string, wrong: string[], explanation: string): Question {
  return { id, type: 'MULTIPLE_CHOICE', prompt, options: [correct, ...wrong], correctAnswer: correct, explanation };
}

export function scopePractice(id: number) {
  const scope = getGS8Scope(id);
  if (!scope) return undefined;
  const prefix = CURRICULUM_VERSION + '-u' + id;
  const words: VocabWord[] = scope.words.map(([word, meaning], i) => ({ id: prefix + '-w' + i, word, meaning }));
  const vocabulary = words.map((w, i) => {
    const wrong = Array.from(new Set(words.filter(x => x.meaning !== w.meaning).map(x => x.meaning)));
    return mc(prefix + '-v' + i, 'Chọn nghĩa của “' + w.word + '”.', w.meaning, [wrong[i % wrong.length], wrong[(i + 5) % wrong.length]], w.word + ': ' + w.meaning);
  });
  const grammar = scope.grammar.map((item, i) => {
    const [sentence, correct, a, b] = item;
    return mc(prefix + '-g' + i, sentence, correct, [a, b], complete(item) + ' — ' + scope.explanation);
  });
  // Reported speech questions contain a model utterance as well as the answer.
  // Keep those as transformation MC questions instead of scrambling two sentences together.
  const sentence: Question[] = scope.grammar.map((item, i) => {
    const completed = complete(item);
    if (/[.!?] .+/.test(completed) || completed.includes('"')) return { ...grammar[i], id: prefix + '-s' + i };
    const tokens = completed.split(' ');
    return { id: prefix + '-s' + i, type: 'SENTENCE_BUILDING', prompt: 'Sắp xếp các từ thành câu hoàn chỉnh.', wordsToOrder: tokens, correctAnswer: completed, explanation: scope.explanation };
  });
  const game = [...grammar, ...vocabulary].map((q, i) => ({ ...q, id: prefix + '-game' + i }));
  return { scope, words, vocabulary, grammar, sentence, game };
}

// Replace the active unit content while preserving persistent unit IDs.
export function alignGS8Unit(base: UnitTopicComprehensive): UnitTopicComprehensive {
  const p = scopePractice(base.id);
  if (!p) return base;
  const { scope, words, vocabulary, grammar, sentence, game } = p;
  const skills = getGS8Skills(base.id);
  return {
    ...base,
    description: 'Từ vựng theo chủ đề ' + base.title + '; ' + scope.focus + '.',
    vocabularySection: { title: 'Từ vựng: ' + base.title, words, practiceQuestions: vocabulary },
    grammarSection: {
      title: scope.focus,
      rules: [{ id: CURRICULUM_VERSION + '-rule-' + base.id, title: scope.focus, explanation: scope.explanation, examples: scope.grammar.slice(0, 3).map(item => ({ en: complete(item), vi: 'Đáp án: ' + item[1] })) }],
      practiceQuestions: grammar
    },
    readingSection: skills?.reading || base.readingSection,
    listeningSection: skills?.listening || base.listeningSection,
    sentenceSection: { title: 'Luyện câu: ' + scope.focus, instruction: 'Sắp xếp hoặc hoàn thành câu.', questions: sentence },
    writingSection: {
      title: scope.writing[0], prompt: scope.writing[1], promptVi: scope.writing[2], guide: scope.writing[3],
      targetWords: base.writingSection.targetWords, suggestedKeywords: scope.keywords, suggestedStructures: []
    },
    gameSection: { ...base.gameSection, description: 'Ôn từ vựng và ngữ pháp trọng tâm của Unit.', gameQuestions: game, pairs: undefined }
  };
}
