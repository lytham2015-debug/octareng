import { getGS8Skills } from '../data/globalSuccess8Skills';
import { scopePractice, alignGS8Unit } from '../data/globalSuccess8Practice';
import { CURRICULUM_VERSION } from '../data/globalSuccess8Scope';
import { Question, UnitTopicComprehensive, ListeningDialogueLine, VocabWord } from '../types';
import { getSentenceBuildingPoolForUnit } from './sentenceBuildingBank';
import { getGrammarPoolForUnit } from './grammarQuestionBank';
import { UNIT_1_VOCAB_WORDS_POOL, UNIT_1_VOCAB_POOL } from './unit1Banks/unit1VocabBank';
import { UNIT_1_READING_PASSAGES, ReadingPassageOption } from './unit1Banks/unit1ReadingBank';
import { UNIT_1_LISTENING_DIALOGUES, ListeningDialogueOption } from './unit1Banks/unit1ListeningBank';
import { UNIT_1_SENTENCE_POOL } from './unit1Banks/unit1SentenceBank';
import { UNIT_1_GAME_POOL } from './unit1Banks/unit1GameBank';
import { UNIT_2_READING_PASSAGES } from './unit2Banks/unit2ReadingBank';
import { UNIT_2_LISTENING_DIALOGUES } from './unit2Banks/unit2ListeningBank';
import { UNIT_2_GAME_POOL } from './unit2Banks/unit2GameBank';
import { UNIT_3_READING_PASSAGES } from './unit3Banks/unit3ReadingBank';
import { UNIT_3_LISTENING_DIALOGUES } from './unit3Banks/unit3ListeningBank';
import { UNIT_3_GAME_POOL } from './unit3Banks/unit3GameBank';
import { UNIT_4_READING_PASSAGES } from './unit4Banks/unit4ReadingBank';
import { UNIT_4_LISTENING_DIALOGUES } from './unit4Banks/unit4ListeningBank';
import { UNIT_4_GAME_POOL } from './unit4Banks/unit4GameBank';
import { UNIT_4_SENTENCE_POOL } from './unit4Banks/unit4SentenceBank';
import { UNIT_4_VOCAB_WORDS_EXTENDED, UNIT_4_VOCAB_POOL_EXTENDED } from './unit4Banks/unit4VocabBank';
import { UNIT_5_READING_PASSAGES } from './unit5Banks/unit5ReadingBank';
import { UNIT_5_LISTENING_DIALOGUES } from './unit5Banks/unit5ListeningBank';
import { UNIT_5_GAME_POOL } from './unit5Banks/unit5GameBank';
import { UNIT_5_SENTENCE_POOL } from './unit5Banks/unit5SentenceBank';
import { UNIT_5_VOCAB_WORDS_EXTENDED, UNIT_5_VOCAB_POOL_EXTENDED } from './unit5Banks/unit5VocabBank';
import { UNIT_6_READING_PASSAGES } from './unit6Banks/unit6ReadingBank';
import { UNIT_6_LISTENING_DIALOGUES } from './unit6Banks/unit6ListeningBank';
import { UNIT_6_GAME_POOL } from './unit6Banks/unit6GameBank';
import { UNIT_6_SENTENCE_POOL } from './unit6Banks/unit6SentenceBank';
import { UNIT_6_VOCAB_WORDS_EXTENDED, UNIT_6_VOCAB_POOL_EXTENDED } from './unit6Banks/unit6VocabBank';
import { UNIT_7_READING_PASSAGES } from './unit7Banks/unit7ReadingBank';
import { UNIT_7_LISTENING_DIALOGUES } from './unit7Banks/unit7ListeningBank';
import { UNIT_7_GAME_POOL } from './unit7Banks/unit7GameBank';
import { UNIT_7_SENTENCE_POOL } from './unit7Banks/unit7SentenceBank';
import { UNIT_7_VOCAB_WORDS_EXTENDED, UNIT_7_VOCAB_POOL_EXTENDED } from './unit7Banks/unit7VocabBank';
import { UNIT_8_READING_PASSAGES } from './unit8Banks/unit8ReadingBank';
import { UNIT_8_LISTENING_DIALOGUES } from './unit8Banks/unit8ListeningBank';
import { UNIT_8_GAME_POOL } from './unit8Banks/unit8GameBank';
import { UNIT_8_SENTENCE_POOL } from './unit8Banks/unit8SentenceBank';
import { UNIT_8_VOCAB_WORDS_EXTENDED, UNIT_8_VOCAB_POOL_EXTENDED } from './unit8Banks/unit8VocabBank';
import { UNIT_9_READING_PASSAGES } from './unit9Banks/unit9ReadingBank';
import { UNIT_9_LISTENING_DIALOGUES } from './unit9Banks/unit9ListeningBank';
import { UNIT_9_GAME_POOL } from './unit9Banks/unit9GameBank';
import { UNIT_9_SENTENCE_POOL } from './unit9Banks/unit9SentenceBank';
import { UNIT_9_VOCAB_WORDS_EXTENDED, UNIT_9_VOCAB_POOL_EXTENDED } from './unit9Banks/unit9VocabBank';
import { UNIT_10_READING_PASSAGES } from './unit10Banks/unit10ReadingBank';
import { UNIT_10_LISTENING_DIALOGUES } from './unit10Banks/unit10ListeningBank';
import { UNIT_10_GAME_POOL } from './unit10Banks/unit10GameBank';
import { UNIT_10_SENTENCE_POOL } from './unit10Banks/unit10SentenceBank';
import { UNIT_10_VOCAB_WORDS_EXTENDED, UNIT_10_VOCAB_POOL_EXTENDED } from './unit10Banks/unit10VocabBank';
import { UNIT_11_READING_PASSAGES } from './unit11Banks/unit11ReadingBank';
import { UNIT_11_LISTENING_DIALOGUES } from './unit11Banks/unit11ListeningBank';
import { UNIT_11_GAME_POOL } from './unit11Banks/unit11GameBank';
import { UNIT_11_SENTENCE_POOL } from './unit11Banks/unit11SentenceBank';
import { UNIT_11_VOCAB_WORDS_EXTENDED, UNIT_11_VOCAB_POOL_EXTENDED } from './unit11Banks/unit11VocabBank';
import { UNIT_12_READING_PASSAGES } from './unit12Banks/unit12ReadingBank';
import { UNIT_12_LISTENING_DIALOGUES } from './unit12Banks/unit12ListeningBank';
import { UNIT_12_GAME_POOL } from './unit12Banks/unit12GameBank';
import { UNIT_12_SENTENCE_POOL } from './unit12Banks/unit12SentenceBank';
import { UNIT_12_VOCAB_WORDS_EXTENDED, UNIT_12_VOCAB_POOL_EXTENDED } from './unit12Banks/unit12VocabBank';

export {
  UNIT_1_VOCAB_WORDS_POOL,
  UNIT_1_VOCAB_POOL,
  UNIT_1_READING_PASSAGES,
  UNIT_1_LISTENING_DIALOGUES,
  UNIT_1_SENTENCE_POOL,
  UNIT_1_GAME_POOL,
  UNIT_2_READING_PASSAGES,
  UNIT_2_LISTENING_DIALOGUES,
  UNIT_2_GAME_POOL,
  UNIT_3_READING_PASSAGES,
  UNIT_3_LISTENING_DIALOGUES,
  UNIT_3_GAME_POOL,
  UNIT_4_READING_PASSAGES,
  UNIT_4_LISTENING_DIALOGUES,
  UNIT_4_GAME_POOL,
  UNIT_4_SENTENCE_POOL,
  UNIT_4_VOCAB_WORDS_EXTENDED,
  UNIT_4_VOCAB_POOL_EXTENDED,
  UNIT_5_READING_PASSAGES,
  UNIT_5_LISTENING_DIALOGUES,
  UNIT_5_GAME_POOL,
  UNIT_5_SENTENCE_POOL,
  UNIT_5_VOCAB_WORDS_EXTENDED,
  UNIT_5_VOCAB_POOL_EXTENDED,
  UNIT_6_READING_PASSAGES,
  UNIT_6_LISTENING_DIALOGUES,
  UNIT_6_GAME_POOL,
  UNIT_6_SENTENCE_POOL,
  UNIT_6_VOCAB_WORDS_EXTENDED,
  UNIT_6_VOCAB_POOL_EXTENDED,
  UNIT_7_READING_PASSAGES,
  UNIT_7_LISTENING_DIALOGUES,
  UNIT_7_GAME_POOL,
  UNIT_7_SENTENCE_POOL,
  UNIT_7_VOCAB_WORDS_EXTENDED,
  UNIT_7_VOCAB_POOL_EXTENDED,
  UNIT_8_READING_PASSAGES,
  UNIT_8_LISTENING_DIALOGUES,
  UNIT_8_GAME_POOL,
  UNIT_8_SENTENCE_POOL,
  UNIT_8_VOCAB_WORDS_EXTENDED,
  UNIT_8_VOCAB_POOL_EXTENDED,
  UNIT_9_READING_PASSAGES,
  UNIT_9_LISTENING_DIALOGUES,
  UNIT_9_GAME_POOL,
  UNIT_9_SENTENCE_POOL,
  UNIT_9_VOCAB_WORDS_EXTENDED,
  UNIT_9_VOCAB_POOL_EXTENDED,
  UNIT_10_READING_PASSAGES,
  UNIT_10_LISTENING_DIALOGUES,
  UNIT_10_GAME_POOL,
  UNIT_10_SENTENCE_POOL,
  UNIT_10_VOCAB_WORDS_EXTENDED,
  UNIT_10_VOCAB_POOL_EXTENDED,
  UNIT_11_READING_PASSAGES,
  UNIT_11_LISTENING_DIALOGUES,
  UNIT_11_GAME_POOL,
  UNIT_11_SENTENCE_POOL,
  UNIT_11_VOCAB_WORDS_EXTENDED,
  UNIT_11_VOCAB_POOL_EXTENDED,
  UNIT_12_READING_PASSAGES,
  UNIT_12_LISTENING_DIALOGUES,
  UNIT_12_GAME_POOL,
  UNIT_12_SENTENCE_POOL,
  UNIT_12_VOCAB_WORDS_EXTENDED,
  UNIT_12_VOCAB_POOL_EXTENDED
};
export type { ReadingPassageOption, ListeningDialogueOption };

// Helper: Shuffle array (Fisher-Yates)
export function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Helper to shuffle options of a multiple choice question or scramble words of a sentence building question
export function shuffleQuestionOptions(q: Question): Question {
  if (q.type === 'MULTIPLE_CHOICE' && q.options && q.options.length > 0) {
    return {
      ...q,
      options: shuffleArray(q.options)
    };
  }
  if (q.type === 'SENTENCE_BUILDING' && q.wordsToOrder && q.wordsToOrder.length > 0) {
    let scrambled = shuffleArray(q.wordsToOrder);
    const correctWords = String(q.correctAnswer).trim().split(/\s+/);
    if (scrambled.length > 2 && scrambled.join(' ').toLowerCase() === correctWords.join(' ').toLowerCase()) {
      scrambled = [scrambled[1], scrambled[0], ...scrambled.slice(2)];
    }
    return {
      ...q,
      wordsToOrder: scrambled
    };
  }
  return { ...q };
}

// ================= SEEN QUESTION & WORD HISTORY MANAGERS =================
// Ensures each student gets completely non-repeating questions and vocabulary across sessions.

const HISTORY_KEY_PREFIX = 'u_seen_questions_v2_';
const SEEN_WORDS_KEY_PREFIX = 'u_seen_words_v2_';

function getHistoryKey(userId?: string, sectionKey?: string): string {
  const uid = userId || 'default_student';
  return sectionKey ? `${HISTORY_KEY_PREFIX}${uid}_${sectionKey}` : `${HISTORY_KEY_PREFIX}${uid}`;
}

function getSeenWordsKey(userId?: string, unitId: number = 1): string {
  const uid = userId || 'default_student';
  return `${SEEN_WORDS_KEY_PREFIX}u${unitId}_${uid}`;
}

export function getSeenQuestionIds(userId?: string, sectionKey?: string): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const key = getHistoryKey(userId, sectionKey);
    const raw = localStorage.getItem(key);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch (e) {
    console.error('Error reading seen questions history:', e);
    return new Set();
  }
}

export function markQuestionsAsSeen(questionIds: string[], userId?: string, sectionKey?: string): void {
  if (typeof window === 'undefined' || !questionIds || questionIds.length === 0) return;
  try {
    const seen = getSeenQuestionIds(userId, sectionKey);
    questionIds.forEach(id => seen.add(id));
    const key = getHistoryKey(userId, sectionKey);
    localStorage.setItem(key, JSON.stringify(Array.from(seen)));
  } catch (e) {
    console.error('Error saving seen questions history:', e);
  }
}

export function clearSeenQuestionHistory(userId?: string, sectionKey?: string): void {
  if (typeof window === 'undefined') return;
  try {
    const key = getHistoryKey(userId, sectionKey);
    localStorage.removeItem(key);
  } catch (e) {
    console.error('Error clearing seen questions history:', e);
  }
}

export function getSeenWordIds(userId?: string, unitId: number = 1): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const key = getSeenWordsKey(userId, unitId);
    const raw = localStorage.getItem(key);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch (e) {
    console.error('Error reading seen word IDs:', e);
    return new Set();
  }
}

export function markWordsAsSeen(wordIds: string[], userId?: string, unitId: number = 1): void {
  if (typeof window === 'undefined' || !wordIds || wordIds.length === 0) return;
  try {
    const seen = getSeenWordIds(userId, unitId);
    wordIds.forEach(id => seen.add(id));
    const key = getSeenWordsKey(userId, unitId);
    localStorage.setItem(key, JSON.stringify(Array.from(seen)));
  } catch (e) {
    console.error('Error saving seen word IDs:', e);
  }
}

export function clearSeenWordsHistory(userId?: string, unitId: number = 1): void {
  if (typeof window === 'undefined') return;
  try {
    const key = getSeenWordsKey(userId, unitId);
    localStorage.removeItem(key);
  } catch (e) {
    console.error('Error clearing seen words history:', e);
  }
}

/**
 * Smart Word Sampler with History Rotation:
 * Selects `count` (default 10) vocabulary words from the pool that the student has NOT seen in the previous turn.
 * If the pool of unseen words is exhausted, resets history and continues with a fresh shuffle.
 */
export function sampleUniqueWords(
  pool: VocabWord[],
  count: number = 10,
  userId?: string,
  unitId: number = 1
): VocabWord[] {
  const seenSet = getSeenWordIds(userId, unitId);
  let available = pool.filter(w => !seenSet.has(w.id));

  // If available unseen words are fewer than needed, reset seen history and use entire pool
  if (available.length < count) {
    clearSeenWordsHistory(userId, unitId);
    available = [...pool];
  }

  const shuffled = shuffleArray(available);
  const selected = shuffled.slice(0, Math.min(count, shuffled.length));

  // Record chosen word IDs as seen
  const selectedIds = selected.map(w => w.id);
  markWordsAsSeen(selectedIds, userId, unitId);

  return selected;
}

/**
 * Smart Question Sampler with History Rotation:
 * Selects `count` questions from the pool that the student has NOT seen yet.
 * If the pool of unseen questions is exhausted, it resets the history and continues
 * with fresh randomization so the student never runs out of exercises.
 */
function sampleUniqueQuestions(
  pool: Question[],
  count: number = 5,
  userId?: string,
  sectionKey?: string
): Question[] {
  const seenSet = getSeenQuestionIds(userId, sectionKey);
  let available = pool.filter(q => !seenSet.has(q.id));

  // If available unseen questions are fewer than needed, reset seen history and use entire pool
  if (available.length < count) {
    clearSeenQuestionHistory(userId, sectionKey);
    available = [...pool];
  }

  const shuffled = shuffleArray(available);
  const selected = shuffled.slice(0, Math.min(count, shuffled.length));

  // Record chosen IDs as seen
  const selectedIds = selected.map(q => q.id);
  markQuestionsAsSeen(selectedIds, userId, sectionKey);

  return selected.map(shuffleQuestionOptions);
}

// Unit 1, 2, 3 data pools (Vocab, Reading, Listening, Sentences, Games)

// Helper to pick a non-repeating passage/dialogue
function sampleUniquePassage(userId?: string): ReadingPassageOption {
  const seenKey = 'u1_seen_reading_passages';
  const seenSet = getSeenQuestionIds(userId, seenKey);
  let available = UNIT_1_READING_PASSAGES.filter(p => !seenSet.has(p.id));

  if (available.length === 0) {
    clearSeenQuestionHistory(userId, seenKey);
    available = [...UNIT_1_READING_PASSAGES];
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  markQuestionsAsSeen([chosen.id], userId, seenKey);
  return chosen;
}

function sampleUniqueDialogue(userId?: string): ListeningDialogueOption {
  const seenKey = 'u1_seen_listening_dialogues';
  const seenSet = getSeenQuestionIds(userId, seenKey);
  let available = UNIT_1_LISTENING_DIALOGUES.filter(d => !seenSet.has(d.id));

  if (available.length === 0) {
    clearSeenQuestionHistory(userId, seenKey);
    available = [...UNIT_1_LISTENING_DIALOGUES];
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  markQuestionsAsSeen([chosen.id], userId, seenKey);
  return chosen;
}

function sampleUniquePassageU2(userId?: string): ReadingPassageOption {
  const seenKey = 'u2_seen_reading_passages';
  const seenSet = getSeenQuestionIds(userId, seenKey);
  let available = UNIT_2_READING_PASSAGES.filter(p => !seenSet.has(p.id));

  if (available.length === 0) {
    clearSeenQuestionHistory(userId, seenKey);
    available = [...UNIT_2_READING_PASSAGES];
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  markQuestionsAsSeen([chosen.id], userId, seenKey);
  return chosen;
}

function sampleUniqueDialogueU2(userId?: string): ListeningDialogueOption {
  const seenKey = 'u2_seen_listening_dialogues';
  const seenSet = getSeenQuestionIds(userId, seenKey);
  let available = UNIT_2_LISTENING_DIALOGUES.filter(d => !seenSet.has(d.id));

  if (available.length === 0) {
    clearSeenQuestionHistory(userId, seenKey);
    available = [...UNIT_2_LISTENING_DIALOGUES];
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  markQuestionsAsSeen([chosen.id], userId, seenKey);
  return chosen;
}

function sampleUniquePassageU3(userId?: string): ReadingPassageOption {
  const seenKey = 'u3_seen_reading_passages';
  const seenSet = getSeenQuestionIds(userId, seenKey);
  let available = UNIT_3_READING_PASSAGES.filter(p => !seenSet.has(p.id));

  if (available.length === 0) {
    clearSeenQuestionHistory(userId, seenKey);
    available = [...UNIT_3_READING_PASSAGES];
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  markQuestionsAsSeen([chosen.id], userId, seenKey);
  return chosen;
}

function sampleUniqueDialogueU3(userId?: string): ListeningDialogueOption {
  const seenKey = 'u3_seen_listening_dialogues';
  const seenSet = getSeenQuestionIds(userId, seenKey);
  let available = UNIT_3_LISTENING_DIALOGUES.filter(d => !seenSet.has(d.id));

  if (available.length === 0) {
    clearSeenQuestionHistory(userId, seenKey);
    available = [...UNIT_3_LISTENING_DIALOGUES];
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  markQuestionsAsSeen([chosen.id], userId, seenKey);
  return chosen;
}

function sampleUniquePassageU4(userId?: string): ReadingPassageOption {
  const seenKey = 'u4_seen_reading_passages';
  const seenSet = getSeenQuestionIds(userId, seenKey);
  let available = UNIT_4_READING_PASSAGES.filter(p => !seenSet.has(p.id));

  if (available.length === 0) {
    clearSeenQuestionHistory(userId, seenKey);
    available = [...UNIT_4_READING_PASSAGES];
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  markQuestionsAsSeen([chosen.id], userId, seenKey);
  return chosen;
}

function sampleUniqueDialogueU4(userId?: string): ListeningDialogueOption {
  const seenKey = 'u4_seen_listening_dialogues';
  const seenSet = getSeenQuestionIds(userId, seenKey);
  let available = UNIT_4_LISTENING_DIALOGUES.filter(d => !seenSet.has(d.id));

  if (available.length === 0) {
    clearSeenQuestionHistory(userId, seenKey);
    available = [...UNIT_4_LISTENING_DIALOGUES];
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  markQuestionsAsSeen([chosen.id], userId, seenKey);
  return chosen;
}

function sampleUniquePassageU5(userId?: string): ReadingPassageOption {
  const seenKey = 'u5_seen_reading_passages';
  const seenSet = getSeenQuestionIds(userId, seenKey);
  let available = UNIT_5_READING_PASSAGES.filter(p => !seenSet.has(p.id));

  if (available.length === 0) {
    clearSeenQuestionHistory(userId, seenKey);
    available = [...UNIT_5_READING_PASSAGES];
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  markQuestionsAsSeen([chosen.id], userId, seenKey);
  return chosen;
}

function sampleUniqueDialogueU5(userId?: string): ListeningDialogueOption {
  const seenKey = 'u5_seen_listening_dialogues';
  const seenSet = getSeenQuestionIds(userId, seenKey);
  let available = UNIT_5_LISTENING_DIALOGUES.filter(d => !seenSet.has(d.id));

  if (available.length === 0) {
    clearSeenQuestionHistory(userId, seenKey);
    available = [...UNIT_5_LISTENING_DIALOGUES];
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  markQuestionsAsSeen([chosen.id], userId, seenKey);
  return chosen;
}

function sampleUniquePassageU6(userId?: string): ReadingPassageOption {
  const seenKey = 'u6_seen_reading_passages';
  const seenSet = getSeenQuestionIds(userId, seenKey);
  let available = UNIT_6_READING_PASSAGES.filter(p => !seenSet.has(p.id));

  if (available.length === 0) {
    clearSeenQuestionHistory(userId, seenKey);
    available = [...UNIT_6_READING_PASSAGES];
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  markQuestionsAsSeen([chosen.id], userId, seenKey);
  return chosen;
}

function sampleUniqueDialogueU6(userId?: string): ListeningDialogueOption {
  const seenKey = 'u6_seen_listening_dialogues';
  const seenSet = getSeenQuestionIds(userId, seenKey);
  let available = UNIT_6_LISTENING_DIALOGUES.filter(d => !seenSet.has(d.id));

  if (available.length === 0) {
    clearSeenQuestionHistory(userId, seenKey);
    available = [...UNIT_6_LISTENING_DIALOGUES];
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  markQuestionsAsSeen([chosen.id], userId, seenKey);
  return chosen;
}

function sampleUniquePassageU7(userId?: string): ReadingPassageOption {
  const seenKey = 'u7_seen_reading_passages';
  const seenSet = getSeenQuestionIds(userId, seenKey);
  let available = UNIT_7_READING_PASSAGES.filter(p => !seenSet.has(p.id));

  if (available.length === 0) {
    clearSeenQuestionHistory(userId, seenKey);
    available = [...UNIT_7_READING_PASSAGES];
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  markQuestionsAsSeen([chosen.id], userId, seenKey);
  return chosen;
}

function sampleUniqueDialogueU7(userId?: string): ListeningDialogueOption {
  const seenKey = 'u7_seen_listening_dialogues';
  const seenSet = getSeenQuestionIds(userId, seenKey);
  let available = UNIT_7_LISTENING_DIALOGUES.filter(d => !seenSet.has(d.id));

  if (available.length === 0) {
    clearSeenQuestionHistory(userId, seenKey);
    available = [...UNIT_7_LISTENING_DIALOGUES];
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  markQuestionsAsSeen([chosen.id], userId, seenKey);
  return chosen;
}

function sampleUniquePassageU8(userId?: string): ReadingPassageOption {
  const seenKey = 'u8_seen_reading_passages';
  const seenSet = getSeenQuestionIds(userId, seenKey);
  let available = UNIT_8_READING_PASSAGES.filter(p => !seenSet.has(p.id));

  if (available.length === 0) {
    clearSeenQuestionHistory(userId, seenKey);
    available = [...UNIT_8_READING_PASSAGES];
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  markQuestionsAsSeen([chosen.id], userId, seenKey);
  return chosen;
}

function sampleUniqueDialogueU8(userId?: string): ListeningDialogueOption {
  const seenKey = 'u8_seen_listening_dialogues';
  const seenSet = getSeenQuestionIds(userId, seenKey);
  let available = UNIT_8_LISTENING_DIALOGUES.filter(d => !seenSet.has(d.id));

  if (available.length === 0) {
    clearSeenQuestionHistory(userId, seenKey);
    available = [...UNIT_8_LISTENING_DIALOGUES];
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  markQuestionsAsSeen([chosen.id], userId, seenKey);
  return chosen;
}

function sampleUniquePassageU9(userId?: string): ReadingPassageOption {
  const seenKey = 'u9_seen_reading_passages';
  const seenSet = getSeenQuestionIds(userId, seenKey);
  let available = UNIT_9_READING_PASSAGES.filter(p => !seenSet.has(p.id));

  if (available.length === 0) {
    clearSeenQuestionHistory(userId, seenKey);
    available = [...UNIT_9_READING_PASSAGES];
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  markQuestionsAsSeen([chosen.id], userId, seenKey);
  return chosen;
}

function sampleUniqueDialogueU9(userId?: string): ListeningDialogueOption {
  const seenKey = 'u9_seen_listening_dialogues';
  const seenSet = getSeenQuestionIds(userId, seenKey);
  let available = UNIT_9_LISTENING_DIALOGUES.filter(d => !seenSet.has(d.id));

  if (available.length === 0) {
    clearSeenQuestionHistory(userId, seenKey);
    available = [...UNIT_9_LISTENING_DIALOGUES];
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  markQuestionsAsSeen([chosen.id], userId, seenKey);
  return chosen;
}

function sampleUniquePassageU10(userId?: string): ReadingPassageOption {
  const seenKey = 'u10_seen_reading_passages';
  const seenSet = getSeenQuestionIds(userId, seenKey);
  let available = UNIT_10_READING_PASSAGES.filter(p => !seenSet.has(p.id));

  if (available.length === 0) {
    clearSeenQuestionHistory(userId, seenKey);
    available = [...UNIT_10_READING_PASSAGES];
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  markQuestionsAsSeen([chosen.id], userId, seenKey);
  return chosen;
}

function sampleUniqueDialogueU10(userId?: string): ListeningDialogueOption {
  const seenKey = 'u10_seen_listening_dialogues';
  const seenSet = getSeenQuestionIds(userId, seenKey);
  let available = UNIT_10_LISTENING_DIALOGUES.filter(d => !seenSet.has(d.id));

  if (available.length === 0) {
    clearSeenQuestionHistory(userId, seenKey);
    available = [...UNIT_10_LISTENING_DIALOGUES];
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  markQuestionsAsSeen([chosen.id], userId, seenKey);
  return chosen;
}

function sampleUniquePassageU11(userId?: string): ReadingPassageOption {
  const seenKey = 'u11_seen_reading_passages';
  const seenSet = getSeenQuestionIds(userId, seenKey);
  let available = UNIT_11_READING_PASSAGES.filter(p => !seenSet.has(p.id));

  if (available.length === 0) {
    clearSeenQuestionHistory(userId, seenKey);
    available = [...UNIT_11_READING_PASSAGES];
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  markQuestionsAsSeen([chosen.id], userId, seenKey);
  return chosen;
}

function sampleUniqueDialogueU11(userId?: string): ListeningDialogueOption {
  const seenKey = 'u11_seen_listening_dialogues';
  const seenSet = getSeenQuestionIds(userId, seenKey);
  let available = UNIT_11_LISTENING_DIALOGUES.filter(d => !seenSet.has(d.id));

  if (available.length === 0) {
    clearSeenQuestionHistory(userId, seenKey);
    available = [...UNIT_11_LISTENING_DIALOGUES];
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  markQuestionsAsSeen([chosen.id], userId, seenKey);
  return chosen;
}

function sampleUniquePassageU12(userId?: string): ReadingPassageOption {
  const seenKey = 'u12_seen_reading_passages';
  const seenSet = getSeenQuestionIds(userId, seenKey);
  let available = UNIT_12_READING_PASSAGES.filter(p => !seenSet.has(p.id));

  if (available.length === 0) {
    clearSeenQuestionHistory(userId, seenKey);
    available = [...UNIT_12_READING_PASSAGES];
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  markQuestionsAsSeen([chosen.id], userId, seenKey);
  return chosen;
}

function sampleUniqueDialogueU12(userId?: string): ListeningDialogueOption {
  const seenKey = 'u12_seen_listening_dialogues';
  const seenSet = getSeenQuestionIds(userId, seenKey);
  let available = UNIT_12_LISTENING_DIALOGUES.filter(d => !seenSet.has(d.id));

  if (available.length === 0) {
    clearSeenQuestionHistory(userId, seenKey);
    available = [...UNIT_12_LISTENING_DIALOGUES];
  }

  const chosen = available[Math.floor(Math.random() * available.length)];
  markQuestionsAsSeen([chosen.id], userId, seenKey);
  return chosen;
}

// ================= UNIT 2 EXTENSIVE VOCABULARY WORDS & QUESTION POOL =================
// Topic: Life in the countryside (Cuộc sống ở nông thôn)
// Curriculum: Tiếng Anh 8 - Global Success (Kết nối tri thức với cuộc sống) - Unit 2

export const UNIT_2_VOCAB_WORDS_POOL: VocabWord[] = [
  {
    id: 'u2_vw_01',
    word: 'paddy field',
    phonetic: '/ˈpæd.i fiːld/',
    partOfSpeech: 'noun',
    meaning: 'cánh đồng lúa nước',
    exampleEn: 'The golden paddy fields look stunning during harvest time.',
    exampleVi: 'Những cánh đồng lúa chín vàng trông tuyệt đẹp vào mùa thu hoạch.'
  },
  {
    id: 'u2_vw_02',
    word: 'harvest time',
    phonetic: '/ˈhɑː.vɪst taɪm/',
    partOfSpeech: 'noun',
    meaning: 'mùa thu hoạch, vụ gặt lúa',
    exampleEn: 'Farmers in the village are extremely busy during harvest time.',
    exampleVi: 'Nông dân trong làng cực kỳ bận rộn trong suốt mùa gặt.'
  },
  {
    id: 'u2_vw_03',
    word: 'herd the cattle',
    phonetic: '/hɜːd ðə ˈkæt.əl/',
    partOfSpeech: 'phrase',
    meaning: 'chăn dắt đàn gia súc (trâu, bò)',
    exampleEn: 'Country boys often herd the cattle along the green meadow after school.',
    exampleVi: 'Các cậu bé nông thôn thường chăn dắt đàn trâu bò dọc theo đồng cỏ xanh sau giờ học.'
  },
  {
    id: 'u2_vw_04',
    word: 'hospitable',
    phonetic: '/hɒsˈpɪt.ə.bəl/',
    partOfSpeech: 'adjective',
    meaning: 'hiếu khách, mến khách và thân thiện',
    exampleEn: 'Local villagers are always warm and hospitable to visitors.',
    exampleVi: 'Người dân trong làng luôn ấm áp và hiếu khách đối với du khách.'
  },
  {
    id: 'u2_vw_05',
    word: 'peaceful',
    phonetic: '/ˈpiːs.fəl/',
    partOfSpeech: 'adjective',
    meaning: 'yên bình, thanh bình, tĩnh lặng',
    exampleEn: 'I love the peaceful atmosphere and fresh air in my grandparents\' village.',
    exampleVi: 'Tôi yêu bầu không khí yên bình và không khí trong lành ở làng quê của ông bà.'
  },
  {
    id: 'u2_vw_06',
    word: 'combine harvester',
    phonetic: '/kəmˈbaɪn ˈhɑː.vɪ.stər/',
    partOfSpeech: 'noun',
    meaning: 'máy gặt đập liên hợp',
    exampleEn: 'A modern combine harvester can harvest rice much faster than human workers.',
    exampleVi: 'Máy gặt đập liên hợp hiện đại có thể gặt lúa nhanh hơn nhiều so với người làm việc thủ công.'
  },
  {
    id: 'u2_vw_07',
    word: 'vast',
    phonetic: '/vɑːst/',
    partOfSpeech: 'adjective',
    meaning: 'rộng lớn, bao la, bát ngát',
    exampleEn: 'The vast green pastures stretch as far as the eye can see.',
    exampleVi: 'Những đồng cỏ xanh bao la trải dài ngút tầm mắt.'
  },
  {
    id: 'u2_vw_08',
    word: 'canal',
    phonetic: '/kəˈnæl/',
    partOfSpeech: 'noun',
    meaning: 'kênh đào, kênh rạch dẫn nước tưới tiêu',
    exampleEn: 'The irrigation canal supplies clean fresh water to all paddy fields.',
    exampleVi: 'Kênh đào thủy lợi cung cấp nguồn nước ngọt trong lành cho tất cả các cánh đồng lúa.'
  },
  {
    id: 'u2_vw_09',
    word: 'orchard',
    phonetic: '/ˈɔː.tʃəd/',
    partOfSpeech: 'noun',
    meaning: 'vườn cây ăn quả',
    exampleEn: 'My uncle picked ripe oranges and juicy mangoes from his fruit orchard.',
    exampleVi: 'Chú tôi đã hái những quả cam chín mọng và xoài ngọt từ vườn cây ăn quả của mình.'
  },
  {
    id: 'u2_vw_10',
    word: 'feed the poultry',
    phonetic: '/fiːd ðə ˈpəʊl.tri/',
    partOfSpeech: 'phrase',
    meaning: 'cho gia cầm (gà, vịt, ngan) ăn',
    exampleEn: 'Every morning, Lan helps her grandmother feed the poultry in the backyard.',
    exampleVi: 'Mỗi buổi sáng, Lan giúp bà cho đàn gia cầm ăn ở sân sau.'
  },
  {
    id: 'u2_vw_11',
    word: 'load',
    phonetic: '/ləʊd/',
    partOfSpeech: 'verb',
    meaning: 'chất hàng, bốc tải hàng lên xe/thuyền',
    exampleEn: 'The farmers are loading heavy rice sacks onto the truck.',
    exampleVi: 'Các bác nông dân đang bốc những bao thóc nặng lên xe tải.'
  },
  {
    id: 'u2_vw_12',
    word: 'unload',
    phonetic: '/ʌnˈləʊd/',
    partOfSpeech: 'verb',
    meaning: 'dỡ hàng, bốc dỡ hàng hóa xuống',
    exampleEn: 'They worked together to unload boxes of fresh vegetables at the market.',
    exampleVi: 'Họ cùng nhau bốc dỡ các thùng rau tươi tại chợ.'
  },
  {
    id: 'u2_vw_13',
    word: 'dry the rice',
    phonetic: '/draɪ ðə raɪs/',
    partOfSpeech: 'phrase',
    meaning: 'phơi thóc, phơi lúa trên sân nắng',
    exampleEn: 'During sunny days of harvest, villagers dry the rice in their spacious front yards.',
    exampleVi: 'Trong những ngày nắng của mùa gặt, dân làng phơi thóc ở sân trước rộng rãi.'
  },
  {
    id: 'u2_vw_14',
    word: 'catch fish',
    phonetic: '/kætʃ fɪʃ/',
    partOfSpeech: 'phrase',
    meaning: 'bắt cá, câu cá ở sông ngòi',
    exampleEn: 'Children in rural areas love to catch fish in streams and canals.',
    exampleVi: 'Trẻ em ở vùng nông thôn rất thích bắt cá ở các con suối và kênh rạch.'
  },
  {
    id: 'u2_vw_15',
    word: 'fly a kite',
    phonetic: '/flaɪ ə kaɪt/',
    partOfSpeech: 'phrase',
    meaning: 'thả diều trên triền đê',
    exampleEn: 'Flying a kite on the windy river dike is a memorable childhood hobby.',
    exampleVi: 'Thả diều trên con đê lộng gió là sở thích tuổi thơ đáng nhớ.'
  },
  {
    id: 'u2_vw_16',
    word: 'picturesque',
    phonetic: '/ˌpɪk.tʃərˈesk/',
    partOfSpeech: 'adjective',
    meaning: 'đẹp như tranh vẽ',
    exampleEn: 'The small village nestled between rolling hills has a picturesque view.',
    exampleVi: 'Ngôi làng nhỏ nép mình giữa những ngọn đồi thoai thoải có quang cảnh đẹp như tranh vẽ.'
  },
  {
    id: 'u2_vw_17',
    word: 'cottage',
    phonetic: '/ˈkɒt.ɪdʒ/',
    partOfSpeech: 'noun',
    meaning: 'ngôi nhà nhỏ thôn quê, nhà tranh ấm cúng',
    exampleEn: 'They spent their summer vacation living in a cozy countryside cottage.',
    exampleVi: 'Họ đã trải qua kỳ nghỉ hè sống trong một ngôi nhà thôn quê ấm cúng.'
  },
  {
    id: 'u2_vw_18',
    word: 'well-trained',
    phonetic: '/ˌwel ˈtreɪnd/',
    partOfSpeech: 'adjective',
    meaning: 'được huấn luyện bài bản, lành nghề',
    exampleEn: 'These sheepdogs are well-trained to protect farm animals from dangers.',
    exampleVi: 'Những chú chó chăn cừu này được huấn luyện bài bản để bảo vệ đàn gia súc khỏi nguy hiểm.'
  },
  {
    id: 'u2_vw_19',
    word: 'surrounded by',
    phonetic: '/səˈraʊn.dɪd baɪ/',
    partOfSpeech: 'phrase',
    meaning: 'được bao quanh bởi',
    exampleEn: 'Our village is surrounded by vast golden paddy fields and bamboo groves.',
    exampleVi: 'Làng của chúng tôi được bao quanh bởi những cánh đồng lúa vàng bao la và lũy tre xanh.'
  },
  {
    id: 'u2_vw_20',
    word: 'scenic',
    phonetic: '/ˈsiː.nɪk/',
    partOfSpeech: 'adjective',
    meaning: 'có phong cảnh thiên nhiên tươi đẹp',
    exampleEn: 'We took a leisurely bicycle ride along the scenic countryside roads.',
    exampleVi: 'Chúng tôi đạp xe thong dong dọc theo những con đường nông thôn tuyệt đẹp.'
  },
  {
    id: 'u2_vw_21',
    word: 'cultivate',
    phonetic: '/ˈkʌl.tɪ.veɪt/',
    partOfSpeech: 'verb',
    meaning: 'canh tác, gieo trồng cây nông nghiệp',
    exampleEn: 'Local farmers cultivate rice, corn, and organic vegetables on fertile soil.',
    exampleVi: 'Nông dân địa phương canh tác lúa, ngô và rau hữu cơ trên mảnh đất màu mỡ.'
  },
  {
    id: 'u2_vw_22',
    word: 'plough',
    phonetic: '/plaʊ/',
    partOfSpeech: 'verb / noun',
    meaning: 'cày ruộng, cái cày',
    exampleEn: 'In the past, water buffaloes were used to plough the muddy fields.',
    exampleVi: 'Trước đây, trâu nước được dùng để cày những thửa ruộng bùn lầy.'
  },
  {
    id: 'u2_vw_23',
    word: 'dairy farm',
    phonetic: '/ˈdeə.ri fɑːm/ ',
    partOfSpeech: 'noun',
    meaning: 'trang trại bò sữa',
    exampleEn: 'The dairy farm produces hundreds of liters of fresh organic milk every day.',
    exampleVi: 'Trang trại bò sữa sản xuất hàng trăm lít sữa tươi hữu cơ mỗi ngày.'
  },
  {
    id: 'u2_vw_24',
    word: 'specialty',
    phonetic: '/ˈspeʃ.əl.ti/',
    partOfSpeech: 'noun',
    meaning: 'món đặc sản, sản vật địa phương',
    exampleEn: 'Sticky rice in bamboo tubes is a famous local specialty of this rural village.',
    exampleVi: 'Cơm lam ống tre là một đặc sản địa phương nổi tiếng của ngôi làng này.'
  },
  {
    id: 'u2_vw_25',
    word: 'traditional lifestyle',
    phonetic: '/trəˈdɪʃ.ən.əl ˈlaɪf.staɪl/',
    partOfSpeech: 'phrase',
    meaning: 'lối sống truyền thống, phong tục tập quán',
    exampleEn: 'Many elderly villagers still maintain a peaceful, traditional lifestyle.',
    exampleVi: 'Nhiều người cao tuổi trong làng vẫn duy trì lối sống thanh bình, đậm nét truyền thống.'
  },
  {
    id: 'u2_vw_26',
    word: 'meadow',
    phonetic: '/ˈmed.əʊ/',
    partOfSpeech: 'noun',
    meaning: 'đồng cỏ, bãi cỏ xanh tự nhiên',
    exampleEn: 'Cattle and horses are grazing peacefully on the vast green meadow.',
    exampleVi: 'Gia súc và ngựa đang gặm cỏ yên bình trên đồng cỏ xanh bao la.'
  },
  {
    id: 'u2_vw_27',
    word: 'dike',
    phonetic: '/daɪk/',
    partOfSpeech: 'noun',
    meaning: 'con đê, bờ đê chắn nước',
    exampleEn: 'Village children often gather on the high river dike to fly colorful kites.',
    exampleVi: 'Trẻ em trong làng thường tụ tập trên bờ đê cao để thả những cánh diều rực rỡ.'
  }
];

export const UNIT_2_VOCAB_POOL: Question[] = [
  {
    id: 'u2_v_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ nào có nghĩa là "cánh đồng lúa nước" trong tiếng Anh?',
    options: ['Paddy field', 'Orchard', 'Meadow', 'Farmhouse'],
    correctAnswer: 'Paddy field',
    explanation: 'Paddy field là cánh đồng lúa nước; orchard là vườn cây ăn quả; meadow là đồng cỏ.'
  },
  {
    id: 'u2_v_02',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Mùa mà người nông dân bận rộn thu hoạch lúa và mùa màng được gọi là:',
    options: ['Harvest time', 'Winter break', 'Traffic jam', 'Rainy night'],
    correctAnswer: 'Harvest time',
    explanation: 'Harvest time là vụ gặt / mùa thu hoạch nông sản.'
  },
  {
    id: 'u2_v_03',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hành động "chăn dắt gia súc (trâu bò)" trong tiếng Anh là cụm từ nào?',
    options: ['herd the cattle', 'feed the poultry', 'catch the fish', 'fly the kite'],
    correctAnswer: 'herd the cattle',
    explanation: '"herd the cattle" nghĩa là chăn dắt đàn gia súc (trâu, bò).'
  },
  {
    id: 'u2_v_04',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tính từ "hospitable" miêu tả nét tính cách nào của người dân quê?',
    options: ['Hiếu khách và niềm nở', 'Lạnh lùng và khó gần', 'Ích kỷ và độc đoán', 'Nóng tính và ồn ào'],
    correctAnswer: 'Hiếu khách và niềm nở',
    explanation: 'Hospitable mang nghĩa hiếu khách, niềm nở và thân thiện đối với khách ghé thăm.'
  },
  {
    id: 'u2_v_05',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ nào đối nghĩa với "peaceful" (thanh bình, yên tĩnh)?',
    options: ['Noisy', 'Quiet', 'Calm', 'Relaxing'],
    correctAnswer: 'Noisy',
    explanation: 'Peaceful (yên bình) đối nghĩa với Noisy (ồn ào, huyên náo).'
  },
  {
    id: 'u2_v_06',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Loại máy móc nông nghiệp hiện đại vừa gặt vừa tuốt lúa liên hoàn là:',
    options: ['Combine harvester', 'Electric bicycle', 'Washing machine', 'Motorboat'],
    correctAnswer: 'Combine harvester',
    explanation: 'Combine harvester là máy gặt đập liên hợp.'
  },
  {
    id: 'u2_v_07',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tính từ "vast" mang nghĩa là gì khi miêu tả cánh đồng hay đồng cỏ?',
    options: ['Rộng lớn, bao la, bát ngát', 'Chật hẹp và tối tăm', 'Nho nhỏ, chật chội', 'Đông đúc người qua lại'],
    correctAnswer: 'Rộng lớn, bao la, bát ngát',
    explanation: 'Vast có nghĩa là cực kỳ rộng lớn, bao la, ngút ngàn tầm mắt.'
  },
  {
    id: 'u2_v_08',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Con kênh đào dẫn nước tưới tiêu cho đồng ruộng trong tiếng Anh là:',
    options: ['Canal', 'Highway', 'Tunnel', 'Bridge'],
    correctAnswer: 'Canal',
    explanation: 'Canal là kênh rạch, kênh đào dẫn nước thủy lợi.'
  },
  {
    id: 'u2_v_09',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Khu vườn chuyên trồng các loại cây ăn trái như xoài, bưởi, cam gọi là:',
    options: ['Orchard', 'Paddy field', 'Forest', 'Desert'],
    correctAnswer: 'Orchard',
    explanation: 'Orchard là vườn cây ăn quả.'
  },
  {
    id: 'u2_v_10',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cụm từ "feed the poultry" có nghĩa là:',
    options: ['Cho gia cầm (gà, vịt) ăn', 'Chăn trâu bò', 'Bắt cá dưới ao', 'Tưới nước cho hoa'],
    correctAnswer: 'Cho gia cầm (gà, vịt) ăn',
    explanation: 'Poultry là gia cầm (gà, vịt, ngan, ngỗng); feed the poultry = cho gia cầm ăn.'
  },
  {
    id: 'u2_v_11',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "The farmers are ______ heavy bags of rice onto the truck to transport to the factory."',
    options: ['loading', 'flying', 'milking', 'knitting'],
    correctAnswer: 'loading',
    explanation: 'Load something onto: chất hàng / bốc hàng lên xe.'
  },
  {
    id: 'u2_v_12',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hành động dỡ hàng hóa hoặc nông sản từ trên xe xuống được gọi là:',
    options: ['Unload', 'Upload', 'Download', 'Reload'],
    correctAnswer: 'Unload',
    explanation: 'Unload là dỡ hàng hóa xuống.'
  },
  {
    id: 'u2_v_13',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hoạt động "phơi thóc / phơi lúa" trên sân nắng trong tiếng Anh là:',
    options: ['dry the rice', 'cook the rice', 'buy the rice', 'wash the rice'],
    correctAnswer: 'dry the rice',
    explanation: 'Dry the rice: phơi thóc, phơi lúa dưới ánh nắng.'
  },
  {
    id: 'u2_v_14',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ thích hợp: "In the late afternoon, rural children love to ______ kites on the windy dike."',
    options: ['fly', 'make', 'drive', 'swim'],
    correctAnswer: 'fly',
    explanation: 'Fly a kite: thả diều.'
  },
  {
    id: 'u2_v_15',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tính từ "picturesque" dùng để miêu tả một phong cảnh làng quê như thế nào?',
    options: ['Đẹp như tranh vẽ', 'Bẩn thỉu và ô nhiễm', 'Nguy hiểm và trơn trượt', 'Ồn ào và bụi bặm'],
    correctAnswer: 'Đẹp như tranh vẽ',
    explanation: 'Picturesque nghĩa là đẹp cổ kính, thanh bình như trong tranh vẽ.'
  },
  {
    id: 'u2_v_16',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Ngôi nhà nhỏ xinh xắn, ấm cúng ở vùng nông thôn thường được gọi là gì?',
    options: ['Cottage', 'Apartment', 'Skyscraper', 'Office building'],
    correctAnswer: 'Cottage',
    explanation: 'Cottage là ngôi nhà nhỏ ở thôn quê (nhà tranh, nhà vườn).'
  },
  {
    id: 'u2_v_17',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn giới từ chính xác: "Our quiet village is surrounded ______ lush green hills and bamboo."',
    options: ['by', 'with', 'at', 'for'],
    correctAnswer: 'by',
    explanation: 'Cấu trúc bị động: be surrounded by something (được bao quanh bởi cái gì).'
  },
  {
    id: 'u2_v_18',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Động từ "cultivate" trong nông nghiệp đồng nghĩa với động từ nào?',
    options: ['grow / plant crops', 'destroy buildings', 'build skyscrapers', 'sell computers'],
    correctAnswer: 'grow / plant crops',
    explanation: 'Cultivate = canh tác, trồng trọt hoa màu, cây lương thực.'
  },
  {
    id: 'u2_v_19',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Công việc "cày ruộng" trước khi gieo trồng trong tiếng Anh là:',
    options: ['plough the fields', 'paint the walls', 'clean the cars', 'wash the clothes'],
    correctAnswer: 'plough the fields',
    explanation: 'Plough the fields: cày ruộng, xới đất canh tác.'
  },
  {
    id: 'u2_v_20',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Trang trại chuyên nuôi bò sữa lấy sữa tươi nguyên chất gọi là:',
    options: ['Dairy farm', 'Fish pond', 'Pig farm', 'Rice field'],
    correctAnswer: 'Dairy farm',
    explanation: 'Dairy farm là nông trại bò sữa.'
  },
  {
    id: 'u2_v_21',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Món ăn hay sản vật đặc trưng, nổi tiếng của một vùng quê được gọi là:',
    options: ['Specialty', 'Garbage', 'Noise', 'Traffic'],
    correctAnswer: 'Specialty',
    explanation: 'Specialty là đặc sản địa phương.'
  },
  {
    id: 'u2_v_22',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "Many villagers still preserve their peaceful ______ lifestyle with handmade crafts."',
    options: ['traditional', 'modern', 'digital', 'industrial'],
    correctAnswer: 'traditional',
    explanation: 'Traditional lifestyle: lối sống truyền thống.'
  },
  {
    id: 'u2_v_23',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Đồng cỏ xanh tự nhiên nơi gia súc gặm cỏ được gọi là:',
    options: ['Meadow', 'Supermarket', 'Airport', 'Stadium'],
    correctAnswer: 'Meadow',
    explanation: 'Meadow là đồng cỏ xanh tự nhiên.'
  },
  {
    id: 'u2_v_24',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Bờ đê đắp bằng đất/đá dọc bờ sông để ngăn lũ lụt và làm lối đi là:',
    options: ['Dike', 'Subway', 'Elevator', 'Escalator'],
    correctAnswer: 'Dike',
    explanation: 'Dike là con đê, bờ đê ven sông.'
  },
  {
    id: 'u2_v_25',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tính từ "well-trained" khi nói về chó chăn gia súc (sheepdogs) có nghĩa là:',
    options: ['Được huấn luyện bài bản và lành nghề', 'Chưa từng được dạy dỗ', 'Rất hung dữ và nguy hiểm', 'Luôn luôn buồn ngủ'],
    correctAnswer: 'Được huấn luyện bài bản và lành nghề',
    explanation: 'Well-trained nghĩa là được huấn luyện bài bản, có kỹ năng tốt.'
  },
  {
    id: 'u2_v_26',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ nào đồng nghĩa với "welcoming and friendly to guests"?',
    options: ['Hospitable', 'Hostile', 'Greedy', 'Impatient'],
    correctAnswer: 'Hospitable',
    explanation: 'Hospitable = mến khách, thân thiện và nồng hậu.'
  },
  {
    id: 'u2_v_27',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "On hot summer afternoons, boys often jump into the clear river to ______ fish."',
    options: ['catch', 'build', 'herd', 'fly'],
    correctAnswer: 'catch',
    explanation: 'Catch fish: bắt cá, câu cá.'
  },
  {
    id: 'u2_v_28',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn từ trái nghĩa với động từ "load" (chất hàng lên xe):',
    options: ['unload', 'upload', 'download', 'overload'],
    correctAnswer: 'unload',
    explanation: 'Unload (bốc dỡ hàng xuống) trái nghĩa với load (chất hàng lên).'
  },
  {
    id: 'u2_v_29',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Công trình hoặc cảnh tượng nào sau đây KHÔNG thuộc về vùng nông thôn yên bình?',
    options: ['Heavy traffic jams with towering skyscrapers', 'Golden paddy fields during harvest time', 'Flocks of white storks flying over canals', 'Children flying kites on the river dike'],
    correctAnswer: 'Heavy traffic jams with towering skyscrapers',
    explanation: 'Tắc đường nặng và tòa nhà chọc trời thuộc về thành thị đông đúc, không phải nông thôn.'
  },
  {
    id: 'u2_v_30',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "The modern combine ______ saves local farmers immense time and labor during harvest."',
    options: ['harvester', 'computer', 'microwave', 'smartphone'],
    correctAnswer: 'harvester',
    explanation: 'Combine harvester: máy gặt đập liên hợp.'
  }
];

// ================= UNIT 3 EXTENSIVE VOCABULARY WORDS & QUESTION POOL =================
// Topic: Teenagers (Thanh thiếu niên - Câu lạc bộ, Áp lực học đường, Mạng xã hội)
// Curriculum: Tiếng Anh 8 - Global Success (Kết nối tri thức với cuộc sống) - Unit 3

export const UNIT_3_VOCAB_WORDS_POOL: VocabWord[] = [
  {
    id: 'u3_vw_01',
    word: 'peer pressure',
    phonetic: '/pɪər ˈpreʃ.ər/',
    partOfSpeech: 'noun',
    meaning: 'áp lực từ bạn bè cùng trang lứa',
    exampleEn: 'Many teens suffer from peer pressure to get top marks in class.',
    exampleVi: 'Nhiều bạn trẻ chịu áp lực từ bạn bè cùng trang lứa để đạt điểm cao trong lớp.'
  },
  {
    id: 'u3_vw_02',
    word: 'school club',
    phonetic: '/skuːl klʌb/',
    partOfSpeech: 'noun',
    meaning: 'câu lạc bộ trường học',
    exampleEn: 'Joining a school club helps students make friends and learn teamwork skills.',
    exampleVi: 'Tham gia câu lạc bộ trường học giúp học sinh kết bạn và học kỹ năng làm việc nhóm.'
  },
  {
    id: 'u3_vw_03',
    word: 'stressful',
    phonetic: '/ˈstres.fəl/',
    partOfSpeech: 'adjective',
    meaning: 'căng thẳng, gây áp lực',
    exampleEn: 'Studying for the final examinations can be very stressful.',
    exampleVi: 'Ôn tập cho các kỳ thi học kỳ có thể rất căng thẳng.'
  },
  {
    id: 'u3_vw_04',
    word: 'browse website',
    phonetic: '/braʊz ˈweb.saɪt/',
    partOfSpeech: 'phrase',
    meaning: 'lướt xem thông tin trên trang web',
    exampleEn: 'Students often browse educational websites to search for research materials.',
    exampleVi: 'Học sinh thường lướt các trang web giáo dục để tìm kiếm tài liệu nghiên cứu.'
  },
  {
    id: 'u3_vw_05',
    word: 'forum',
    phonetic: '/ˈfɔː.rəm/',
    partOfSpeech: 'noun',
    meaning: 'diễn đàn trực tuyến để thảo luận',
    exampleEn: 'Our English class has an online forum to discuss project assignments.',
    exampleVi: 'Lớp tiếng Anh của chúng tôi có diễn đàn trực tuyến để thảo luận bài tập dự án.'
  },
  {
    id: 'u3_vw_06',
    word: 'social media',
    phonetic: '/ˌsəʊ.ʃəl ˈmiː.di.ə/',
    partOfSpeech: 'noun',
    meaning: 'mạng xã hội (Facebook, TikTok, v.v.)',
    exampleEn: 'Teenagers shouldn\'t spend too much time scrolling through social media.',
    exampleVi: 'Thanh thiếu niên không nên dành quá nhiều thời gian lướt mạng xã hội.'
  },
  {
    id: 'u3_vw_07',
    word: 'bully',
    phonetic: '/ˈbʊl.i/',
    partOfSpeech: 'verb / noun',
    meaning: 'bắt nạt, ức hiếp / kẻ bắt nạt',
    exampleEn: 'Students must speak to teachers immediately if someone tries to bully them.',
    exampleVi: 'Học sinh phải báo ngay cho giáo viên nếu có ai đó cố tình bắt nạt mình.'
  },
  {
    id: 'u3_vw_08',
    word: 'expectation',
    phonetic: '/ˌek.spekˈteɪ.ʃən/',
    partOfSpeech: 'noun',
    meaning: 'sự kỳ vọng, mong đợi',
    exampleEn: 'Parents\' high expectations can sometimes make teenagers feel anxious.',
    exampleVi: 'Kỳ vọng quá cao của cha mẹ đôi khi có thể khiến các bạn tuổi teen cảm thấy lo âu.'
  },
  {
    id: 'u3_vw_09',
    word: 'focused',
    phonetic: '/ˈfəʊ.kəst/',
    partOfSpeech: 'adjective',
    meaning: 'tập trung cao độ vào việc gì',
    exampleEn: 'You should stay focused during lectures to understand lessons deeply.',
    exampleVi: 'Bạn nên giữ tập trung trong các bài giảng để hiểu bài sâu sắc.'
  },
  {
    id: 'u3_vw_10',
    word: 'log on',
    phonetic: '/lɒɡ ɒn/',
    partOfSpeech: 'phrasal verb',
    meaning: 'đăng nhập vào mạng hoặc tài khoản',
    exampleEn: 'Please log on to the school website to submit your homework before 9 PM.',
    exampleVi: 'Vui lòng đăng nhập vào trang web trường học để nộp bài tập về nhà trước 9 giờ tối.'
  },
  {
    id: 'u3_vw_11',
    word: 'connect with',
    phonetic: '/kəˈnekt wɪð/',
    partOfSpeech: 'phrase',
    meaning: 'kết nối, giao lưu với',
    exampleEn: 'School events help students connect with friends from other classes.',
    exampleVi: 'Các sự kiện ở trường giúp học sinh kết nối với bạn bè từ những lớp khác.'
  },
  {
    id: 'u3_vw_12',
    word: 'check notifications',
    phonetic: '/tʃek ˌnəʊ.tɪ.fɪˈkeɪ.ʃənz/',
    partOfSpeech: 'phrase',
    meaning: 'kiểm tra các thông báo mới',
    exampleEn: 'Minh frequently checks notifications on his phone during study breaks.',
    exampleVi: 'Minh thường xuyên kiểm tra thông báo trên điện thoại trong giờ giải lao.'
  },
  {
    id: 'u3_vw_13',
    word: 'upload a post',
    phonetic: '/ʌpˈləʊd ə pəʊst/',
    partOfSpeech: 'phrase',
    meaning: 'đăng tải bài viết lên trang cá nhân/mạng',
    exampleEn: 'She uploaded a post celebrating her team\'s science fair victory.',
    exampleVi: 'Cô ấy đã đăng một bài viết chúc mừng chiến thắng của đội mình tại hội chợ khoa học.'
  },
  {
    id: 'u3_vw_14',
    word: 'guidance counsellor',
    phonetic: '/ˈɡaɪ.dəns ˈkaʊn.səl.ər/',
    partOfSpeech: 'noun',
    meaning: 'chuyên viên tư vấn tâm lý học đường',
    exampleEn: 'The school guidance counsellor provides great advice on dealing with stress.',
    exampleVi: 'Chuyên viên tư vấn tâm lý của trường đưa ra những lời khuyên hữu ích để đối phó với căng thẳng.'
  },
  {
    id: 'u3_vw_15',
    word: 'overloaded',
    phonetic: '/ˌəʊ.vəˈləʊ.dɪd/',
    partOfSpeech: 'adjective',
    meaning: 'bị quá tải (bài tập, công việc)',
    exampleEn: 'Having five assignments in one week makes him feel completely overloaded.',
    exampleVi: 'Có năm bài tập trong một tuần khiến cậu ấy cảm thấy hoàn toàn bị quá tải.'
  },
  {
    id: 'u3_vw_16',
    word: 'calm',
    phonetic: '/kɑːm/',
    partOfSpeech: 'adjective',
    meaning: 'bình tĩnh, điềm tĩnh',
    exampleEn: 'Take a deep breath and stay calm before answering difficult questions.',
    exampleVi: 'Hãy hít một hơi thật sâu và giữ bình tĩnh trước khi trả lời các câu hỏi khó.'
  },
  {
    id: 'u3_vw_17',
    word: 'teamwork skills',
    phonetic: '/ˈtiːm.wɜːk skɪlz/',
    partOfSpeech: 'noun',
    meaning: 'kỹ năng làm việc nhóm',
    exampleEn: 'Group projects help develop essential teamwork skills for the future.',
    exampleVi: 'Các dự án nhóm giúp phát triển kỹ năng làm việc nhóm thiết yếu cho tương lai.'
  },
  {
    id: 'u3_vw_18',
    word: 'midterm exam',
    phonetic: '/ˌmɪd.tɜːm ɪɡˈzæm/',
    partOfSpeech: 'noun',
    meaning: 'kỳ thi giữa kỳ',
    exampleEn: 'Students are revising grammar and vocabulary for their upcoming midterm exam.',
    exampleVi: 'Học sinh đang ôn tập ngữ pháp và từ vựng cho kỳ thi giữa kỳ sắp tới.'
  },
  {
    id: 'u3_vw_19',
    word: 'curious',
    phonetic: '/ˈkjʊə.ri.əs/',
    partOfSpeech: 'adjective',
    meaning: 'tò mò, ham học hỏi và khám phá',
    exampleEn: 'Curious teenagers love experimenting with new science projects.',
    exampleVi: 'Những bạn trẻ tò mò rất thích thử nghiệm các dự án khoa học mới mẻ.'
  },
  {
    id: 'u3_vw_20',
    word: 'cheat',
    phonetic: '/tʃiːt/',
    partOfSpeech: 'verb',
    meaning: 'gian lận trong thi cử / lừa dối',
    exampleEn: 'Cheating in exams is strictly prohibited in our school.',
    exampleVi: 'Gian lận trong các kỳ thi bị nghiêm cấm hoàn toàn ở trường chúng tôi.'
  },
  {
    id: 'u3_vw_21',
    word: 'arts and crafts club',
    phonetic: '/ɑːts ænd krɑːfts klʌb/',
    partOfSpeech: 'noun',
    meaning: 'câu lạc bộ thủ công mỹ thuật',
    exampleEn: 'We make handmade cards and pottery at the arts and crafts club.',
    exampleVi: 'Chúng tôi làm thiệp thủ công và đồ gốm tại câu lạc bộ thủ công mỹ thuật.'
  },
  {
    id: 'u3_vw_22',
    word: 'compete with',
    phonetic: '/kəmˈpiːt wɪð/',
    partOfSpeech: 'phrase',
    meaning: 'cạnh tranh, thi đua với',
    exampleEn: 'Students should cooperate with each other rather than just compete with classmates.',
    exampleVi: 'Học sinh nên hợp tác cùng nhau hơn là chỉ ganh đua với bạn cùng lớp.'
  },
  {
    id: 'u3_vw_23',
    word: 'balance study and play',
    phonetic: '/ˈbæl.əns ˈstʌd.i ænd pleɪ/',
    partOfSpeech: 'phrase',
    meaning: 'cân bằng giữa việc học và giải trí',
    exampleEn: 'It is vital to balance study and play to stay physically and mentally healthy.',
    exampleVi: 'Việc cân bằng giữa học tập và vui chơi là rất quan trọng để giữ sức khỏe thể chất lẫn tinh thần.'
  },
  {
    id: 'u3_vw_24',
    word: 'discuss group work',
    phonetic: '/dɪˈskʌs ɡruːp wɜːk/',
    partOfSpeech: 'phrase',
    meaning: 'thảo luận bài tập nhóm',
    exampleEn: 'We met at the library after school to discuss our group work.',
    exampleVi: 'Chúng tôi đã gặp nhau tại thư viện sau giờ học để thảo luận bài tập nhóm.'
  },
  {
    id: 'u3_vw_25',
    word: 'share feelings',
    phonetic: '/ʃeər ˈfiː.lɪŋz/',
    partOfSpeech: 'phrase',
    meaning: 'chia sẻ cảm xúc, tâm sự với người khác',
    exampleEn: 'Sharing your feelings with trustworthy friends can ease stress significantly.',
    exampleVi: 'Chia sẻ cảm xúc với bạn bè đáng tin cậy có thể làm giảm căng thẳng một cách đáng kể.'
  },
  {
    id: 'u3_vw_26',
    word: 'teenager',
    phonetic: '/ˈtiːnˌeɪ.dʒər/',
    partOfSpeech: 'noun',
    meaning: 'thanh thiếu niên (từ 13 đến 19 tuổi)',
    exampleEn: 'Most teenagers enjoy listening to trending music and using smartphones.',
    exampleVi: 'Hầu hết các bạn tuổi teen thích nghe nhạc thịnh hành và sử dụng điện thoại thông minh.'
  },
  {
    id: 'u3_vw_27',
    word: 'class forum',
    phonetic: '/klɑːs ˈfɔː.rəm/',
    partOfSpeech: 'noun',
    meaning: 'diễn đàn trực tuyến của lớp',
    exampleEn: 'The class monitor posted the timetable update on our class forum.',
    exampleVi: 'Lớp trưởng đã đăng thông báo cập nhật thời khóa biểu lên diễn đàn lớp học.'
  }
];

export const UNIT_3_VOCAB_POOL: Question[] = [
  {
    id: 'u3_v_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Thuật ngữ "peer pressure" có nghĩa là gì trong tiếng Việt?',
    options: ['Áp lực từ bạn bè cùng trang lứa', 'Áp lực từ thời tiết nóng nực', 'Kỳ nghỉ hè của học sinh', 'Hoạt động thể dục thể thao'],
    correctAnswer: 'Áp lực từ bạn bè cùng trang lứa',
    explanation: 'Peer pressure là áp lực từ bạn bè đồng trang lứa để hòa nhập hoặc đạt thành tích.'
  },
  {
    id: 'u3_v_02',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Nơi học sinh có thể tham gia sinh hoạt theo sở thích như âm nhạc, hội họa, thể thao ở trường gọi là:',
    options: ['School club', 'Traffic jam', 'Paddy field', 'Supermarket'],
    correctAnswer: 'School club',
    explanation: 'School club là câu lạc bộ trường học.'
  },
  {
    id: 'u3_v_03',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tính từ nào miêu tả cảm giác áp lực, căng thẳng khi chuẩn bị thi cử?',
    options: ['Stressful', 'Peaceful', 'Lazy', 'Comfortable'],
    correctAnswer: 'Stressful',
    explanation: 'Stressful nghĩa là căng thẳng, nhiều áp lực.'
  },
  {
    id: 'u3_v_04',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cụm từ "browse website" có nghĩa là gì?',
    options: ['Lướt xem trang web', 'Mua sắm ngoài chợ', 'Chăm sóc thú cưng', 'Xây dựng nhà cửa'],
    correctAnswer: 'Lướt xem trang web',
    explanation: 'Browse website = lướt xem các trang web trên mạng.'
  },
  {
    id: 'u3_v_05',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Nơi mọi người trên mạng trao đổi, đặt câu hỏi và thảo luận về các chủ đề gọi là:',
    options: ['Forum', 'Cottage', 'Meadow', 'Harvester'],
    correctAnswer: 'Forum',
    explanation: 'Forum là diễn đàn thảo luận trực tuyến.'
  },
  {
    id: 'u3_v_06',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Các nền tảng trực tuyến như Facebook, Instagram, TikTok được gọi chung là:',
    options: ['Social media', 'Local specialty', 'Irrigation canal', 'Handmade craft'],
    correctAnswer: 'Social media',
    explanation: 'Social media là mạng xã hội.'
  },
  {
    id: 'u3_v_07',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hành vi "bắt nạt, trêu chọc thô bạo hoặc đe dọa bạn bè" trong tiếng Anh là:',
    options: ['Bully', 'Help', 'Praise', 'Support'],
    correctAnswer: 'Bully',
    explanation: 'Bully là bắt nạt, đe dọa người khác.'
  },
  {
    id: 'u3_v_08',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ "expectation" mang ý nghĩa là gì?',
    options: ['Sự kỳ vọng, mong đợi', 'Sự thất vọng hoàn toàn', 'Sự lười biếng', 'Trò chơi giải trí'],
    correctAnswer: 'Sự kỳ vọng, mong đợi',
    explanation: 'Expectation nghĩa là sự kỳ vọng, trông đợi từ gia đình hoặc bản thân.'
  },
  {
    id: 'u3_v_09',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "To achieve good study results, you must stay ______ during class lessons."',
    options: ['focused', 'bored', 'asleep', 'careless'],
    correctAnswer: 'focused',
    explanation: 'Stay focused = giữ sự tập trung cao độ.'
  },
  {
    id: 'u3_v_10',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cụm động từ "log on" (hoặc "log in") có nghĩa là:',
    options: ['Đăng nhập vào tài khoản / hệ thống', 'Đăng xuất khỏi mạng', 'Xóa tài khoản', 'Tắt nguồn máy tính'],
    correctAnswer: 'Đăng nhập vào tài khoản / hệ thống',
    explanation: 'Log on / Log in = đăng nhập vào tài khoản trực tuyến.'
  },
  {
    id: 'u3_v_11',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn giới từ đúng: "School clubs allow students to connect ______ peers who share similar interests."',
    options: ['with', 'at', 'on', 'about'],
    correctAnswer: 'with',
    explanation: 'Connect with someone: kết nối, giao lưu với ai.'
  },
  {
    id: 'u3_v_12',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hành động "kiểm tra thông báo trên điện thoại" trong tiếng Anh là:',
    options: ['check notifications', 'feed the poultry', 'knit a sweater', 'plough the field'],
    correctAnswer: 'check notifications',
    explanation: 'Check notifications: kiểm tra thông báo.'
  },
  {
    id: 'u3_v_13',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hành động "đăng một bài viết lên diễn đàn hoặc mạng xã hội" là:',
    options: ['upload a post', 'download a movie', 'delete a comment', 'turn off the phone'],
    correctAnswer: 'upload a post',
    explanation: 'Upload a post = đăng tải một bài viết/bài đăng.'
  },
  {
    id: 'u3_v_14',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Thầy/cô chuyên viên tư vấn tâm lý học đường trong tiếng Anh là:',
    options: ['Guidance counsellor', 'Tour guide', 'Flight attendant', 'Cashier'],
    correctAnswer: 'Guidance counsellor',
    explanation: 'Guidance counsellor là chuyên viên tư vấn tâm lý / hướng nghiệp học đường.'
  },
  {
    id: 'u3_v_15',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Khi học sinh có quá nhiều bài tập và cảm thấy không thể xoay xở kịp, ta dùng tính từ:',
    options: ['Overloaded', 'Relaxed', 'Carefree', 'Energetic'],
    correctAnswer: 'Overloaded',
    explanation: 'Overloaded nghĩa là bị quá tải (bài vở, trách nhiệm).'
  },
  {
    id: 'u3_v_16',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ nào đồng nghĩa với "peaceful and quiet / keeping composure under stress"?',
    options: ['Calm', 'Noisy', 'Furious', 'Terrified'],
    correctAnswer: 'Calm',
    explanation: 'Calm = bình tĩnh, điềm đạm, không hoảng loạn.'
  },
  {
    id: 'u3_v_17',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Kỹ năng hợp tác, chia sẻ công việc với các bạn trong nhóm gọi là:',
    options: ['Teamwork skills', 'Driving skills', 'Cooking skills', 'Swimming skills'],
    correctAnswer: 'Teamwork skills',
    explanation: 'Teamwork skills là kỹ năng làm việc nhóm.'
  },
  {
    id: 'u3_v_18',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Kỳ thi diễn ra vào khoảng giữa học kỳ để đánh giá kiến thức gọi là:',
    options: ['Midterm exam', 'Entrance exam', 'Driving test', 'Sport match'],
    correctAnswer: 'Midterm exam',
    explanation: 'Midterm exam là bài kiểm tra / kỳ thi giữa kỳ.'
  },
  {
    id: 'u3_v_19',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tính từ "curious" miêu tả nét tính cách nào của tuổi trẻ?',
    options: ['Tò mò, ham tìm hiểu và khám phá', 'Bảo thủ, không chịu nghe ai', 'Nhút nhát, lười suy nghĩ', 'Chán nản, thờ ơ'],
    correctAnswer: 'Tò mò, ham tìm hiểu và khám phá',
    explanation: 'Curious có nghĩa là tò mò, hiếu kỳ, thích khám phá.'
  },
  {
    id: 'u3_v_20',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hành vi gian lận trong giờ kiểm tra hoặc bài thi trong tiếng Anh là động từ:',
    options: ['Cheat', 'Support', 'Guide', 'Revise'],
    correctAnswer: 'Cheat',
    explanation: 'Cheat = gian lận, không trung thực.'
  },
  {
    id: 'u3_v_21',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Câu lạc bộ nơi học sinh sáng tạo các món đồ thủ công mỹ nghệ, vẽ tranh là:',
    options: ['Arts and crafts club', 'Chess club', 'Football team', 'Science lab'],
    correctAnswer: 'Arts and crafts club',
    explanation: 'Arts and crafts club: câu lạc bộ thủ công mỹ thuật.'
  },
  {
    id: 'u3_v_22',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn cụm từ đúng: "Students shouldn\'t feel pressured to ______ their friends for the highest scores."',
    options: ['compete with', 'share with', 'listen to', 'agree with'],
    correctAnswer: 'compete with',
    explanation: 'Compete with: cạnh tranh, thi đua ganh gắt với ai.'
  },
  {
    id: 'u3_v_23',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Để có sức khỏe tốt và tinh thần thoải mái, thanh thiếu niên cần biết cách:',
    options: ['balance study and play', 'play games all night', 'skip all meals', 'avoid going to school'],
    correctAnswer: 'balance study and play',
    explanation: 'Balance study and play: cân bằng giữa học tập và vui chơi.'
  },
  {
    id: 'u3_v_24',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "Before starting the presentation, our group gathered to ______ the assignment."',
    options: ['discuss', 'erase', 'refuse', 'ignore'],
    correctAnswer: 'discuss',
    explanation: 'Discuss group work: thảo luận bài tập nhóm.'
  },
  {
    id: 'u3_v_25',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cụm từ "share feelings" mang ý nghĩa là:',
    options: ['Chia sẻ cảm xúc, tâm sự', 'Giấu kín nỗi buồn', 'Mua quà tặng bạn', 'Chơi trò chơi'],
    correctAnswer: 'Chia sẻ cảm xúc, tâm sự',
    explanation: 'Share feelings: chia sẻ cảm xúc, giải tỏa tâm lý.'
  },
  {
    id: 'u3_v_26',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ "teenager" chỉ nhóm lứa tuổi nào?',
    options: ['Người từ 13 đến 19 tuổi', 'Trẻ sơ sinh dưới 1 tuổi', 'Người cao tuổi trên 60', 'Trẻ mầm non 3-5 tuổi'],
    correctAnswer: 'Người từ 13 đến 19 tuổi',
    explanation: 'Teenager (thanh thiếu niên) là những người trong độ tuổi từ 13 đến 19.'
  },
  {
    id: 'u3_v_27',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Diễn đàn riêng của tập thể lớp để trao đổi thông báo và bài học được gọi là:',
    options: ['Class forum', 'Supermarket board', 'Bus station', 'Post office'],
    correctAnswer: 'Class forum',
    explanation: 'Class forum là diễn đàn trực tuyến của lớp.'
  },
  {
    id: 'u3_v_28',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn từ trái nghĩa với tính từ "stressful" (căng thẳng):',
    options: ['relaxing', 'exhausting', 'tiring', 'anxious'],
    correctAnswer: 'relaxing',
    explanation: 'Relaxing (thư giãn, dễ chịu) trái nghĩa với stressful (căng thẳng).'
  },
  {
    id: 'u3_v_29',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Để giảm bớt áp lực bài vở (overloaded), bạn nên làm gì?',
    options: ['Manage time wisely and ask for guidance', 'Stay up until 3 AM scrolling social media', 'Refuse to do any homework', 'Blame classmates'],
    correctAnswer: 'Manage time wisely and ask for guidance',
    explanation: 'Quản lý thời gian hợp lý và tìm kiếm sự hướng dẫn là giải pháp giảm tải áp lực đúng đắn.'
  },
  {
    id: 'u3_v_30',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "Joining school clubs is a wonderful way to improve your ______ and make friends."',
    options: ['teamwork skills', 'traffic rules', 'weather forecast', 'farming tools'],
    correctAnswer: 'teamwork skills',
    explanation: 'Teamwork skills: kỹ năng làm việc nhóm.'
  }
];

// ================= UNIT 4 EXTENSIVE VOCABULARY WORDS & QUESTION POOL =================
// Topic: Ethnic groups of Viet Nam (Các dân tộc Việt Nam - Nhà sàn, Trang phục, Ruộng bậc thang, Lễ hội)
// Curriculum: Tiếng Anh 8 - Global Success (Kết nối tri thức với cuộc sống) - Unit 4

export const UNIT_4_VOCAB_WORDS_POOL: VocabWord[] = [
  {
    id: 'u4_vw_01',
    word: 'stilt house',
    phonetic: '/stɪlt haʊs/',
    partOfSpeech: 'noun',
    meaning: 'nhà sàn truyền thống',
    exampleEn: 'Many ethnic minority groups live in traditional stilt houses made of wood and bamboo.',
    exampleVi: 'Nhiều dân tộc thiểu số sống trong những ngôi nhà sàn truyền thống làm từ gỗ và tre.'
  },
  {
    id: 'u4_vw_02',
    word: 'terraced field',
    phonetic: '/ˈter.əst fiːld/',
    partOfSpeech: 'noun',
    meaning: 'ruộng bậc thang trên sườn núi',
    exampleEn: 'Terraced fields in Mu Cang Chai look like golden giant staircases in harvest season.',
    exampleVi: 'Ruộng bậc thang ở Mù Cang Chải trông như những chiếc cầu thang khổng lồ dát vàng vào mùa gặt.'
  },
  {
    id: 'u4_vw_03',
    word: 'communal house',
    phonetic: '/ˈkɒm.jə.nəl haʊs/',
    partOfSpeech: 'noun',
    meaning: 'nhà rông / nhà sinh hoạt cộng đồng buôn làng',
    exampleEn: 'Villagers gather at the communal house for traditional meetings and festivals.',
    exampleVi: 'Dân làng tập trung tại nhà rông cho các cuộc họp truyền thống và lễ hội.'
  },
  {
    id: 'u4_vw_04',
    word: 'costume',
    phonetic: '/ˈkɒs.tjuːm/',
    partOfSpeech: 'noun',
    meaning: 'trang phục truyền thống dân tộc',
    exampleEn: 'Hmong women wear colorful handmade costumes with delicate embroidery.',
    exampleVi: 'Phụ nữ H\'Mông mặc những bộ trang phục thổ cẩm thủ công sặc sỡ với hoa văn thêu tinh xảo.'
  },
  {
    id: 'u4_vw_05',
    word: 'open-air market',
    phonetic: '/ˈəʊ.pən eər ˈmɑː.kɪt/',
    partOfSpeech: 'noun',
    meaning: 'chợ phiên ngoài trời ở vùng cao',
    exampleEn: 'Local people walk miles to trade goods at the weekend open-air market.',
    exampleVi: 'Người dân địa phương đi bộ nhiều dặm để trao đổi hàng hóa tại chợ phiên ngoài trời cuối tuần.'
  },
  {
    id: 'u4_vw_06',
    word: 'ethnic minority',
    phonetic: '/ˈeθ.nɪk maɪˈnɒr.ə.ti/',
    partOfSpeech: 'noun',
    meaning: 'dân tộc thiểu số',
    exampleEn: 'Viet Nam has 53 ethnic minority groups, each possessing unique traditions.',
    exampleVi: 'Việt Nam có 53 dân tộc thiểu số, mỗi dân tộc sở hữu những nét truyền thống độc đáo.'
  },
  {
    id: 'u4_vw_07',
    word: 'weave',
    phonetic: '/wiːv/',
    partOfSpeech: 'verb',
    meaning: 'dệt (vải thổ cẩm), đan lát',
    exampleEn: 'Thai women learn how to weave traditional cloth on wooden looms from an early age.',
    exampleVi: 'Phụ nữ Thái học cách dệt vải thổ cẩm truyền thống trên khung cửi gỗ từ khi còn nhỏ.'
  },
  {
    id: 'u4_vw_08',
    word: 'musical instrument',
    phonetic: '/ˈmjuː.zɪ.kəl ˈɪn.strə.mənt/',
    partOfSpeech: 'noun',
    meaning: 'nhạc cụ truyền thống (khèn, cồng chiêng, đàn tính)',
    exampleEn: 'The Dan Tinh is a popular musical instrument of the Tay and Nung ethnic people.',
    exampleVi: 'Đàn Tính là nhạc cụ phổ biến của đồng bào dân tộc Tày và Nùng.'
  },
  {
    id: 'u4_vw_09',
    word: 'gong',
    phonetic: '/ɡɒŋ/',
    partOfSpeech: 'noun',
    meaning: 'cồng, chiêng (bằng đồng)',
    exampleEn: 'The Space of Gong Culture in the Central Highlands is recognized by UNESCO.',
    exampleVi: 'Không gian văn hóa Cồng chiêng Tây Nguyên được UNESCO công nhận là di sản.'
  },
  {
    id: 'u4_vw_10',
    word: 'overlook',
    phonetic: '/ˌəʊ.vəˈlʊk/',
    partOfSpeech: 'verb',
    meaning: 'nhìn ra từ trên cao, hướng ra',
    exampleEn: 'Their stilt house overlooks a green valley and a peaceful stream.',
    exampleVi: 'Ngôi nhà sàn của họ nhìn ra một thung lũng xanh tươi và một con suối yên bình.'
  },
  {
    id: 'u4_vw_11',
    word: 'waterwheel',
    phonetic: '/ˈwɔː.tə.wiːl/',
    partOfSpeech: 'noun',
    meaning: 'cọn nước / guồng nước dẫn nước lên đồng ruộng',
    exampleEn: 'Giant wooden waterwheels scoop water from the river to irrigate mountain crops.',
    exampleVi: 'Những cọn nước khổng lồ bằng gỗ múc nước từ sông để tưới cho các nương rẫy vùng núi.'
  },
  {
    id: 'u4_vw_12',
    word: 'five-colour sticky rice',
    phonetic: '/faɪv ˈkʌl.ər ˈstɪk.i raɪs/',
    partOfSpeech: 'noun',
    meaning: 'xôi ngũ sắc (đặc sản Tây Bắc)',
    exampleEn: 'Five-colour sticky rice is an indispensable specialty during traditional festivals.',
    exampleVi: 'Xôi ngũ sắc là món đặc sản không thể thiếu trong các dịp lễ hội truyền thống.'
  },
  {
    id: 'u4_vw_13',
    word: 'folk dance',
    phonetic: '/fəʊk dɑːns/',
    partOfSpeech: 'noun',
    meaning: 'điệu múa dân gian (múa xòe, múa sạp)',
    exampleEn: 'Tourists enjoy joining the joyful bamboo folk dance with local youth.',
    exampleVi: 'Du khách rất hào hứng tham gia điệu múa sạp dân gian sôi nổi cùng thanh niên địa phương.'
  },
  {
    id: 'u4_vw_14',
    word: 'preserve',
    phonetic: '/prɪˈzɜːv/',
    partOfSpeech: 'verb',
    meaning: 'bảo tồn, gìn giữ (bản sắc văn hóa, truyền thống)',
    exampleEn: 'Young generations should strive to preserve their ancestors\' cultural identity.',
    exampleVi: 'Thế hệ trẻ nên nỗ lực bảo tồn bản sắc văn hóa của tổ tiên mình.'
  },
  {
    id: 'u4_vw_15',
    word: 'post',
    phonetic: '/pəʊst/',
    partOfSpeech: 'noun',
    meaning: 'cột trụ (chống đỡ nhà sàn)',
    exampleEn: 'A sturdy stilt house stands firmly on tall wooden posts.',
    exampleVi: 'Một ngôi nhà sàn kiên cố đứng vững chãi trên những cột trụ gỗ cao.'
  },
  {
    id: 'u4_vw_16',
    word: 'staircase',
    phonetic: '/ˈsteə.keɪs/',
    partOfSpeech: 'noun',
    meaning: 'cầu thang lên nhà sàn',
    exampleEn: 'In Ede matriarchal culture, the main wooden staircase has carved breast symbols.',
    exampleVi: 'Trong văn hóa mẫu hệ của người Ê-đê, cầu thang gỗ chính được khắc biểu tượng bầu sữa mẹ.'
  },
  {
    id: 'u4_vw_17',
    word: 'embroidery',
    phonetic: '/ɪmˈbrɔɪ.dər.i/',
    partOfSpeech: 'noun',
    meaning: 'nghề thêu / hoa văn thêu tay',
    exampleEn: 'Dao women are famous for their intricate floral embroidery patterns.',
    exampleVi: 'Phụ nữ Dao nổi tiếng với những hoa văn thêu tay họa tiết hoa lá cầu kỳ.'
  },
  {
    id: 'u4_vw_18',
    word: 'mountainous region',
    phonetic: '/ˈmaʊn.tɪ.nəs ˈriː.dʒən/',
    partOfSpeech: 'noun',
    meaning: 'khu vực miền núi / vùng núi cao',
    exampleEn: 'Most ethnic minority groups in northern Viet Nam live in mountainous regions.',
    exampleVi: 'Phần lớn các dân tộc thiểu số ở miền Bắc Việt Nam sinh sống tại các khu vực miền núi.'
  },
  {
    id: 'u4_vw_19',
    word: 'highland',
    phonetic: '/ˈhaɪ.lənd/',
    partOfSpeech: 'noun',
    meaning: 'vùng cao nguyên',
    exampleEn: 'The Central Highlands is home to the Gia Rai and Ba Na ethnic groups.',
    exampleVi: 'Vùng Tây Nguyên là quê hương của các nhóm dân tộc Gia Rai và Ba Na.'
  },
  {
    id: 'u4_vw_20',
    word: 'customs and traditions',
    phonetic: '/ˈkʌs.təmz ænd trəˈdɪʃ.ənz/',
    partOfSpeech: 'phrase',
    meaning: 'phong tục tập quán và truyền thống',
    exampleEn: 'Each ethnic group has their own unique customs and traditions.',
    exampleVi: 'Mỗi nhóm dân tộc đều có những phong tục tập quán và truyền thống độc đáo riêng.'
  },
  {
    id: 'u4_vw_21',
    word: 'bamboo flute',
    phonetic: '/bæmˈbuː fluːt/',
    partOfSpeech: 'noun',
    meaning: 'sáo trúc',
    exampleEn: 'The sweet melody of the bamboo flute echoed across the quiet valley.',
    exampleVi: 'Giai điệu ngọt ngào của tiếng sáo trúc vang vọng khắp thung lũng yên tĩnh.'
  },
  {
    id: 'u4_vw_22',
    word: 'majority',
    phonetic: '/məˈdʒɒr.ə.ti/',
    partOfSpeech: 'noun',
    meaning: 'đa số, chiếm số đông (người Kinh)',
    exampleEn: 'The Kinh people make up the majority of Viet Nam\'s total population.',
    exampleVi: 'Người Kinh chiếm đa số trong tổng dân số Việt Nam.'
  },
  {
    id: 'u4_vw_23',
    word: 'celebrate',
    phonetic: '/ˈsel.ə.breɪt/',
    partOfSpeech: 'verb',
    meaning: 'tổ chức lễ kỷ niệm / ăn mừng lễ hội',
    exampleEn: 'The Khmer celebrate the famous Ok Om Bok festival with boat racing.',
    exampleVi: 'Người Khmer tổ chức lễ hội Ok Om Bok nổi tiếng với hội đua ghe ngo.'
  },
  {
    id: 'u4_vw_24',
    word: 'loom',
    phonetic: '/luːm/',
    partOfSpeech: 'noun',
    meaning: 'khung cửi dệt vải',
    exampleEn: 'An elderly artisan was demonstrating how to operate a traditional weaving loom.',
    exampleVi: 'Một nghệ nhân cao tuổi đang trình diễn cách vận hành khung cửi dệt truyền thống.'
  },
  {
    id: 'u4_vw_25',
    word: 'local specialty',
    phonetic: '/ˈləʊ.kəl ˈspeʃ.əl.ti/',
    partOfSpeech: 'noun',
    meaning: 'đặc sản địa phương',
    exampleEn: 'Visitors always try local specialties like smoked buffalo meat in Sa Pa.',
    exampleVi: 'Du khách luôn nếm thử các món đặc sản địa phương như thịt trâu gác bếp ở Sa Pa.'
  },
  {
    id: 'u4_vw_26',
    word: 'wooden',
    phonetic: '/ˈwʊd.ən/',
    partOfSpeech: 'adjective',
    meaning: 'làm bằng gỗ',
    exampleEn: 'They build sturdy wooden bridges over swift mountain rivers.',
    exampleVi: 'Họ xây những chiếc cầu bằng gỗ chắc chắn bắc qua những dòng sông miền núi chảy xiết.'
  },
  {
    id: 'u4_vw_27',
    word: 'unique culture',
    phonetic: '/juːˈniːk ˈkʌl.tʃər/',
    partOfSpeech: 'phrase',
    meaning: 'nền văn hóa độc đáo, riêng biệt',
    exampleEn: 'Ethnic groups take great pride in their unique culture and language.',
    exampleVi: 'Các dân tộc rất tự hào về nền văn hóa và ngôn ngữ độc đáo của mình.'
  }
];

export const UNIT_4_VOCAB_POOL: Question[] = [
  {
    id: 'u4_v_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Kiểu nhà truyền thống dựng trên các cột gỗ cao của đồng bào miền núi được gọi là:',
    options: ['Stilt house', 'Skyscraper', 'Apartment', 'Tent'],
    correctAnswer: 'Stilt house',
    explanation: 'Stilt house là nhà sàn truyền thống.'
  },
  {
    id: 'u4_v_02',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Kỳ quan canh tác lúa trên các sườn đồi núi vùng Tây Bắc được gọi là:',
    options: ['Terraced field', 'Sand dune', 'Swimming pool', 'Shopping mall'],
    correctAnswer: 'Terraced field',
    explanation: 'Terraced field là ruộng bậc thang.'
  },
  {
    id: 'u4_v_03',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Nhà rông - trung tâm sinh hoạt văn hóa của buôn làng Tây Nguyên trong tiếng Anh là:',
    options: ['Communal house', 'Supermarket', 'Post office', 'Railway station'],
    correctAnswer: 'Communal house',
    explanation: 'Communal house là nhà rông / nhà sinh hoạt cộng đồng làng.'
  },
  {
    id: 'u4_v_04',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ nào chỉ "bộ trang phục truyền thống của các dân tộc"?',
    options: ['Costume', 'Luggage', 'Furniture', 'Machine'],
    correctAnswer: 'Costume',
    explanation: 'Costume là trang phục truyền thống.'
  },
  {
    id: 'u4_v_05',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chợ họp theo phiên ngoài trời ở vùng cao, nơi trao đổi nông sản và giao lưu văn hóa gọi là:',
    options: ['Open-air market', 'Department store', 'Online shop', 'Gym'],
    correctAnswer: 'Open-air market',
    explanation: 'Open-air market là chợ phiên ngoài trời.'
  },
  {
    id: 'u4_v_06',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cụm từ "ethnic minority" trong tiếng Việt có nghĩa là:',
    options: ['Dân tộc thiểu số', 'Dân số thành thị', 'Người nước ngoài', 'Đồng bằng duyên hải'],
    correctAnswer: 'Dân tộc thiểu số',
    explanation: 'Ethnic minority: dân tộc thiểu số.'
  },
  {
    id: 'u4_v_07',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Động từ chỉ hành động "dệt vải thổ cẩm / đan lát" là:',
    options: ['Weave', 'Boil', 'Bake', 'Freeze'],
    correctAnswer: 'Weave',
    explanation: 'Weave: dệt (vải), đan lát.'
  },
  {
    id: 'u4_v_08',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cụm từ "musical instrument" mang ý nghĩa là gì?',
    options: ['Nhạc cụ âm nhạc', 'Dụng cụ sửa xe', 'Đồ gia dụng', 'Thiết bị y tế'],
    correctAnswer: 'Nhạc cụ âm nhạc',
    explanation: 'Musical instrument là nhạc cụ (cồng chiêng, khèn, đàn tính, v.v.).'
  },
  {
    id: 'u4_v_09',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Loại nhạc khí bằng đồng truyền thống của đồng bào Tây Nguyên là:',
    options: ['Gong', 'Piano', 'Electric guitar', 'Drum kit'],
    correctAnswer: 'Gong',
    explanation: 'Gong là cồng chiêng.'
  },
  {
    id: 'u4_v_10',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Động từ "overlook" mang nghĩa là:',
    options: ['Nhìn ra từ trên cao / hướng ra', 'Ẩn nấp sau bụi cây', 'Đào sâu xuống đất', 'Sơn lại nhà cửa'],
    correctAnswer: 'Nhìn ra từ trên cao / hướng ra',
    explanation: 'Overlook nghĩa là nhìn bao quát từ trên cao xuống một vùng phong cảnh.'
  },
  {
    id: 'u4_v_11',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Thiết bị dẫn nước từ suối lên các thửa ruộng bậc thang bằng sức nước gọi là:',
    options: ['Waterwheel', 'Combine harvester', 'Subway', 'Helicopter'],
    correctAnswer: 'Waterwheel',
    explanation: 'Waterwheel là cọn nước (guồng nước).'
  },
  {
    id: 'u4_v_12',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Món ăn đặc sản làm từ gạo nếp với 5 màu sắc tự nhiên của vùng Tây Bắc là:',
    options: ['Five-colour sticky rice', 'Spaghetti', 'Fried chicken', 'French fries'],
    correctAnswer: 'Five-colour sticky rice',
    explanation: 'Five-colour sticky rice: món xôi ngũ sắc.'
  },
  {
    id: 'u4_v_13',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Các điệu múa truyền thống như múa sạp, múa xòe được gọi chung là:',
    options: ['Folk dance', 'Hip-hop dance', 'Ballet', 'Breakdance'],
    correctAnswer: 'Folk dance',
    explanation: 'Folk dance là điệu múa dân gian dân tộc.'
  },
  {
    id: 'u4_v_14',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Động từ "preserve" trong "preserve cultural traditions" có nghĩa là gì?',
    options: ['Bảo tồn, gìn giữ', 'Phá hủy, xóa bỏ', 'Quên lãng', 'Thay thế bằng cái mới'],
    correctAnswer: 'Bảo tồn, gìn giữ',
    explanation: 'Preserve có nghĩa là bảo tồn, giữ gìn bản sắc và di sản.'
  },
  {
    id: 'u4_v_15',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Những chiếc cột gỗ chống đỡ cho ngôi nhà sàn cao ráo, vững chãi gọi là:',
    options: ['Posts', 'Windows', 'Roofs', 'Curtains'],
    correctAnswer: 'Posts',
    explanation: 'Posts là các cột trụ chống đỡ nhà sàn.'
  },
  {
    id: 'u4_v_16',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chiếc cầu thang gỗ dẫn lên sàn nhà ở của đồng bào dân tộc là:',
    options: ['Staircase', 'Elevator', 'Escalator', 'Tunnel'],
    correctAnswer: 'Staircase',
    explanation: 'Staircase là cầu thang bộ (lên nhà sàn).'
  },
  {
    id: 'u4_v_17',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Nghề thêu may và họa tiết thêu thủ công tinh xảo trên vải trong tiếng Anh là:',
    options: ['Embroidery', 'Cooking', 'Fishing', 'Hunting'],
    correctAnswer: 'Embroidery',
    explanation: 'Embroidery là nghề thêu / hoa văn thêu tay.'
  },
  {
    id: 'u4_v_18',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Khu vực địa lý miền núi cao nơi nhiều đồng bào dân tộc thiểu số sinh sống gọi là:',
    options: ['Mountainous region', 'Desert', 'Ocean beach', 'City center'],
    correctAnswer: 'Mountainous region',
    explanation: 'Mountainous region là khu vực miền núi.'
  },
  {
    id: 'u4_v_19',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Vùng đất cao nguyên (như Tây Nguyên) trong tiếng Anh là:',
    options: ['Highland', 'Lowland', 'Island', 'Sea level'],
    correctAnswer: 'Highland',
    explanation: 'Highland nghĩa là vùng cao nguyên, miền cao nguyên.'
  },
  {
    id: 'u4_v_20',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cụm từ "customs and traditions" có nghĩa là:',
    options: ['Phong tục tập quán và truyền thống', 'Đường sá giao thông', 'Thời tiết và khí hậu', 'Thiết bị công nghệ'],
    correctAnswer: 'Phong tục tập quán và truyền thống',
    explanation: 'Customs and traditions: phong tục tập quán và truyền thống lâu đời.'
  },
  {
    id: 'u4_v_21',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Nhạc cụ dân gian thổi bằng hơi làm từ thân cây tre trúc là:',
    options: ['Bamboo flute', 'Electric keyboard', 'Trumpet', 'Saxophone'],
    correctAnswer: 'Bamboo flute',
    explanation: 'Bamboo flute là cây sáo trúc.'
  },
  {
    id: 'u4_v_22',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ "majority" (trái nghĩa với "minority") mang ý nghĩa là:',
    options: ['Đa số, chiếm số đông', 'Số lượng rất ít', 'Không ai cả', 'Một vài cá nhân'],
    correctAnswer: 'Đa số, chiếm số đông',
    explanation: 'Majority là đa số (ví dụ người Kinh chiếm đa số dân số Việt Nam).'
  },
  {
    id: 'u4_v_23',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "Ethnic groups in Viet Nam ______ their harvest festivals with singing, dancing, and feast."',
    options: ['celebrate', 'destroy', 'cancel', 'avoid'],
    correctAnswer: 'celebrate',
    explanation: 'Celebrate: tổ chức ăn mừng, làm lễ kỷ niệm.'
  },
  {
    id: 'u4_v_24',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Dụng cụ khung cửi dùng để luồn sợi dệt nên vải thổ cẩm trong tiếng Anh là:',
    options: ['Loom', 'Fork', 'Spoon', 'Hammer'],
    correctAnswer: 'Loom',
    explanation: 'Loom là khung cửi dệt vải.'
  },
  {
    id: 'u4_v_25',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Thịt trâu gác bếp, xôi ngũ sắc, cốm làng Vòng được gọi chung là:',
    options: ['Local specialty', 'Junk food', 'Fast food', 'Canned drink'],
    correctAnswer: 'Local specialty',
    explanation: 'Local specialty là đặc sản địa phương.'
  },
  {
    id: 'u4_v_26',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tính từ "wooden" có nghĩa là:',
    options: ['Làm bằng gỗ', 'Làm bằng kim loại', 'Làm bằng nhựa', 'Làm bằng thủy tinh'],
    correctAnswer: 'Làm bằng gỗ',
    explanation: 'Wooden: được làm bằng chất liệu gỗ.'
  },
  {
    id: 'u4_v_27',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cụm từ "unique culture" có nghĩa là gì?',
    options: ['Nét văn hóa độc đáo, đặc sắc', 'Khí hậu ô nhiễm', 'Cuộc sống hiện đại', 'Trò chơi điện tử'],
    correctAnswer: 'Nét văn hóa độc đáo, đặc sắc',
    explanation: 'Unique culture: nền văn hóa độc đáo, riêng biệt.'
  },
  {
    id: 'u4_v_28',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "The Gong festival in the Central Highlands is an intangible cultural ______ of humanity."',
    options: ['heritage', 'factory', 'weapon', 'vehicle'],
    correctAnswer: 'heritage',
    explanation: 'Cultural heritage: di sản văn hóa.'
  },
  {
    id: 'u4_v_29',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn từ trái nghĩa với "majority" (đa số):',
    options: ['minority', 'crowd', 'all', 'everyone'],
    correctAnswer: 'minority',
    explanation: 'Minority (thiểu số) trái nghĩa với Majority (đa số).'
  },
  {
    id: 'u4_v_30',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "Women in the mountainous village are taught how to ______ brocade patterns on looms."',
    options: ['weave', 'drive', 'swim', 'type'],
    correctAnswer: 'weave',
    explanation: 'Weave brocade patterns: dệt các hoa văn thổ cẩm.'
  }
];

// ================= UNIT 6 EXTENSIVE VOCABULARY WORDS & QUESTION POOL =================
// Topic: Lifestyles (Lối sống hiện đại vs truyền thống, thói quen lành mạnh, công nghệ)
// Curriculum: Tiếng Anh 8 - Global Success (Kết nối tri thức với cuộc sống) - Unit 6

export const UNIT_6_VOCAB_WORDS_POOL: VocabWord[] = [
  {
    id: 'u6_vw_01',
    word: 'nomadic life',
    phonetic: '/nəʊˈmæd.ɪk laɪf/',
    partOfSpeech: 'noun',
    meaning: 'lối sống du mục (di chuyển theo mùa)',
    exampleEn: 'Mongolian herders still maintain their traditional nomadic life across vast steppes.',
    exampleVi: 'Những người chăn gia súc Mông Cổ vẫn duy trì lối sống du mục truyền thống trên các thảo nguyên bao la.'
  },
  {
    id: 'u6_vw_02',
    word: 'healthy habit',
    phonetic: '/ˈhel.θi ˈhæb.ɪt/',
    partOfSpeech: 'noun',
    meaning: 'thói quen lành mạnh',
    exampleEn: 'Exercising daily and drinking enough water are healthy habits for every teenager.',
    exampleVi: 'Tập thể dục hàng ngày và uống đủ nước là những thói quen lành mạnh cho mọi bạn trẻ.'
  },
  {
    id: 'u6_vw_03',
    word: 'tech addict',
    phonetic: '/tek ˈæd.ɪkt/',
    partOfSpeech: 'noun',
    meaning: 'người nghiện công nghệ / thiết bị điện tử',
    exampleEn: 'Being a tech addict can cause sleep disorders and reduce face-to-face communication.',
    exampleVi: 'Nghiện công nghệ có thể gây rối loạn giấc ngủ và giảm giao tiếp trực tiếp mặt đối mặt.'
  },
  {
    id: 'u6_vw_04',
    word: 'online learning',
    phonetic: '/ˈɒnˌlaɪn ˈlɜː.nɪŋ/',
    partOfSpeech: 'noun',
    meaning: 'học tập trực tuyến',
    exampleEn: 'Online learning provides flexible schedules for students around the globe.',
    exampleVi: 'Học tập trực tuyến mang lại lịch học linh hoạt cho học sinh trên toàn cầu.'
  },
  {
    id: 'u6_vw_05',
    word: 'street food',
    phonetic: '/striːt fuːd/',
    partOfSpeech: 'noun',
    meaning: 'ẩm thực đường phố',
    exampleEn: 'Vietnamese street food like banh mi and pho is loved by tourists everywhere.',
    exampleVi: 'Ẩm thực đường phố Việt Nam như bánh mì và phở được du khách khắp nơi yêu thích.'
  },
  {
    id: 'u6_vw_06',
    word: 'tribal lifestyle',
    phonetic: '/ˈtraɪ.bəl ˈlaɪf.staɪl/',
    partOfSpeech: 'noun',
    meaning: 'lối sống bộ lạc / bộ tộc',
    exampleEn: 'Some indigenous people in the Amazon rainforest still lead a tribal lifestyle.',
    exampleVi: 'Một số người bản địa trong rừng nhiệt đới Amazon vẫn sống theo lối sống bộ lạc.'
  },
  {
    id: 'u6_vw_07',
    word: 'native art',
    phonetic: '/ˈneɪ.tɪv ɑːt/',
    partOfSpeech: 'noun',
    meaning: 'nghệ thuật bản địa truyền thống',
    exampleEn: 'The museum exhibits unique native art created by indigenous tribes.',
    exampleVi: 'Bảo tàng trưng bày các tác phẩm nghệ thuật bản địa độc đáo được tạo ra bởi các bộ tộc bản xứ.'
  },
  {
    id: 'u6_vw_08',
    word: 'dogsled',
    phonetic: '/ˈdɒɡ.sled/',
    partOfSpeech: 'noun',
    meaning: 'xe trượt tuyết do chó kéo',
    exampleEn: 'The Inuit people used to rely on dogsleds for transportation across snowy lands.',
    exampleVi: 'Người Inuit từng dựa vào xe trượt tuyết do chó kéo để đi lại qua những vùng đất băng tuyết.'
  },
  {
    id: 'u6_vw_09',
    word: 'igloo',
    phonetic: '/ˈɪɡ.luː/',
    partOfSpeech: 'noun',
    meaning: 'nhà vòm bằng băng tuyết (của người Inuit)',
    exampleEn: 'An igloo is a temporary dome-shaped shelter built from blocks of hard snow.',
    exampleVi: 'Lều tuyết igloo là nơi trú ẩn tạm thời hình vòm được dựng từ các khối tuyết nén cứng.'
  },
  {
    id: 'u6_vw_10',
    word: 'offline',
    phonetic: '/ˌɒfˈlaɪn/',
    partOfSpeech: 'adjective / adverb',
    meaning: 'ngoại tuyến / không kết nối mạng Internet',
    exampleEn: 'Spending time offline on weekends helps people recharge their energy.',
    exampleVi: 'Dành thời gian ngoại tuyến vào cuối tuần giúp mọi người nạp lại năng lượng.'
  },
  {
    id: 'u6_vw_11',
    word: 'serve',
    phonetic: '/sɜːv/',
    partOfSpeech: 'verb',
    meaning: 'phục vụ (món ăn, đồ uống, khách hàng)',
    exampleEn: 'The local restaurant serves authentic Vietnamese dishes at reasonable prices.',
    exampleVi: 'Nhà hàng địa phương phục vụ các món ăn Việt Nam chuẩn vị với giá cả hợp lý.'
  },
  {
    id: 'u6_vw_12',
    word: 'lifestyle',
    phonetic: '/ˈlaɪf.staɪl/',
    partOfSpeech: 'noun',
    meaning: 'phong cách sống, lối sống',
    exampleEn: 'Adopting an active lifestyle brings numerous physical and mental benefits.',
    exampleVi: 'Xây dựng một lối sống năng động mang lại nhiều lợi ích cho cả thể chất lẫn tinh thần.'
  },
  {
    id: 'u6_vw_13',
    word: 'greeting',
    phonetic: '/ˈɡriː.tɪŋ/',
    partOfSpeech: 'noun',
    meaning: 'lời chào hỏi, cách chào hỏi',
    exampleEn: 'Bowing deeply is a traditional Japanese greeting showing mutual respect.',
    exampleVi: 'Cúi đầu sâu là cách chào hỏi truyền thống của người Nhật thể hiện sự tôn trọng lẫn nhau.'
  },
  {
    id: 'u6_vw_14',
    word: 'habit',
    phonetic: '/ˈhæb.ɪt/',
    partOfSpeech: 'noun',
    meaning: 'thói quen sinh hoạt thường ngày',
    exampleEn: 'Reading books for thirty minutes before bedtime is an admirable habit.',
    exampleVi: 'Đọc sách ba mươi phút trước khi đi ngủ là một thói quen rất đáng khen ngợi.'
  },
  {
    id: 'u6_vw_15',
    word: 'practice',
    phonetic: '/ˈpræk.tɪs/',
    partOfSpeech: 'noun / verb',
    meaning: 'tập quán, thông lệ / thực hành rèn luyện',
    exampleEn: 'Eating family dinners together is a common practice in many Asian cultures.',
    exampleVi: 'Ăn tối cùng cả gia đình là một tập quán phổ biến trong nhiều nền văn hóa Á Đông.'
  },
  {
    id: 'u6_vw_16',
    word: 'maintain',
    phonetic: '/meɪnˈteɪn/',
    partOfSpeech: 'verb',
    meaning: 'duy trì, gìn giữ (phong độ, lối sống, văn hóa)',
    exampleEn: 'It requires self-discipline to maintain a balanced diet and regular exercise routine.',
    exampleVi: 'Cần có tính kỷ luật để duy trì chế độ ăn cân bằng và thói quen tập luyện đều đặn.'
  },
  {
    id: 'u6_vw_17',
    word: 'staple food',
    phonetic: '/ˈsteɪ.pəl fuːd/',
    partOfSpeech: 'noun',
    meaning: 'lương thực chính (gạo, lúa mì, bắp ngô)',
    exampleEn: 'Rice is the primary staple food for over half of the world\'s population.',
    exampleVi: 'Lúa gạo là loại lương thực chính của hơn một nửa dân số thế giới.'
  },
  {
    id: 'u6_vw_18',
    word: 'home-cooked food',
    phonetic: '/həʊm kʊkt fuːd/',
    partOfSpeech: 'noun',
    meaning: 'món ăn nấu tại nhà / cơm gia đình',
    exampleEn: 'Home-cooked food is generally healthier and contains fewer preservatives than fast food.',
    exampleVi: 'Món ăn nấu tại nhà nhìn chung tốt cho sức khỏe hơn và ít chất bảo quản hơn đồ ăn nhanh.'
  },
  {
    id: 'u6_vw_19',
    word: 'balance',
    phonetic: '/ˈbæl.əns/',
    partOfSpeech: 'noun / verb',
    meaning: 'sự cân bằng / giữ cân bằng',
    exampleEn: 'Students need to strike a good balance between academic study and relaxation.',
    exampleVi: 'Học sinh cần tạo sự cân bằng hợp lý giữa việc học tập và thư giãn giải trí.'
  },
  {
    id: 'u6_vw_20',
    word: 'physical activity',
    phonetic: '/ˈfɪz.ɪ.kəl ækˈtɪv.ə.ti/',
    partOfSpeech: 'noun',
    meaning: 'hoạt động thể chất (chạy bộ, đạp xe, bơi lội)',
    exampleEn: 'Engaging in 30 minutes of physical activity daily strengthens the immune system.',
    exampleVi: 'Tham gia 30 phút hoạt động thể chất mỗi ngày giúp tăng cường hệ miễn dịch.'
  },
  {
    id: 'u6_vw_21',
    word: 'well-being',
    phonetic: '/ˌwelˈbiː.ɪŋ/',
    partOfSpeech: 'noun',
    meaning: 'sức khỏe và sự an lạc thể chất lẫn tinh thần',
    exampleEn: 'Spending time in nature significantly boosts psychological well-being.',
    exampleVi: 'Dành thời gian giữa thiên nhiên giúp cải thiện đáng kể sức khỏe tinh thần và an lạc.'
  },
  {
    id: 'u6_vw_22',
    word: 'craft',
    phonetic: '/krɑːft/',
    partOfSpeech: 'noun',
    meaning: 'nghề thủ công, đồ thủ công mỹ nghệ',
    exampleEn: 'Making bamboo lanterns is a traditional craft practiced in Hoi An ancient town.',
    exampleVi: 'Làm đèn lồng tre là nghề thủ công truyền thống được thực hành ở phố cổ Hội An.'
  },
  {
    id: 'u6_vw_23',
    word: 'catch up on',
    phonetic: '/kætʃ ʌp ɒn/',
    partOfSpeech: 'phrasal verb',
    meaning: 'bắt kịp, cập nhật (tin tức, bài vở còn thiếu)',
    exampleEn: 'After a busy week, I usually catch up on the latest news on Sunday morning.',
    exampleVi: 'Sau một tuần bận rộn, tôi thường cập nhật các tin tức mới nhất vào sáng Chủ nhật.'
  },
  {
    id: 'u6_vw_24',
    word: 'herder',
    phonetic: '/ˈhɜː.dər/',
    partOfSpeech: 'noun',
    meaning: 'người chăn dắt gia súc (du mục)',
    exampleEn: 'The herder guided hundreds of sheep across the vast green grasslands.',
    exampleVi: 'Người chăn gia súc dẫn hàng trăm con cừu qua những đồng cỏ xanh bao la.'
  },
  {
    id: 'u6_vw_25',
    word: 'pasture',
    phonetic: '/ˈpɑːs.tʃər/',
    partOfSpeech: 'noun',
    meaning: 'đồng cỏ chăn thả gia súc',
    exampleEn: 'Horses and cattle graze peacefully in the mountain pasture.',
    exampleVi: 'Ngựa và gia súc gặm cỏ yên bình trên đồng cỏ vùng núi.'
  },
  {
    id: 'u6_vw_26',
    word: 'yurt',
    phonetic: '/jɜːt/',
    partOfSpeech: 'noun',
    meaning: 'lều tròn du mục (dễ tháo lắp của người Mông Cổ)',
    exampleEn: 'A traditional yurt is warm in the freezing winter and easy to move around.',
    exampleVi: 'Một chiếc lều tròn yurt truyền thống rất ấm vào mùa đông lạnh giá và dễ dàng di chuyển.'
  },
  {
    id: 'u6_vw_27',
    word: 'outdoor activity',
    phonetic: '/ˈaʊtˌdɔːr ækˈtɪv.ə.ti/',
    partOfSpeech: 'noun',
    meaning: 'hoạt động ngoài trời',
    exampleEn: 'Camping, hiking, and playing football are fun outdoor activities for youth.',
    exampleVi: 'Cắm trại, đi bộ đường dài và đá bóng là những hoạt động ngoài trời vui vẻ cho giới trẻ.'
  }
];

export const UNIT_6_VOCAB_POOL: Question[] = [
  {
    id: 'u6_v_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Lối sống di chuyển thường xuyên cùng bầy gia súc theo mùa của người thảo nguyên được gọi là:',
    options: ['Nomadic life', 'City life', 'Online learning', 'Office work'],
    correctAnswer: 'Nomadic life',
    explanation: 'Nomadic life là lối sống du mục.'
  },
  {
    id: 'u6_v_02',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tập thể dục đều đặn và ăn nhiều rau củ quả là những ví dụ của:',
    options: ['Healthy habits', 'Street foods', 'Tech addictions', 'Online games'],
    correctAnswer: 'Healthy habits',
    explanation: 'Healthy habits là các thói quen sống lành mạnh.'
  },
  {
    id: 'u6_v_03',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Người dành quá nhiều thời gian dán mắt vào màn hình điện thoại hoặc máy tính gọi là:',
    options: ['Tech addict', 'Herder', 'Farmer', 'Doctor'],
    correctAnswer: 'Tech addict',
    explanation: 'Tech addict là người nghiện thiết bị công nghệ.'
  },
  {
    id: 'u6_v_04',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hình thức học tập thông qua Internet và các lớp học ảo trên máy tính là:',
    options: ['Online learning', 'Nomadic life', 'Dogsled', 'Igloo'],
    correctAnswer: 'Online learning',
    explanation: 'Online learning là học tập trực tuyến.'
  },
  {
    id: 'u6_v_05',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Các món ăn bình dân được bày bán dọc theo vỉa hè đường phố như bánh mì, phở cuốn là:',
    options: ['Street food', 'Fast food', 'Canned food', 'Frozen food'],
    correctAnswer: 'Street food',
    explanation: 'Street food là ẩm thực đường phố.'
  },
  {
    id: 'u6_v_06',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Lối sống của các bộ tộc bản địa sống gần gũi với thiên nhiên trong rừng sâu được gọi là:',
    options: ['Tribal lifestyle', 'Modern lifestyle', 'Urban lifestyle', 'Digital lifestyle'],
    correctAnswer: 'Tribal lifestyle',
    explanation: 'Tribal lifestyle: lối sống bộ lạc / bộ tộc.'
  },
  {
    id: 'u6_vw_07',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tranh khắc gỗ, mặt nạ thổ dân và tượng gốm truyền thống của người bản xứ là:',
    options: ['Native art', 'Pop music', 'Computer software', 'Traffic light'],
    correctAnswer: 'Native art',
    explanation: 'Native art: nghệ thuật bản địa truyền thống.'
  },
  {
    id: 'u6_v_08',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Phương tiện di chuyển trên băng tuyết do đàn chó kéo của người vùng Bắc Cực là:',
    options: ['Dogsled', 'Motorbike', 'Bicycle', 'Helicopter'],
    correctAnswer: 'Dogsled',
    explanation: 'Dogsled là xe trượt tuyết do chó kéo.'
  },
  {
    id: 'u6_v_09',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Ngôi nhà tuyết hình vòm đặc trưng của người Inuit ở vùng hàn đới là:',
    options: ['Igloo', 'Skyscraper', 'Stilt house', 'Apartment'],
    correctAnswer: 'Igloo',
    explanation: 'Igloo là nhà băng / lều tuyết hình vòm của người Inuit.'
  },
  {
    id: 'u6_v_10',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ "offline" chỉ trạng thái nào sau đây?',
    options: ['Ngoại tuyến / không kết nối mạng', 'Đang livestream trực tiếp', 'Đang gửi email', 'Đang gọi video'],
    correctAnswer: 'Ngoại tuyến / không kết nối mạng',
    explanation: 'Offline: ngoại tuyến, không kết nối mạng Internet.'
  },
  {
    id: 'u6_v_11',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Động từ "serve" trong nhà hàng mang ý nghĩa là gì?',
    options: ['Phục vụ món ăn / khách hàng', 'Dọn dẹp đường phố', 'Xây dựng nhà cửa', 'Lái xe tải'],
    correctAnswer: 'Phục vụ món ăn / khách hàng',
    explanation: 'Serve nghĩa là phục vụ đồ ăn, thức uống cho khách.'
  },
  {
    id: 'u6_v_12',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ "lifestyle" trong tiếng Việt có nghĩa là:',
    options: ['Lối sống, phong cách sống', 'Dụng cụ thể thao', 'Thời tiết các mùa', 'Kỳ nghỉ hè'],
    correctAnswer: 'Lối sống, phong cách sống',
    explanation: 'Lifestyle là lối sống, phong cách sống.'
  },
  {
    id: 'u6_v_13',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cái bắt tay, cúi đầu hay lời nói "Xin chào" khi gặp gỡ được gọi chung là:',
    options: ['Greeting', 'Homework', 'Argument', 'Punishment'],
    correctAnswer: 'Greeting',
    explanation: 'Greeting là lời chào hỏi / cách chào hỏi.'
  },
  {
    id: 'u6_v_14',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Một hành vi được lặp đi lặp lại thường xuyên trong cuộc sống hàng ngày gọi là:',
    options: ['Habit', 'Accident', 'Earthquake', 'Emergency'],
    correctAnswer: 'Habit',
    explanation: 'Habit là thói quen sinh hoạt.'
  },
  {
    id: 'u6_v_15',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Động từ "maintain" trong "maintain a healthy lifestyle" có nghĩa là:',
    options: ['Duy trì, gìn giữ', 'Từ bỏ hoàn toàn', 'Phá vỡ', 'Quên lãng'],
    correctAnswer: 'Duy trì, gìn giữ',
    explanation: 'Maintain: duy trì, gìn giữ liên tục.'
  },
  {
    id: 'u6_v_16',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Gạo, lúa mì, ngô bắp - những thực phẩm nuôi sống hàng ngày được gọi là:',
    options: ['Staple food', 'Dessert', 'Candy', 'Soda'],
    correctAnswer: 'Staple food',
    explanation: 'Staple food là lương thực chính.'
  },
  {
    id: 'u6_v_17',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Bữa cơm do chính người trong gia đình tự nấu ở nhà được gọi là:',
    options: ['Home-cooked food', 'Fast food', 'Junk food', 'Instant noodle'],
    correctAnswer: 'Home-cooked food',
    explanation: 'Home-cooked food là đồ ăn tự nấu tại nhà.'
  },
  {
    id: 'u6_v_18',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cụm từ "physical activity" có nghĩa là gì?',
    options: ['Hoạt động thể chất (vận động)', 'Đọc truyện tranh', 'Lướt Facebook', 'Ngồi xem tivi'],
    correctAnswer: 'Hoạt động thể chất (vận động)',
    explanation: 'Physical activity là hoạt động thể chất, vận động cơ thể.'
  },
  {
    id: 'u6_v_19',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ "well-being" mang ý nghĩa là:',
    options: ['Sức khỏe và sự an lạc thể chất lẫn tinh thần', 'Sự mệt mỏi suy nhược', 'Bệnh tật mãn tính', 'Áp lực học tập'],
    correctAnswer: 'Sức khỏe và sự an lạc thể chất lẫn tinh thần',
    explanation: 'Well-being: sức khỏe, hạnh phúc và an lạc toàn diện.'
  },
  {
    id: 'u6_v_20',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cụm từ "balance study and play" có nghĩa là:',
    options: ['Cân bằng giữa việc học và vui chơi', 'Chỉ chơi không học', 'Học suốt ngày đêm', 'Bỏ học đi du lịch'],
    correctAnswer: 'Cân bằng giữa việc học và vui chơi',
    explanation: 'Balance: sự cân bằng / giữ cân bằng.'
  },
  {
    id: 'u6_v_21',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Người làm nghề chăn thả đàn cừu, dê trên thảo nguyên rộng lớn là:',
    options: ['Herder', 'Pilot', 'Engineer', 'Astronaut'],
    correctAnswer: 'Herder',
    explanation: 'Herder là người chăn gia súc (du mục).'
  },
  {
    id: 'u6_v_22',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Đồng cỏ xanh nơi thả gia súc gặm cỏ trong tiếng Anh là:',
    options: ['Pasture', 'Highway', 'Supermarket', 'Cinema'],
    correctAnswer: 'Pasture',
    explanation: 'Pasture là đồng cỏ chăn thả gia súc.'
  },
  {
    id: 'u6_v_23',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Loại lều tròn truyền thống bằng vải dạ và khung gỗ của người du mục Mông Cổ gọi là:',
    options: ['Yurt', 'Castle', 'Skyscraper', 'Cave'],
    correctAnswer: 'Yurt',
    explanation: 'Yurt là lều tròn của người du mục.'
  },
  {
    id: 'u6_v_24',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Đi bộ đường dài (hiking), cắm trại (camping) thuộc nhóm hoạt động nào?',
    options: ['Outdoor activities', 'Indoor gaming', 'Sleeping habit', 'Cooking class'],
    correctAnswer: 'Outdoor activities',
    explanation: 'Outdoor activities: các hoạt động ngoài trời.'
  },
  {
    id: 'u6_v_25',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cụm động từ "catch up on" trong câu "I need to catch up on my sleep" có nghĩa là:',
    options: ['Bù đắp / bắt kịp (giấc ngủ, tin tức)', 'Từ bỏ hoàn toàn', 'Phá hoại', 'Từ chối'],
    correctAnswer: 'Bù đắp / bắt kịp (giấc ngủ, tin tức)',
    explanation: 'Catch up on: bắt kịp, bù đắp thời gian/tin tức thiếu sót.'
  },
  {
    id: 'u6_v_26',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "If you spend too much time in front of screens, you ______ a tech addict."',
    options: ['will become', 'became', 'had become', 'are becoming'],
    correctAnswer: 'will become',
    explanation: 'Câu điều kiện loại 1: If + S + V(hiện tại), S + will + V-inf.'
  },
  {
    id: 'u6_v_27',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Lối sống nào giúp con người có một cơ thể khỏe mạnh và tinh thần thoải mái?',
    options: ['A healthy and balanced lifestyle', 'Staying up late every night', 'Eating only junk food', 'Sitting on sofa all day'],
    correctAnswer: 'A healthy and balanced lifestyle',
    explanation: 'Lối sống lành mạnh và cân bằng mang lại sức khỏe và niềm vui.'
  },
  {
    id: 'u6_v_28',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn từ trái nghĩa với "online" (trực tuyến):',
    options: ['offline', 'connected', 'virtual', 'digital'],
    correctAnswer: 'offline',
    explanation: 'Offline (ngoại tuyến) trái nghĩa với online (trực tuyến).'
  },
  {
    id: 'u6_v_29',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "Mongolian herders live in traditional ______ that can be disassembled and moved quickly."',
    options: ['yurts', 'apartments', 'mansions', 'towers'],
    correctAnswer: 'yurts',
    explanation: 'Yurt: lều tròn du mục có thể dễ dàng tháo dỡ và di chuyển.'
  },
  {
    id: 'u6_v_30',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "To improve mental well-being, teenagers should ______ their screen time."',
    options: ['limit', 'increase', 'multiply', 'double'],
    correctAnswer: 'limit',
    explanation: 'Limit screen time: hạn chế thời gian dùng màn hình điện tử để nâng cao sức khỏe tinh thần.'
  }
];

// ================= UNIT 7 EXTENSIVE VOCABULARY WORDS & QUESTION POOL =================
// Topic: Environmental Protection (Bảo vệ môi trường, rác thải nhựa, hệ sinh thái, đa dạng sinh học)
// Curriculum: Tiếng Anh 8 - Global Success (Kết nối tri thức với cuộc sống) - Unit 7

export const UNIT_7_VOCAB_WORDS_POOL: VocabWord[] = [
  {
    id: 'u7_vw_01',
    word: 'single-use plastic',
    phonetic: '/ˌsɪŋ.ɡəl juːs ˈplæs.tɪk/',
    partOfSpeech: 'noun',
    meaning: 'đồ nhựa dùng một lần',
    exampleEn: 'We should avoid buying single-use plastic cups, straws, and bottles.',
    exampleVi: 'Chúng ta nên tránh mua ly, ống hút và chai nhựa dùng một lần.'
  },
  {
    id: 'u7_vw_02',
    word: 'endangered species',
    phonetic: '/ɪnˈdeɪn.dʒəd ˈspiː.ʃiːz/',
    partOfSpeech: 'noun',
    meaning: 'các loài có nguy cơ tuyệt chủng',
    exampleEn: 'Protecting tropical rainforests saves many endangered species from extinction.',
    exampleVi: 'Bảo vệ rừng mưa nhiệt đới cứu nhiều loài có nguy cơ tuyệt chủng khỏi họa diệt vong.'
  },
  {
    id: 'u7_vw_03',
    word: 'carbon footprint',
    phonetic: '/ˌkɑː.bən ˈfʊt.prɪnt/',
    partOfSpeech: 'noun',
    meaning: 'dấu chân carbon / lượng phát thải khí nhà kính',
    exampleEn: 'Riding a bicycle to school instead of a motorbike reduces your personal carbon footprint.',
    exampleVi: 'Đạp xe đi học thay vì xe máy giúp giảm lượng phát thải carbon cá nhân của bạn.'
  },
  {
    id: 'u7_vw_04',
    word: 'recycle',
    phonetic: '/ˌriːˈsaɪ.kəl/',
    partOfSpeech: 'verb',
    meaning: 'tái chế (rác thải, chai lọ, giấy cũ)',
    exampleEn: 'Our school organizes a green day every month to collect and recycle waste paper.',
    exampleVi: 'Trường học của chúng tôi tổ chức một ngày xanh hàng tháng để thu gom và tái chế giấy vụn.'
  },
  {
    id: 'u7_vw_05',
    word: 'ecosystem',
    phonetic: '/ˈiː.kəʊˌsɪs.təm/',
    partOfSpeech: 'noun',
    meaning: 'hệ sinh thái tự nhiên',
    exampleEn: 'Coral reefs support a highly diverse marine ecosystem.',
    exampleVi: 'Các rạn san hô nuôi dưỡng một hệ sinh thái biển vô cùng đa dạng.'
  },
  {
    id: 'u7_vw_06',
    word: 'natural habitat',
    phonetic: '/ˈnætʃ.ər.əl ˈhæb.ɪ.tæt/',
    partOfSpeech: 'noun',
    meaning: 'môi trường sống tự nhiên của sinh vật',
    exampleEn: 'Deforestation destroys the natural habitat of wild animals and birds.',
    exampleVi: 'Nạn phá rừng phá hủy môi trường sống tự nhiên của các loài động vật hoang dã và chim muông.'
  },
  {
    id: 'u7_vw_07',
    word: 'extinction',
    phonetic: '/ɪkˈstɪŋk.ʃən/',
    partOfSpeech: 'noun',
    meaning: 'sự tuyệt chủng của một giống loài',
    exampleEn: 'Strict anti-poaching laws help prevent rare rhinos from extinction.',
    exampleVi: 'Luật chống săn trộm nghiêm ngặt giúp bảo vệ loài tê giác quý hiếm khỏi nguy cơ tuyệt chủng.'
  },
  {
    id: 'u7_vw_08',
    word: 'decompose',
    phonetic: '/ˌdiː.kəmˈpəʊz/',
    partOfSpeech: 'verb',
    meaning: 'phân hủy tự nhiên',
    exampleEn: 'Plastic bags take hundreds of years to decompose in landfills.',
    exampleVi: 'Túi nilon mất hàng trăm năm để phân hủy trong các bãi chôn lấp rác.'
  },
  {
    id: 'u7_vw_09',
    word: 'biodiversity',
    phonetic: '/ˌbaɪ.əʊ.daɪˈvɜː.sə.ti/',
    partOfSpeech: 'noun',
    meaning: 'sự đa dạng sinh học',
    exampleEn: 'Cuc Phuong National Park is renowned for its rich biodiversity.',
    exampleVi: 'Vườn quốc gia Cúc Phương nổi tiếng với sự đa dạng sinh học phong phú.'
  },
  {
    id: 'u7_vw_10',
    word: 'air pollution',
    phonetic: '/eər pəˈluː.ʃən/',
    partOfSpeech: 'noun',
    meaning: 'ô nhiễm không khí',
    exampleEn: 'Vehicle exhaust and factory emissions are the main causes of air pollution.',
    exampleVi: 'Khí thải phương tiện và nhà máy là những nguyên nhân chính gây ô nhiễm không khí.'
  },
  {
    id: 'u7_vw_11',
    word: 'deforestation',
    phonetic: '/diːˌfɒr.ɪˈsteɪ.ʃən/',
    partOfSpeech: 'noun',
    meaning: 'nạn tàn phá rừng / chặt phá rừng',
    exampleEn: 'Illegal deforestation leads to severe landslides and soil erosion in mountainous areas.',
    exampleVi: 'Chặt phá rừng trái phép dẫn đến sạt lở đất nghiêm trọng và xói mòn đất ở vùng núi.'
  },
  {
    id: 'u7_vw_12',
    word: 'marine life',
    phonetic: '/məˈriːn laɪf/',
    partOfSpeech: 'noun',
    meaning: 'đời sống sinh vật biển',
    exampleEn: 'Plastic pollution in oceans poses a grave danger to marine life like turtles and dolphins.',
    exampleVi: 'Ô nhiễm rác nhựa ở đại dương gây nguy hiểm nghiêm trọng cho sinh vật biển như rùa và cá heo.'
  },
  {
    id: 'u7_vw_13',
    word: 'conserve',
    phonetic: '/kənˈsɜːv/',
    partOfSpeech: 'verb',
    meaning: 'bảo tồn, tiết kiệm (nước, năng lượng, rừng)',
    exampleEn: 'Turning off taps while brushing teeth helps conserve precious fresh water.',
    exampleVi: 'Tắt vòi nước khi đang đánh răng giúp tiết kiệm nguồn nước ngọt quý giá.'
  },
  {
    id: 'u7_vw_14',
    word: 'natural resource',
    phonetic: '/ˈnætʃ.ər.əl rɪˈzɔːs/',
    partOfSpeech: 'noun',
    meaning: 'tài nguyên thiên nhiên',
    exampleEn: 'We must not waste clean water, coal, and other non-renewable natural resources.',
    exampleVi: 'Chúng ta không được lãng phí nước sạch, than đá và các tài nguyên thiên nhiên không tái tạo khác.'
  },
  {
    id: 'u7_vw_15',
    word: 'global warming',
    phonetic: '/ˌɡləʊ.bəl ˈwɔː.mɪŋ/',
    partOfSpeech: 'noun',
    meaning: 'sự nóng lên toàn cầu',
    exampleEn: 'Global warming causes polar ice caps to melt and sea levels to rise rapidly.',
    exampleVi: 'Hiện tượng nóng lên toàn cầu làm tan băng ở hai cực và khiến mực nước biển dâng nhanh chóng.'
  },
  {
    id: 'u7_vw_16',
    word: 'landfill',
    phonetic: '/ˈlænd.fɪl/',
    partOfSpeech: 'noun',
    meaning: 'bãi chôn lấp rác thải',
    exampleEn: 'City landfills are overflowing with tons of unrecyclable plastic garbage.',
    exampleVi: 'Các bãi chôn lấp rác của thành phố đang quá tải vì hàng tấn rác nhựa không thể tái chế.'
  },
  {
    id: 'u7_vw_17',
    word: 'toxic chemical',
    phonetic: '/ˈtɒk.sɪk ˈkem.ɪ.kəl/',
    partOfSpeech: 'noun',
    meaning: 'hóa chất độc hại',
    exampleEn: 'Factories are banned from discharging toxic chemicals directly into rivers.',
    exampleVi: 'Các nhà máy bị nghiêm cấm xả hóa chất độc hại trực tiếp ra sông ngòi.'
  },
  {
    id: 'u7_vw_18',
    word: 'greenhouse effect',
    phonetic: '/ˈɡriːn.haʊs ɪˌfekt/',
    partOfSpeech: 'noun',
    meaning: 'hiệu ứng nhà kính',
    exampleEn: 'The enhanced greenhouse effect traps excess heat in the Earth\'s atmosphere.',
    exampleVi: 'Hiệu ứng nhà kính gia tăng giữ lại nhiệt lượng dư thừa trong bầu khí quyển Trái Đất.'
  },
  {
    id: 'u7_vw_19',
    word: 'renewable energy',
    phonetic: '/rɪˈnjuː.ə.bəl ˈen.ə.dʒi/',
    partOfSpeech: 'noun',
    meaning: 'năng lượng tái tạo (mặt trời, gió, nước)',
    exampleEn: 'Investing in renewable energy such as solar and wind power helps fight climate change.',
    exampleVi: 'Đầu tư vào năng lượng tái tạo như điện mặt trời và điện gió giúp chống biến đổi khí hậu.'
  },
  {
    id: 'u7_vw_20',
    word: 'eco-friendly',
    phonetic: '/ˈiː.kəʊˌfrend.li/',
    partOfSpeech: 'adjective',
    meaning: 'thân thiện với môi trường',
    exampleEn: 'Using eco-friendly bamboo toothbrushes helps reduce plastic waste in our homes.',
    exampleVi: 'Dùng bàn chải tre thân thiện với môi trường giúp giảm rác thải nhựa trong nhà.'
  },
  {
    id: 'u7_vw_21',
    word: 'clean-up campaign',
    phonetic: '/kliːn ʌp kæmˈpeɪn/',
    partOfSpeech: 'noun',
    meaning: 'chiến dịch dọn sạch rác môi trường',
    exampleEn: 'Youth volunteers joined a weekend clean-up campaign to clear garbage from the local beach.',
    exampleVi: 'Các tình nguyện viên trẻ đã tham gia chiến dịch dọn rác cuối tuần để làm sạch bãi biển địa phương.'
  },
  {
    id: 'u7_vw_22',
    word: 'flora and fauna',
    phonetic: '/ˈflɔː.rə ænd ˈfɔː.nə/',
    partOfSpeech: 'phrase',
    meaning: 'hệ thực vật và hệ động vật',
    exampleEn: 'The island reserve boasts thousands of unique species of flora and fauna.',
    exampleVi: 'Khu bảo tồn trên đảo tự hào sở hữu hàng ngàn loài động thực vật độc đáo.'
  },
  {
    id: 'u7_vw_23',
    word: 'reusable',
    phonetic: '/riːˈjuː.zə.bəl/',
    partOfSpeech: 'adjective',
    meaning: 'có thể tái sử dụng nhiều lần',
    exampleEn: 'Carrying a reusable stainless steel water bottle is a great eco habit.',
    exampleVi: 'Mang theo bình nước inox có thể tái sử dụng là một thói quen sống xanh tuyệt vời.'
  },
  {
    id: 'u7_vw_24',
    word: 'pollutant',
    phonetic: '/pəˈluː.tənt/',
    partOfSpeech: 'noun',
    meaning: 'chất gây ô nhiễm',
    exampleEn: 'Harmful pollutants in smoke can cause severe respiratory illnesses.',
    exampleVi: 'Các chất gây ô nhiễm độc hại trong khói có thể gây ra bệnh hô hấp nghiêm trọng.'
  },
  {
    id: 'u7_vw_25',
    word: 'organic waste',
    phonetic: '/ɔːˈɡæn.ɪk weɪst/',
    partOfSpeech: 'noun',
    meaning: 'rác thải hữu cơ (thực phẩm thừa, lá cây)',
    exampleEn: 'Organic waste can be turned into rich compost fertilizer for home gardens.',
    exampleVi: 'Rác thải hữu cơ có thể được ủ thành phân bón hữu cơ màu mỡ cho vườn nhà.'
  },
  {
    id: 'u7_vw_26',
    word: 'environmental awareness',
    phonetic: '/ɪnˌvaɪ.rənˈmen.təl əˈweə.nəs/',
    partOfSpeech: 'noun',
    meaning: 'nhận thức về bảo vệ môi trường',
    exampleEn: 'Schools play a crucial role in raising environmental awareness for students.',
    exampleVi: 'Trường học đóng vai trò quan trọng trong việc nâng cao nhận thức bảo vệ môi trường cho học sinh.'
  },
  {
    id: 'u7_vw_27',
    word: 'protect',
    phonetic: '/prəˈtekt/',
    partOfSpeech: 'verb',
    meaning: 'bảo vệ, bảo hộ',
    exampleEn: 'It is our collective responsibility to protect the Earth for the future.',
    exampleVi: 'Đó là trách nhiệm chung của chúng ta để bảo vệ Trái Đất cho tương lai.'
  },
  {
    id: 'u7_vw_28',
    word: 'dump',
    phonetic: '/dʌmp/',
    partOfSpeech: 'verb',
    meaning: 'vứt bỏ rác bừa bãi / đổ trộm rác',
    exampleEn: 'People are heavily fined if they illegally dump garbage into canals.',
    exampleVi: 'Mọi người sẽ bị phạt nặng nếu vứt xả rác bừa bãi xuống kênh rạch.'
  }
];

export const UNIT_7_VOCAB_POOL: Question[] = [
  {
    id: 'u7_v_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cụm từ "single-use plastic" có nghĩa là gì?',
    options: ['Đồ nhựa dùng một lần', 'Túi vải dùng nhiều lần', 'Năng lượng mặt trời', 'Gỗ tự nhiên'],
    correctAnswer: 'Đồ nhựa dùng một lần',
    explanation: 'Single-use plastic là các sản phẩm nhựa chỉ dùng một lần rồi vứt bỏ (ống hút, túi nilon, ly nhựa).'
  },
  {
    id: 'u7_v_02',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Những loài động thực vật đứng trước nguy cơ bị biến mất vĩnh viễn khỏi Trái Đất được gọi là:',
    options: ['Endangered species', 'Common pets', 'Farm animals', 'Insects'],
    correctAnswer: 'Endangered species',
    explanation: 'Endangered species là các loài có nguy cơ tuyệt chủng (như sao la, hổ, voọc).'
  },
  {
    id: 'u7_v_03',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tổng lượng khí thải nhà kính do hoạt động của một cá nhân hay tổ chức tạo ra gọi là:',
    options: ['Carbon footprint', 'Waterwheel', 'Stilt house', 'Folk dance'],
    correctAnswer: 'Carbon footprint',
    explanation: 'Carbon footprint là dấu chân carbon / lượng phát thải khí nhà kính.'
  },
  {
    id: 'u7_v_04',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hành động thu gom chai nhựa, giấy cũ và lon nhôm để tái chế thành đồ dùng mới là:',
    options: ['Recycle', 'Pollute', 'Dump', 'Destroy'],
    correctAnswer: 'Recycle',
    explanation: 'Recycle là tái chế rác thải.'
  },
  {
    id: 'u7_v_05',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Quần xã sinh vật cùng với môi trường sống tương tác tạo thành một:',
    options: ['Ecosystem', 'Apartment', 'Loom', 'Yurt'],
    correctAnswer: 'Ecosystem',
    explanation: 'Ecosystem là hệ sinh thái tự nhiên.'
  },
  {
    id: 'u7_v_06',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Nơi sinh sống tự nhiên của các loài động thực vật hoang dã trong tiếng Anh là:',
    options: ['Natural habitat', 'Shopping mall', 'Classroom', 'Cinema'],
    correctAnswer: 'Natural habitat',
    explanation: 'Natural habitat là môi trường sống tự nhiên.'
  },
  {
    id: 'u7_v_07',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ "extinction" trong cụm "prevent species from extinction" có nghĩa là gì?',
    options: ['Sự tuyệt chủng', 'Sự sinh sôi nảy nở', 'Sự ô nhiễm', 'Sự khám phá'],
    correctAnswer: 'Sự tuyệt chủng',
    explanation: 'Extinction: sự tuyệt chủng hoàn toàn của một loài sinh vật.'
  },
  {
    id: 'u7_v_08',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Động từ chỉ quá trình rác thải hữu cơ hoặc lá cây bị "phân hủy tự nhiên" là:',
    options: ['Decompose', 'Multiply', 'Freeze', 'Manufacture'],
    correctAnswer: 'Decompose',
    explanation: 'Decompose: phân hủy, rữa nát tự nhiên.'
  },
  {
    id: 'u7_v_09',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Sự phong phú về các giống loài sinh vật và hệ sinh thái trên Trái Đất gọi là:',
    options: ['Biodiversity', 'Electricity', 'Traffic', 'Machinery'],
    correctAnswer: 'Biodiversity',
    explanation: 'Biodiversity: sự đa dạng sinh học.'
  },
  {
    id: 'u7_v_10',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Khói bụi từ xe cộ và nhà máy thải ra bầu khí quyển gây nên tình trạng:',
    options: ['Air pollution', 'Noise reduction', 'Fresh air', 'Clean soil'],
    correctAnswer: 'Air pollution',
    explanation: 'Air pollution: ô nhiễm không khí.'
  },
  {
    id: 'u7_v_11',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hành vi đốn hạ và chặt phá rừng trên diện rộng gọi là:',
    options: ['Deforestation', 'Afforestation', 'Gardening', 'Harvesting'],
    correctAnswer: 'Deforestation',
    explanation: 'Deforestation: nạn phá rừng, tàn phá rừng.'
  },
  {
    id: 'u7_v_12',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Rùa biển, cá voi, san hô thuộc nhóm sinh vật nào sau đây?',
    options: ['Marine life', 'Desert life', 'Poultry', 'Cattle'],
    correctAnswer: 'Marine life',
    explanation: 'Marine life: sinh vật biển / đời sống đại dương.'
  },
  {
    id: 'u7_v_13',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Động từ "conserve" trong "conserve electricity and water" mang ý nghĩa là:',
    options: ['Bảo tồn / tiết kiệm', 'Lãng phí', 'Xả tràn lan', 'Bỏ quên'],
    correctAnswer: 'Bảo tồn / tiết kiệm',
    explanation: 'Conserve nghĩa là bảo tồn, sử dụng tiết kiệm.'
  },
  {
    id: 'u7_v_14',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Rừng, khoáng sản, nước ngọt, đất đai được gọi chung là:',
    options: ['Natural resources', 'Social media', 'Craft kits', 'Nomadic tents'],
    correctAnswer: 'Natural resources',
    explanation: 'Natural resources: tài nguyên thiên nhiên.'
  },
  {
    id: 'u7_v_15',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hiện tượng nhiệt độ trung bình của Trái Đất ngày càng tăng lên được gọi là:',
    options: ['Global warming', 'Snowstorm', 'Freezing rain', 'Ice age'],
    correctAnswer: 'Global warming',
    explanation: 'Global warming: hiện tượng nóng lên toàn cầu.'
  },
  {
    id: 'u7_v_16',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Nơi tập kết và chôn rác thải của cả thành phố trong tiếng Anh là:',
    options: ['Landfill', 'Playground', 'Airport', 'Stadium'],
    correctAnswer: 'Landfill',
    explanation: 'Landfill: bãi chôn lấp rác thải.'
  },
  {
    id: 'u7_v_17',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cụm từ "toxic chemicals" mang ý nghĩa là gì?',
    options: ['Các hóa chất độc hại', 'Nước khoáng sạch', 'Thực phẩm dinh dưỡng', 'Gia vị nấu ăn'],
    correctAnswer: 'Các hóa chất độc hại',
    explanation: 'Toxic chemicals: các hóa chất độc hại nguy hiểm.'
  },
  {
    id: 'u7_v_18',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Nguồn năng lượng sạch từ mặt trời, gió và sóng biển được gọi là:',
    options: ['Renewable energy', 'Fossil fuel', 'Coal', 'Plastic waste'],
    correctAnswer: 'Renewable energy',
    explanation: 'Renewable energy: năng lượng tái tạo.'
  },
  {
    id: 'u7_v_19',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tính từ nào miêu tả sản phẩm "thân thiện và không gây hại cho môi trường"?',
    options: ['Eco-friendly', 'Poisonous', 'Harmful', 'Polluted'],
    correctAnswer: 'Eco-friendly',
    explanation: 'Eco-friendly: thân thiện với môi trường.'
  },
  {
    id: 'u7_v_20',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chiến dịch tập hợp mọi người cùng thu gom rác ở bãi biển hay công viên gọi là:',
    options: ['Clean-up campaign', 'Dance party', 'Shopping festival', 'Board game'],
    correctAnswer: 'Clean-up campaign',
    explanation: 'Clean-up campaign: chiến dịch dọn dẹp vệ sinh môi trường.'
  },
  {
    id: 'u7_v_21',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cụm từ "flora and fauna" chỉ điều gì?',
    options: ['Hệ thực vật và hệ động vật', 'Đất đá và khoáng chất', 'Sông ngòi và núi non', 'Máy móc và thiết bị'],
    correctAnswer: 'Hệ thực vật và hệ động vật',
    explanation: 'Flora and fauna: hệ thực vật (flora) và động vật (fauna).'
  },
  {
    id: 'u7_v_22',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Túi vải, bình giữ nhiệt inox có đặc điểm là dùng được nhiều lần, tiếng Anh gọi là:',
    options: ['Reusable', 'Disposable', 'Fragile', 'Temporary'],
    correctAnswer: 'Reusable',
    explanation: 'Reusable: có thể tái sử dụng nhiều lần.'
  },
  {
    id: 'u7_v_23',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ "pollutant" có nghĩa là:',
    options: ['Chất gây ô nhiễm', 'Không khí trong lành', 'Cây xanh bóng mát', 'Nước sạch'],
    correctAnswer: 'Chất gây ô nhiễm',
    explanation: 'Pollutant: chất gây ô nhiễm môi trường.'
  },
  {
    id: 'u7_v_24',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Rác thải từ thức ăn thừa, vỏ củ quả có thể ủ làm phân bón được gọi là:',
    options: ['Organic waste', 'Plastic trash', 'Electronic waste', 'Chemical barrel'],
    correctAnswer: 'Organic waste',
    explanation: 'Organic waste: rác thải hữu cơ.'
  },
  {
    id: 'u7_v_25',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cụm từ "raise environmental awareness" có nghĩa là:',
    options: ['Nâng cao nhận thức về bảo vệ môi trường', 'Chặt thêm nhiều cây xanh', 'Xả rác ra đường', 'Mua thêm đồ nhựa'],
    correctAnswer: 'Nâng cao nhận thức về bảo vệ môi trường',
    explanation: 'Raise environmental awareness: nâng cao nhận thức bảo vệ môi trường.'
  },
  {
    id: 'u7_v_26',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "We should ______ energy by turning off the lights when leaving the room."',
    options: ['save', 'waste', 'destroy', 'pollute'],
    correctAnswer: 'save',
    explanation: 'Save energy: tiết kiệm năng lượng.'
  },
  {
    id: 'u7_v_27',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền liên từ thích hợp: "______ plastic decomposes very slowly, we must limit using it."',
    options: ['Because', 'So', 'Although', 'However'],
    correctAnswer: 'Because',
    explanation: 'Because chỉ nguyên nhân: Bởi vì đồ nhựa phân hủy rất chậm...'
  },
  {
    id: 'u7_v_28',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền liên từ thích hợp: "People cut down too many trees, ______ many wild animals lost their homes."',
    options: ['so', 'because', 'since', 'as'],
    correctAnswer: 'so',
    explanation: 'So chỉ kết quả: Con người chặt phá quá nhiều cây xanh, VÌ VẬY nhiều động vật mất tổ ấm.'
  },
  {
    id: 'u7_v_29',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn từ đồng nghĩa với "conserve" (bảo tồn, tiết kiệm):',
    options: ['preserve', 'harm', 'pollute', 'waste'],
    correctAnswer: 'preserve',
    explanation: 'Conserve đồng nghĩa với preserve (bảo tồn, giữ gìn).'
  },
  {
    id: 'u7_v_30',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hành vi nào sau đây giúp bảo vệ môi trường (eco-friendly)?',
    options: ['Bringing a reusable cloth bag when shopping', 'Using disposable plastic straws', 'Dumping trash into rivers', 'Leaving the tap running'],
    correctAnswer: 'Bringing a reusable cloth bag when shopping',
    explanation: 'Mang túi vải tái sử dụng khi đi mua sắm là hành động thân thiện với môi trường.'
  }
];

// ================= UNIT 8 EXTENSIVE VOCABULARY WORDS & QUESTION POOL =================
// Topic: Shopping (Mua sắm thông minh, các loại hình cửa hàng, giảm giá, đổi trả hàng, mặc cả)
// Curriculum: Tiếng Anh 8 - Global Success (Kết nối tri thức với cuộc sống) - Unit 8

export const UNIT_8_VOCAB_WORDS_POOL: VocabWord[] = [
  {
    id: 'u8_vw_01',
    word: 'bargain',
    phonetic: '/ˈbɑː.ɡɪn/',
    partOfSpeech: 'verb / noun',
    meaning: 'mặc cả, trả giá / món hời giá rẻ',
    exampleEn: 'My mother knows how to bargain at open-air markets to get fresh vegetables at lower prices.',
    exampleVi: 'Mẹ tôi biết cách mặc cả ở các khu chợ trời để mua rau tươi với giá rẻ hơn.'
  },
  {
    id: 'u8_vw_02',
    word: 'discount',
    phonetic: '/ˈdɪs.kaʊnt/',
    partOfSpeech: 'noun',
    meaning: 'sự giảm giá, chiết khấu',
    exampleEn: 'The bookstore offers a 20% discount on all storybooks this weekend.',
    exampleVi: 'Hiệu sách giảm giá 20% cho tất cả truyện vào cuối tuần này.'
  },
  {
    id: 'u8_vw_03',
    word: 'price tag',
    phonetic: '/ˈpraɪs tæɡ/',
    partOfSpeech: 'noun',
    meaning: 'mác giá, nhãn dán giá tiền',
    exampleEn: 'Always check the price tag carefully before putting items in your shopping basket.',
    exampleVi: 'Luôn kiểm tra nhãn giá cẩn thận trước khi cho các món hàng vào giỏ mua sắm.'
  },
  {
    id: 'u8_vw_04',
    word: 'shopaholic',
    phonetic: '/ˌʃɒp.əˈhɒl.ɪk/',
    partOfSpeech: 'noun',
    meaning: 'người nghiện mua sắm',
    exampleEn: 'Being a shopaholic can quickly drain your monthly savings.',
    exampleVi: 'Nghiện mua sắm có thể nhanh chóng làm cạn kiệt tiền tiết kiệm hàng tháng của bạn.'
  },
  {
    id: 'u8_vw_05',
    word: 'convenience store',
    phonetic: '/kənˈviː.ni.əns stɔːr/',
    partOfSpeech: 'noun',
    meaning: 'cửa hàng tiện lợi (mở cửa 24/7)',
    exampleEn: 'You can buy hot snacks and drinks anytime at the 24-hour convenience store.',
    exampleVi: 'Bạn có thể mua đồ ăn nóng và đồ uống bất cứ lúc nào tại cửa hàng tiện lợi 24 giờ.'
  },
  {
    id: 'u8_vw_06',
    word: 'shopping mall',
    phonetic: '/ˈʃɒp.ɪŋ mɔːl/',
    partOfSpeech: 'noun',
    meaning: 'trung tâm thương mại lớn',
    exampleEn: 'The new shopping mall has cinemas, fashion boutiques, and a huge food court.',
    exampleVi: 'Trung tâm thương mại mới có rạp chiếu phim, các cửa hàng thời trang và khu ẩm thực khổng lồ.'
  },
  {
    id: 'u8_vw_07',
    word: 'open-air market',
    phonetic: '/ˌəʊ.pənˈeər ˈmɑː.kɪt/',
    partOfSpeech: 'noun',
    meaning: 'chợ ngoài trời / chợ truyền thống',
    exampleEn: 'Tourists love wandering through the open-air market to try local street dishes.',
    exampleVi: 'Du khách rất thích dạo quanh khu chợ ngoài trời để nếm thử các món ăn đường phố địa phương.'
  },
  {
    id: 'u8_vw_08',
    word: 'specialty shop',
    phonetic: '/ˈspeʃ.əl.ti ʃɒp/',
    partOfSpeech: 'noun',
    meaning: 'cửa hàng chuyên doanh một mặt hàng cụ thể',
    exampleEn: 'That specialty shop only sells organic honey and herbal teas.',
    exampleVi: 'Cửa hàng chuyên doanh đó chỉ bán mật ong hữu cơ và các loại trà thảo mộc.'
  },
  {
    id: 'u8_vw_09',
    word: 'farmers market',
    phonetic: '/ˈfɑː.məz ˈmɑː.kɪt/',
    partOfSpeech: 'noun',
    meaning: 'chợ nông sản (bán trực tiếp từ nông dân)',
    exampleEn: 'We buy fresh organic fruits directly from local farmers at the farmers market.',
    exampleVi: 'Chúng tôi mua trái cây hữu cơ tươi trực tiếp từ nông dân tại chợ nông sản.'
  },
  {
    id: 'u8_vw_10',
    word: 'browse',
    phonetic: '/braʊz/',
    partOfSpeech: 'verb',
    meaning: 'xem lướt, dạo ngắm hàng hóa mà chưa vội mua',
    exampleEn: 'I like to browse through the novel shelves when waiting for my friend.',
    exampleVi: 'Tôi thích xem lướt qua các kệ tiểu thuyết khi đang chờ bạn mình.'
  },
  {
    id: 'u8_vw_11',
    word: 'receipt',
    phonetic: '/rɪˈsiːt/',
    partOfSpeech: 'noun',
    meaning: 'hóa đơn, biên lai mua hàng',
    exampleEn: 'Keep your purchase receipt in case you want to exchange or return the shirt.',
    exampleVi: 'Hãy giữ lại hóa đơn mua hàng trong trường hợp bạn muốn đổi hoặc trả lại chiếc áo sơ mi.'
  },
  {
    id: 'u8_vw_12',
    word: 'refund',
    phonetic: '/ˈriː.fʌnd/',
    partOfSpeech: 'noun / verb',
    meaning: 'tiền hoàn lại / hoàn trả lại tiền',
    exampleEn: 'The store gave me a full refund because the shoes were damaged.',
    exampleVi: 'Cửa hàng đã hoàn lại toàn bộ tiền cho tôi vì đôi giày bị lỗi hỏng.'
  },
  {
    id: 'u8_vw_13',
    word: 'customer',
    phonetic: '/ˈkʌs.tə.mər/',
    partOfSpeech: 'noun',
    meaning: 'khách hàng, người mua sắm',
    exampleEn: 'The store assistant greeted every customer with a welcoming warm smile.',
    exampleVi: 'Nhân viên cửa hàng chào đón mọi khách hàng bằng một nụ cười ấm áp thân thiện.'
  },
  {
    id: 'u8_vw_14',
    word: 'cashier',
    phonetic: '/kæʃˈɪər/',
    partOfSpeech: 'noun',
    meaning: 'nhân viên thu ngân',
    exampleEn: 'Please pay for your groceries directly to the cashier at checkout counter 3.',
    exampleVi: 'Vui lòng thanh toán tiền hàng cho nhân viên thu ngân tại quầy thanh toán số 3.'
  },
  {
    id: 'u8_vw_15',
    word: 'on sale',
    phonetic: '/ɒn seɪl/',
    partOfSpeech: 'phrase',
    meaning: 'đang được bán giảm giá khuyến mãi',
    exampleEn: 'Winter jackets are on sale at half price at the end of the cold season.',
    exampleVi: 'Áo khoác mùa đông đang được giảm giá nửa giá vào cuối mùa lạnh.'
  },
  {
    id: 'u8_vw_16',
    word: 'out of stock',
    phonetic: '/ˌaʊt əv ˈstɒk/',
    partOfSpeech: 'phrase',
    meaning: 'hết hàng trong kho',
    exampleEn: 'I am sorry, this sneaker model in size 38 is currently out of stock.',
    exampleVi: 'Tôi rất tiếc, mẫu giày thể thao này cỡ 38 hiện đã hết hàng.'
  },
  {
    id: 'u8_vw_17',
    word: 'in stock',
    phonetic: '/ɪn stɒk/',
    partOfSpeech: 'phrase',
    meaning: 'còn hàng sẵn trong kho',
    exampleEn: 'Good news! The wireless headphones you ordered are in stock now.',
    exampleVi: 'Tin vui! Chiếc tai nghe không dây bạn đặt hiện đã có hàng sẵn.'
  },
  {
    id: 'u8_vw_18',
    word: 'shopping list',
    phonetic: '/ˈʃɒp.ɪŋ lɪst/',
    partOfSpeech: 'noun',
    meaning: 'danh sách các món đồ cần mua',
    exampleEn: 'Making a shopping list beforehand stops you from spending impulsively.',
    exampleVi: 'Lập danh sách mua sắm từ trước giúp bạn không chi tiêu tùy hứng.'
  },
  {
    id: 'u8_vw_19',
    word: 'try on',
    phonetic: '/traɪ ɒn/',
    partOfSpeech: 'phrasal verb',
    meaning: 'thử đồ (mặc thử quần áo, đi thử giày)',
    exampleEn: 'You should try on the jeans in the fitting room before buying them.',
    exampleVi: 'Bạn nên thử chiếc quần jean trong phòng thay đồ trước khi mua.'
  },
  {
    id: 'u8_vw_20',
    word: 'affordable',
    phonetic: '/əˈfɔː.də.bəl/',
    partOfSpeech: 'adjective',
    meaning: 'giá cả phải chăng, vừa túi tiền',
    exampleEn: 'This supermarket sells quality school stationery at very affordable prices.',
    exampleVi: 'Siêu thị này bán đồ dùng học tập chất lượng với mức giá rất phải chăng.'
  },
  {
    id: 'u8_vw_21',
    word: 'expensive',
    phonetic: '/ɪkˈspen.sɪv/',
    partOfSpeech: 'adjective',
    meaning: 'đắt đỏ, tốn kém',
    exampleEn: 'Designer clothes in luxury boutiques are too expensive for students.',
    exampleVi: 'Quần áo thiết kế ở các cửa hàng xa xỉ thì quá đắt đỏ đối với học sinh.'
  },
  {
    id: 'u8_vw_22',
    word: 'fixed price',
    phonetic: '/fɪkst praɪs/',
    partOfSpeech: 'noun',
    meaning: 'giá niêm yết cố định (không mặc cả)',
    exampleEn: 'Supermarkets have fixed prices, so customers cannot bargain there.',
    exampleVi: 'Siêu thị có giá niêm yết cố định nên khách hàng không thể mặc cả ở đó.'
  },
  {
    id: 'u8_vw_23',
    word: 'return',
    phonetic: '/rɪˈtɜːn/',
    partOfSpeech: 'verb',
    meaning: 'đổi trả lại hàng đã mua',
    exampleEn: 'You can return unworn clothes within seven days of purchase.',
    exampleVi: 'Bạn có thể trả lại quần áo chưa qua sử dụng trong vòng 7 ngày kể từ khi mua.'
  },
  {
    id: 'u8_vw_24',
    word: 'item',
    phonetic: '/ˈaɪ.təm/',
    partOfSpeech: 'noun',
    meaning: 'món đồ, mặt hàng',
    exampleEn: 'She bought three clothing items during the summer clearance sale.',
    exampleVi: 'Cô ấy đã mua ba món đồ quần áo trong đợt xả hàng mùa hè.'
  },
  {
    id: 'u8_vw_25',
    word: 'display',
    phonetic: '/dɪˈspleɪ/',
    partOfSpeech: 'verb / noun',
    meaning: 'trưng bày / sự trưng bày hàng hóa',
    exampleEn: 'The colorful window display attracted dozens of curious passersby.',
    exampleVi: 'Cửa kính trưng bày rực rỡ sắc màu đã thu hút hàng chục người qua đường tò mò.'
  },
  {
    id: 'u8_vw_26',
    word: 'dollar store',
    phonetic: '/ˈdɒl.ə stɔːr/',
    partOfSpeech: 'noun',
    meaning: 'cửa hàng đồng giá rẻ',
    exampleEn: 'You can find cheap household items at the neighborhood dollar store.',
    exampleVi: 'Bạn có thể tìm thấy các đồ gia dụng giá rẻ tại cửa hàng đồng giá trong khu phố.'
  },
  {
    id: 'u8_vw_27',
    word: 'wallet',
    phonetic: '/ˈwɒl.ɪt/',
    partOfSpeech: 'noun',
    meaning: 'ví tiền',
    exampleEn: 'He opened his leather wallet to pay for the subway ticket.',
    exampleVi: 'Anh ấy mở chiếc ví da của mình để trả tiền vé tàu điện ngầm.'
  },
  {
    id: 'u8_vw_28',
    word: 'home delivery',
    phonetic: '/həʊm dɪˈlɪv.ər.i/',
    partOfSpeech: 'noun',
    meaning: 'dịch vụ giao hàng tận nhà',
    exampleEn: 'Many online stores offer free home delivery on orders over 500,000 VND.',
    exampleVi: 'Nhiều cửa hàng trực tuyến miễn phí giao hàng tận nhà cho đơn hàng trên 500.000 VNĐ.'
  }
];

export const UNIT_8_VOCAB_POOL: Question[] = [
  {
    id: 'u8_v_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hành động trao đổi với người bán để hạ bớt giá tiền của món hàng gọi là:',
    options: ['Bargain', 'Recycle', 'Decompose', 'Pollute'],
    correctAnswer: 'Bargain',
    explanation: 'Bargain là mặc cả, trả giá khi mua sắm.'
  },
  {
    id: 'u8_v_02',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tấm thẻ nhỏ gắn trên áo quần hoặc hàng hóa ghi rõ giá tiền được gọi là:',
    options: ['Price tag', 'Receipt', 'Wallet', 'Shopping list'],
    correctAnswer: 'Price tag',
    explanation: 'Price tag là mác giá, nhãn dán giá tiền.'
  },
  {
    id: 'u8_v_03',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ "shopaholic" miêu tả người nào sau đây?',
    options: ['Người nghiện mua sắm', 'Người bán hàng rong', 'Bác sĩ thú y', 'Người chăn gia súc'],
    correctAnswer: 'Người nghiện mua sắm',
    explanation: 'Shopaholic là người nghiện shopping, mua sắm quá mức.'
  },
  {
    id: 'u8_v_04',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cửa hàng mở cửa 24/7 bán đồ ăn nhẹ, nước giải khát và vật dụng tiện ích gọi là:',
    options: ['Convenience store', 'Open-air market', 'Farmers market', 'Craft village'],
    correctAnswer: 'Convenience store',
    explanation: 'Convenience store là cửa hàng tiện lợi.'
  },
  {
    id: 'u8_v_05',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tòa nhà phức hợp nhiều tầng gồm nhiều cửa hiệu thời trang, rạp chiếu phim và ăn uống là:',
    options: ['Shopping mall', 'Igloo', 'Stilt house', 'Pasture'],
    correctAnswer: 'Shopping mall',
    explanation: 'Shopping mall là trung tâm thương mại.'
  },
  {
    id: 'u8_v_06',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Khu chợ truyền thống họp ở không gian ngoài trời bày bán hoa quả, thực phẩm tươi là:',
    options: ['Open-air market', 'Convenience store', 'Online classroom', 'Subway station'],
    correctAnswer: 'Open-air market',
    explanation: 'Open-air market là chợ trời / chợ ngoài trời.'
  },
  {
    id: 'u8_v_07',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cửa hàng chỉ chuyên bán một mặt hàng duy nhất như giày thể thao hay trà bánh gọi là:',
    options: ['Specialty shop', 'Supermarket', 'Department store', 'Flea market'],
    correctAnswer: 'Specialty shop',
    explanation: 'Specialty shop là cửa hàng chuyên doanh một loại mặt hàng.'
  },
  {
    id: 'u8_v_08',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Khu chợ nơi người nông dân trực tiếp mang rau củ, trái cây vườn nhà đến bán là:',
    options: ['Farmers market', 'Dollar store', 'Bakery', 'Jewelry shop'],
    correctAnswer: 'Farmers market',
    explanation: 'Farmers market là chợ nông sản tươi.'
  },
  {
    id: 'u8_v_09',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Động từ "browse" khi đi dạo mua sắm mang ý nghĩa gì?',
    options: ['Xem lướt qua hàng hóa mà chưa vội mua', 'Mua hết cả cửa hàng', 'Mặc cả kịch liệt', 'Trả lại hàng'],
    correctAnswer: 'Xem lướt qua hàng hóa mà chưa vội mua',
    explanation: 'Browse nghĩa là xem lướt, dạo xem hàng hóa thong thả.'
  },
  {
    id: 'u8_v_10',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tờ giấy in ghi lại danh sách các món đồ đã mua và số tiền đã thanh toán là:',
    options: ['Receipt', 'Price tag', 'Ticket', 'Menu'],
    correctAnswer: 'Receipt',
    explanation: 'Receipt là hóa đơn mua hàng / biên lai thanh toán.'
  },
  {
    id: 'u8_v_11',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Khi sản phẩm bị lỗi, cửa hàng trả lại số tiền bạn đã mua, số tiền đó gọi là:',
    options: ['Refund', 'Discount', 'Tip', 'Tax'],
    correctAnswer: 'Refund',
    explanation: 'Refund là tiền hoàn lại khi trả hàng hỏng.'
  },
  {
    id: 'u8_v_12',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Người làm nhiệm vụ tính tiền và nhận tiền của khách tại quầy thu ngân là:',
    options: ['Cashier', 'Customer', 'Herder', 'Driver'],
    correctAnswer: 'Cashier',
    explanation: 'Cashier là nhân viên thu ngân.'
  },
  {
    id: 'u8_v_13',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cụm từ "on sale" trong cửa hàng quần áo có nghĩa là gì?',
    options: ['Đang được bán giảm giá khuyến mãi', 'Đã bán hết sạch', 'Hàng trưng bày không bán', 'Hàng cấm bán'],
    correctAnswer: 'Đang được bán giảm giá khuyến mãi',
    explanation: 'On sale: đang được giảm giá khuyến mãi.'
  },
  {
    id: 'u8_v_14',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Khi một mặt hàng trong kho đã được bán hết sạch, người ta dùng cụm từ:',
    options: ['Out of stock', 'In stock', 'On time', 'At once'],
    correctAnswer: 'Out of stock',
    explanation: 'Out of stock là hết hàng trong kho.'
  },
  {
    id: 'u8_v_15',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cụm từ "in stock" có nghĩa là gì?',
    options: ['Còn hàng sẵn trong kho', 'Hết hàng hoàn toàn', 'Bị cấm lưu hành', 'Đang vận chuyển'],
    correctAnswer: 'Còn hàng sẵn trong kho',
    explanation: 'In stock: còn hàng sẵn để bán.'
  },
  {
    id: 'u8_v_16',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Trước khi đi siêu thị, việc viết ra giấy danh sách các thứ cần mua gọi là:',
    options: ['Making a shopping list', 'Checking receipt', 'Bargaining', 'Asking for refund'],
    correctAnswer: 'Making a shopping list',
    explanation: 'Shopping list: danh sách mua sắm.'
  },
  {
    id: 'u8_v_17',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cụm động từ "try on" trong câu "Can I try on this jacket?" có nghĩa là:',
    options: ['Thử mặc đồ vào người', 'Cắt ngắn áo', 'Vứt bỏ áo', 'Giặt áo'],
    correctAnswer: 'Thử mặc đồ vào người',
    explanation: 'Try on: thử đồ (quần áo, giày dép).'
  },
  {
    id: 'u8_v_18',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tính từ nào mang nghĩa "giá cả phải chăng, vừa với túi tiền"?',
    options: ['Affordable', 'Expensive', 'Extinct', 'Nomadic'],
    correctAnswer: 'Affordable',
    explanation: 'Affordable: giá cả phải chăng, hợp túi tiền.'
  },
  {
    id: 'u8_v_19',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ trái nghĩa với "affordable" (giá rẻ, vừa túi tiền) là:',
    options: ['Expensive', 'Reasonable', 'Cheap', 'Discounted'],
    correctAnswer: 'Expensive',
    explanation: 'Expensive là đắt đỏ, tốn kém.'
  },
  {
    id: 'u8_v_20',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Trong siêu thị, giá của các món đồ đều được niêm yết rõ ràng, không được mặc cả gọi là:',
    options: ['Fixed price', 'Bargain price', 'Free price', 'Zero price'],
    correctAnswer: 'Fixed price',
    explanation: 'Fixed price: mức giá cố định / giá niêm yết.'
  },
  {
    id: 'u8_v_21',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Động từ "return" trong ngữ cảnh mua sắm hàng hóa có nghĩa là:',
    options: ['Đổi trả lại hàng đã mua', 'Mua thêm nhiều hơn', 'Tặng quà', 'Làm rách đồ'],
    correctAnswer: 'Đổi trả lại hàng đã mua',
    explanation: 'Return: đổi trả lại món hàng đã mua.'
  },
  {
    id: 'u8_v_22',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cửa hàng bán tất cả các món đồ đồng giá rẻ (như 10k, 20k) được gọi là:',
    options: ['Dollar store', 'Luxury boutique', 'Jewelry store', 'Car showroom'],
    correctAnswer: 'Dollar store',
    explanation: 'Dollar store: cửa hàng đồng giá rẻ.'
  },
  {
    id: 'u8_v_23',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Vật dụng dùng để đựng tiền mặt, thẻ ngân hàng và giấy tờ tùy thân là:',
    options: ['Wallet', 'Backpack', 'Luggage', 'Box'],
    correctAnswer: 'Wallet',
    explanation: 'Wallet là ví tiền cá nhân.'
  },
  {
    id: 'u8_v_24',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Dịch vụ mang hàng hóa trực tiếp đến tận nhà người mua gọi là:',
    options: ['Home delivery', 'Window shopping', 'Bargaining', 'Self-service'],
    correctAnswer: 'Home delivery',
    explanation: 'Home delivery: dịch vụ giao hàng tận nhà.'
  },
  {
    id: 'u8_v_25',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Sự giảm giá 50% cho một chiếc áo được gọi là:',
    options: ['A 50% discount', 'A 50% price tag', 'A 50% tax', 'A 50% bill'],
    correctAnswer: 'A 50% discount',
    explanation: 'Discount: chiết khấu, giảm giá.'
  },
  {
    id: 'u8_v_26',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chia động từ theo lịch trình tương lai: "The mall ______ (open) at 9 AM tomorrow."',
    options: ['opens', 'will open', 'is opening', 'opened'],
    correctAnswer: 'opens',
    explanation: 'Hiện tại đơn diễn tả lịch trình cố định trong tương lai: opens.'
  },
  {
    id: 'u8_v_27',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chia động từ theo lịch trình: "The clearance sale ______ (end) on Sunday evening."',
    options: ['ends', 'ended', 'is ending', 'has ended'],
    correctAnswer: 'ends',
    explanation: 'Hiện tại đơn diễn tả sự kiện theo lịch trình tương lai: ends.'
  },
  {
    id: 'u8_v_28',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "Smart buyers always compare prices before deciding which ______ to purchase."',
    options: ['items', 'receipts', 'habits', 'pastures'],
    correctAnswer: 'items',
    explanation: 'Item: món hàng, mặt hàng.'
  },
  {
    id: 'u8_v_29',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn từ đồng nghĩa với "client / buyer":',
    options: ['Customer', 'Cashier', 'Seller', 'Shopkeeper'],
    correctAnswer: 'Customer',
    explanation: 'Customer là khách hàng, người mua.'
  },
  {
    id: 'u8_v_30',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Thói quen nào sau đây giúp bạn tiết kiệm tiền khi đi mua sắm?',
    options: ['Sticking to a prepared shopping list', 'Buying everything on impulse', 'Going shopping when hungry', 'Ignoring price tags'],
    correctAnswer: 'Sticking to a prepared shopping list',
    explanation: 'Mua đúng theo danh sách chuẩn bị trước giúp chi tiêu hợp lý và tiết kiệm.'
  }
];

// ================= UNIT 9 EXTENSIVE VOCABULARY WORDS & QUESTION POOL =================
// Topic: Natural disasters (Thảm họa thiên nhiên, phòng chống bão lũ, cứu hộ khẩn cấp)
// Curriculum: Tiếng Anh 8 - Global Success (Kết nối tri thức với cuộc sống) - Unit 9

export const UNIT_9_VOCAB_WORDS_POOL: VocabWord[] = [
  {
    id: 'u9_vw_01',
    word: 'tropical storm',
    phonetic: '/ˈtrɒp.ɪ.kəl stɔːm/',
    partOfSpeech: 'noun',
    meaning: 'cơn bão nhiệt đới dữ dội',
    exampleEn: 'A powerful tropical storm hit the central coast of Viet Nam yesterday.',
    exampleVi: 'Một cơn bão nhiệt đới dữ dội đã đổ bộ vào bờ biển miền Trung Việt Nam hôm qua.'
  },
  {
    id: 'u9_vw_02',
    word: 'volcanic eruption',
    phonetic: '/vɒlˈkæn.ɪk ɪˈrʌp.ʃən/',
    partOfSpeech: 'noun',
    meaning: 'sự phun trào núi lửa',
    exampleEn: 'The volcanic eruption forced thousands of residents to evacuate immediately.',
    exampleVi: 'Vụ phun trào núi lửa đã buộc hàng ngàn cư dân phải sơ tán ngay lập tức.'
  },
  {
    id: 'u9_vw_03',
    word: 'earthquake',
    phonetic: '/ˈɜːθ.kweɪk/',
    partOfSpeech: 'noun',
    meaning: 'trận động đất',
    exampleEn: 'The massive earthquake shook tall buildings and cracked the city roads.',
    exampleVi: 'Trận động đất lớn đã làm rung chuyển các tòa nhà cao tầng và làm nứt nẻ đường phố.'
  },
  {
    id: 'u9_vw_04',
    word: 'tsunami',
    phonetic: '/tsuːˈnɑː.mi/',
    partOfSpeech: 'noun',
    meaning: 'sóng thần (do động đất dưới đáy biển)',
    exampleEn: 'The undersea earthquake triggered a devastating tsunami along the coastline.',
    exampleVi: 'Trận động đất dưới đáy biển đã gây ra một cơn sóng thần tàn khốc dọc theo đường bờ biển.'
  },
  {
    id: 'u9_vw_05',
    word: 'landslide',
    phonetic: '/ˈlænd.slaɪd/',
    partOfSpeech: 'noun',
    meaning: 'sạt lở đất đá trên đồi núi',
    exampleEn: 'Continuous heavy rain triggered a massive landslide that blocked the mountain pass.',
    exampleVi: 'Mưa to liên tục đã gây ra vụ sạt lở đất nghiêm trọng làm tắc nghẽn con đèo.'
  },
  {
    id: 'u9_vw_06',
    word: 'flood',
    phonetic: '/flʌd/',
    partOfSpeech: 'noun / verb',
    meaning: 'lũ lụt, ngập lụt / làm ngập nước',
    exampleEn: 'Rising river waters caused severe floods in several low-lying villages.',
    exampleVi: 'Nước sông dâng cao đã gây ra lũ lụt nghiêm trọng tại một số ngôi làng vùng trũng.'
  },
  {
    id: 'u9_vw_07',
    word: 'drought',
    phonetic: '/draʊt/',
    partOfSpeech: 'noun',
    meaning: 'nạn hạn hán kéo dài',
    exampleEn: 'A prolonged drought dried up reservoirs and destroyed local rice crops.',
    exampleVi: 'Hạn hán kéo dài đã làm cạn kiệt các hồ chứa nước và tàn phá mùa màng lúa của địa phương.'
  },
  {
    id: 'u9_vw_08',
    word: 'wildfire',
    phonetic: '/ˈwaɪld.faɪər/',
    partOfSpeech: 'noun',
    meaning: 'cháy rừng diện rộng',
    exampleEn: 'Strong dry winds caused the wildfire to spread rapidly across the national park.',
    exampleVi: 'Gió khô mạnh đã khiến đám cháy rừng lan nhanh khắp vườn quốc gia.'
  },
  {
    id: 'u9_vw_09',
    word: 'tornado',
    phonetic: '/tɔːˈneɪ.dəʊ/',
    partOfSpeech: 'noun',
    meaning: 'lốc xoáy, vòi rồng',
    exampleEn: 'The violent tornado lifted roofs off houses and uprooted large trees.',
    exampleVi: 'Cơn lốc xoáy dữ dội đã cuốn bay mái nhà và bật gốc nhiều cây to.'
  },
  {
    id: 'u9_vw_10',
    word: 'evacuate',
    phonetic: '/ɪˈvæk.ju.eɪt/',
    partOfSpeech: 'verb',
    meaning: 'sơ tán, di tản đến nơi an toàn',
    exampleEn: 'Rescue teams helped vulnerable villagers evacuate before the typhoon made landfall.',
    exampleVi: 'Đội cứu hộ đã giúp đỡ những người dân sơ tán trước khi cơn bão đổ bộ vào đất liền.'
  },
  {
    id: 'u9_vw_11',
    word: 'emergency kit',
    phonetic: '/ɪˈmɜː.dʒən.si kɪt/',
    partOfSpeech: 'noun',
    meaning: 'bộ dụng cụ cứu hộ khẩn cấp',
    exampleEn: 'Keep an emergency kit ready with flashlight, canned food, and drinking water.',
    exampleVi: 'Hãy để sẵn một bộ dụng cụ khẩn cấp gồm đèn pin, đồ ăn đóng hộp và nước uống.'
  },
  {
    id: 'u9_vw_12',
    word: 'rescue worker',
    phonetic: '/ˈres.kjuː ˈwɜː.kər/',
    partOfSpeech: 'noun',
    meaning: 'nhân viên cứu nạn, cứu hộ',
    exampleEn: 'Brave rescue workers searched through the collapsed buildings for survivors.',
    exampleVi: 'Những nhân viên cứu hộ dũng cảm đã tìm kiếm người sống sót qua các tòa nhà sụp đổ.'
  },
  {
    id: 'u9_vw_13',
    word: 'temporary shelter',
    phonetic: '/ˈtem.pər.ər.i ˈʃel.tər/',
    partOfSpeech: 'noun',
    meaning: 'nơi trú ẩn tạm thời',
    exampleEn: 'Schools and stadiums were turned into temporary shelters for storm victims.',
    exampleVi: 'Các trường học và sân vận động đã được chuyển đổi thành nơi trú ẩn tạm thời cho các nạn nhân bão.'
  },
  {
    id: 'u9_vw_14',
    word: 'damage',
    phonetic: '/ˈdæm.ɪdʒ/',
    partOfSpeech: 'noun / verb',
    meaning: 'sự thiệt hại / gây hư hại, tổn thất',
    exampleEn: 'The storm caused heavy damage to agricultural crops and electric power lines.',
    exampleVi: 'Cơn bão đã gây thiệt hại nặng nề cho hoa màu nông nghiệp và đường dây điện.'
  },
  {
    id: 'u9_vw_15',
    word: 'destroy',
    phonetic: '/dɪˈstrɔɪ/',
    partOfSpeech: 'verb',
    meaning: 'phá hủy hoàn toàn, tàn phá',
    exampleEn: 'The flood destroyed hundreds of wooden bridges in the mountainous district.',
    exampleVi: 'Trận lũ lụt đã phá hủy hàng trăm cây cầu gỗ ở huyện miền núi.'
  },
  {
    id: 'u9_vw_16',
    word: 'debris',
    phonetic: '/ˈdeɪ.briː/',
    partOfSpeech: 'noun',
    meaning: 'mảnh vỡ, gạch đá đổ nát sau thiên tai',
    exampleEn: 'Volunteers helped clear fallen tree branches and debris from the streets.',
    exampleVi: 'Các tình nguyện viên đã giúp dọn dẹp cành cây gãy và mảnh vỡ gạch đá trên đường phố.'
  },
  {
    id: 'u9_vw_17',
    word: 'storm warning',
    phonetic: '/stɔːm ˈwɔː.nɪŋ/',
    partOfSpeech: 'noun',
    meaning: 'bản tin cảnh báo bão',
    exampleEn: 'Listen carefully to the official storm warning on television and radio.',
    exampleVi: 'Hãy lắng nghe cẩn thận bản tin cảnh báo bão chính thức trên truyền hình và đài phát thanh.'
  },
  {
    id: 'u9_vw_18',
    word: 'shake',
    phonetic: '/ʃeɪk/',
    partOfSpeech: 'verb',
    meaning: 'rung chuyển, lắc mạnh',
    exampleEn: 'The ground began to shake violently during the tremor.',
    exampleVi: 'Mặt đất bắt đầu rung lắc dữ dội trong cơn chấn động.'
  },
  {
    id: 'u9_vw_19',
    word: 'strike',
    phonetic: '/straɪk/',
    partOfSpeech: 'verb',
    meaning: 'đổ bộ, tấn công, ập tới (bão, động đất)',
    exampleEn: 'A sudden typhoon struck the coastal province late at night.',
    exampleVi: 'Một cơn bão bất ngờ đã ập vào tỉnh ven biển lúc nửa đêm.'
  },
  {
    id: 'u9_vw_20',
    word: 'victim',
    phonetic: '/ˈvɪk.tɪm/',
    partOfSpeech: 'noun',
    meaning: 'nạn nhân thiên tai',
    exampleEn: 'Charity groups provided warm clothes and hot meals for disaster victims.',
    exampleVi: 'Các nhóm từ thiện đã cung cấp quần áo ấm và những bữa ăn nóng cho các nạn nhân thiên tai.'
  },
  {
    id: 'u9_vw_21',
    word: 'relief supplies',
    phonetic: '/rɪˈliːf səˈplaɪz/',
    partOfSpeech: 'noun',
    meaning: 'hàng cứu trợ, đồ tiếp tế khẩn cấp',
    exampleEn: 'Helicopters delivered essential relief supplies to isolated flooded areas.',
    exampleVi: 'Trực thăng đã vận chuyển hàng cứu trợ thiết yếu đến các khu vực ngập lụt bị cô lập.'
  },
  {
    id: 'u9_vw_22',
    word: 'collapse',
    phonetic: '/kəˈlæps/',
    partOfSpeech: 'verb',
    meaning: 'sụp đổ, đổ sập (nhà cửa, cầu cống)',
    exampleEn: 'Several old buildings collapsed under the weight of the heavy snow and storm.',
    exampleVi: 'Một số tòa nhà cũ kỹ đã bị đổ sập dưới sức nặng của bão tuyết lớn.'
  },
  {
    id: 'u9_vw_23',
    word: 'property',
    phonetic: '/ˈprɒp.ə.ti/',
    partOfSpeech: 'noun',
    meaning: 'tài sản, nhà cửa đất đai',
    exampleEn: 'Preparation helps minimize the loss of life and property during natural disasters.',
    exampleVi: 'Sự chuẩn bị giúp giảm thiểu tối đa thiệt hại về tính mạng và tài sản trong thiên tai.'
  },
  {
    id: 'u9_vw_24',
    word: 'predict',
    phonetic: '/prɪˈdɪkt/',
    partOfSpeech: 'verb',
    meaning: 'dự báo trước, tiên đoán',
    exampleEn: 'Meteorologists use modern radar systems to predict storm paths accurately.',
    exampleVi: 'Các nhà khí tượng sử dụng hệ thống radar hiện đại để dự báo đường đi của bão một cách chính xác.'
  },
  {
    id: 'u9_vw_25',
    word: 'severe',
    phonetic: '/sɪˈvɪər/',
    partOfSpeech: 'adjective',
    meaning: 'khốc liệt, nghiêm trọng, dữ dội',
    exampleEn: 'The town suffered from severe weather conditions including gale-force winds.',
    exampleVi: 'Thị trấn đã phải hứng chịu các điều kiện thời tiết khắc nghiệt bao gồm gió giật dữ dội.'
  },
  {
    id: 'u9_vw_26',
    word: 'safety measure',
    phonetic: '/ˈseɪf.ti ˈmeʒ.ər/',
    partOfSpeech: 'noun',
    meaning: 'biện pháp an toàn phòng tránh',
    exampleEn: 'Following safety measures during an earthquake will protect you from falling objects.',
    exampleVi: 'Tuân thủ các biện pháp an toàn khi động đất sẽ bảo vệ bạn khỏi các vật rơi vỡ.'
  },
  {
    id: 'u9_vw_27',
    word: 'first-aid kit',
    phonetic: '/ˌfɜːstˈeɪd kɪt/',
    partOfSpeech: 'noun',
    meaning: 'hộp dụng cụ sơ cứu y tế',
    exampleEn: 'Check that your first-aid kit includes bandages, antiseptic wipes, and pain relievers.',
    exampleVi: 'Kiểm tra xem hộp sơ cứu của bạn có đủ băng gạc, khăn lau sát trùng và thuốc giảm đau không.'
  },
  {
    id: 'u9_vw_28',
    word: 'survivor',
    phonetic: '/səˈvaɪ.vər/',
    partOfSpeech: 'noun',
    meaning: 'người sống sót sau thảm họa',
    exampleEn: 'The survivors received medical care and clean drinking water at the camp.',
    exampleVi: 'Những người sống sót đã nhận được sự chăm sóc y tế và nước uống sạch tại khu trại.'
  }
];

export const UNIT_9_VOCAB_POOL: Question[] = [
  {
    id: 'u9_v_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ nào dùng để chỉ hiện tượng "sóng thần khổng lồ" do động đất dưới đáy biển gây ra?',
    options: ['Tsunami', 'Drought', 'Landslide', 'Wildfire'],
    correctAnswer: 'Tsunami',
    explanation: 'Tsunami là sóng thần.'
  },
  {
    id: 'u9_v_02',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Động từ "evacuate" trong phòng chống bão lũ có nghĩa là:',
    options: ['Sơ tán, di tản đến nơi an toàn', 'Mua sắm tích trữ hàng hóa', 'Xây dựng nhà mới', 'Chụp ảnh kỷ niệm'],
    correctAnswer: 'Sơ tán, di tản đến nơi an toàn',
    explanation: 'Evacuate: sơ tán người dân khỏi vùng nguy hiểm.'
  },
  {
    id: 'u9_v_03',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Bộ đồ gồm đèn pin, còi, nước uống và thuốc men dự phòng thiên tai gọi là:',
    options: ['Emergency kit', 'Price tag', 'Shopping list', 'Origami kit'],
    correctAnswer: 'Emergency kit',
    explanation: 'Emergency kit là bộ dụng cụ cứu trợ khẩn cấp.'
  },
  {
    id: 'u9_v_04',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hiện tượng đất đá trên đồi núi sạt lở trôi xuống sau mưa lớn kéo dài là:',
    options: ['Landslide', 'Drought', 'Volcanic eruption', 'Tornado'],
    correctAnswer: 'Landslide',
    explanation: 'Landslide là hiện tượng sạt lở đất đá.'
  },
  {
    id: 'u9_v_05',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hiện tượng núi lửa phun trào dung nham và tro bụi nóng được gọi là:',
    options: ['Volcanic eruption', 'Tropical storm', 'Earthquake', 'Tsunami'],
    correctAnswer: 'Volcanic eruption',
    explanation: 'Volcanic eruption là sự phun trào núi lửa.'
  },
  {
    id: 'u9_v_06',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Thời kỳ khô hạn kéo dài nhiều tháng không có mưa, sông hồ cạn kiệt là:',
    options: ['Drought', 'Flood', 'Tornado', 'Landslide'],
    correctAnswer: 'Drought',
    explanation: 'Drought là hạn hán.'
  },
  {
    id: 'u9_v_07',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Đám cháy bùng phát dữ dội lan rộng khắp cả khu rừng được gọi là:',
    options: ['Wildfire', 'Earthquake', 'Flood', 'Tsunami'],
    correctAnswer: 'Wildfire',
    explanation: 'Wildfire (hoặc forest fire) là cháy rừng diện rộng.'
  },
  {
    id: 'u9_v_08',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cột gió lốc xoáy cực mạnh hình phễu xoay tít cuốn bay mái nhà là:',
    options: ['Tornado', 'Drought', 'Landslide', 'Ecosystem'],
    correctAnswer: 'Tornado',
    explanation: 'Tornado là lốc xoáy / vòi rồng.'
  },
  {
    id: 'u9_v_09',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Những người làm nhiệm vụ tìm kiếm và cứu giúp người dân gặp nguy hiểm trong bão lũ là:',
    options: ['Rescue workers', 'Shopaholics', 'Cashiers', 'Tourists'],
    correctAnswer: 'Rescue workers',
    explanation: 'Rescue workers là các nhân viên cứu hộ cứu nạn.'
  },
  {
    id: 'u9_v_10',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Địa điểm an toàn được dùng làm nơi trú ẩn tạm thời cho nạn nhân thiên tai là:',
    options: ['Temporary shelter', 'Open-air market', 'Supermarket', 'Department store'],
    correctAnswer: 'Temporary shelter',
    explanation: 'Temporary shelter là nơi trú ẩn tạm thời.'
  },
  {
    id: 'u9_v_11',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Đống gạch vụn, cành cây gãy đổ và các mảnh vỡ sau bão được gọi là:',
    options: ['Debris', 'Bargain', 'Receipt', 'Discount'],
    correctAnswer: 'Debris',
    explanation: 'Debris là mảnh vỡ, đống đổ nát sau thiên tai.'
  },
  {
    id: 'u9_v_12',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Lương thực, nước uống và chăn màn được chuyển đến hỗ trợ vùng lũ gọi là:',
    options: ['Relief supplies', 'Fast food', 'Souvenirs', 'Shopping items'],
    correctAnswer: 'Relief supplies',
    explanation: 'Relief supplies là hàng cứu trợ, nhu yếu phẩm cứu trợ.'
  },
  {
    id: 'u9_v_13',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Động từ chỉ hành động các tòa nhà hoặc cây cầu bị đổ sụp xuống là:',
    options: ['Collapse', 'Recycle', 'Decompose', 'Browse'],
    correctAnswer: 'Collapse',
    explanation: 'Collapse là sụp đổ, đổ sập.'
  },
  {
    id: 'u9_v_14',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ "victim" trong "flood victims" mang ý nghĩa là gì?',
    options: ['Nạn nhân', 'Khách hàng', 'Bác sĩ', 'Tình nguyện viên'],
    correctAnswer: 'Nạn nhân',
    explanation: 'Victim là nạn nhân thiên tai hoặc tai nạn.'
  },
  {
    id: 'u9_v_15',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Động từ "predict" trong "predict the storm path" có nghĩa là:',
    options: ['Dự báo trước', 'Phá hủy', 'Di dời', 'Quên lãng'],
    correctAnswer: 'Dự báo trước',
    explanation: 'Predict: dự báo, tiên đoán trước.'
  },
  {
    id: 'u9_v_16',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tính từ "severe" trong "severe storm" đồng nghĩa với từ nào?',
    options: ['Serious / Violent', 'Mild / Gentle', 'Funny', 'Cheap'],
    correctAnswer: 'Serious / Violent',
    explanation: 'Severe: khốc liệt, nghiêm trọng, dữ dội.'
  },
  {
    id: 'u9_v_17',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Người may mắn sống sót qua khỏi thảm họa thiên nhiên được gọi là:',
    options: ['Survivor', 'Cashier', 'Herder', 'Shopaholic'],
    correctAnswer: 'Survivor',
    explanation: 'Survivor là người sống sót sau thảm họa.'
  },
  {
    id: 'u9_v_18',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cụm từ "first-aid kit" có nghĩa là gì?',
    options: ['Hộp sơ cứu y tế', 'Cặp sách đi học', 'Túi đựng rác', 'Hộp đồ chơi xếp hình'],
    correctAnswer: 'Hộp sơ cứu y tế',
    explanation: 'First-aid kit: hộp dụng cụ sơ cứu y tế ban đầu.'
  },
  {
    id: 'u9_v_19',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hiện tượng rung chuyển mạnh của mặt đất do sự dịch chuyển của các mảng kiến tạo là:',
    options: ['Earthquake', 'Flood', 'Drought', 'Storm'],
    correctAnswer: 'Earthquake',
    explanation: 'Earthquake là trận động đất.'
  },
  {
    id: 'u9_v_20',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cơn bão nhiệt đới dữ dội kèm theo mưa lớn và gió giật mạnh ở vùng nhiệt đới là:',
    options: ['Tropical storm', 'Breeze', 'Sunshine', 'Rainbow'],
    correctAnswer: 'Tropical storm',
    explanation: 'Tropical storm là bão nhiệt đới.'
  },
  {
    id: 'u9_v_21',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ "property" trong cụm "damage to property" có nghĩa là:',
    options: ['Tài sản, nhà cửa', 'Kỹ năng làm bài', 'Thói quen mua sắm', 'Phương tiện giao thông'],
    correctAnswer: 'Tài sản, nhà cửa',
    explanation: 'Property là tài sản, nhà cửa, ruộng vườn.'
  },
  {
    id: 'u9_v_22',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Động từ "strike" trong câu "The storm struck the coast at midnight" có nghĩa là:',
    options: ['Đổ bộ, ập tới bất ngờ', 'Bị dừng lại', 'Bị đẩy lùi', 'Bị biến mất'],
    correctAnswer: 'Đổ bộ, ập tới bất ngờ',
    explanation: 'Strike: đổ bộ, ập đến tấn công.'
  },
  {
    id: 'u9_v_23',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "Residents were advised to stay indoors until the storm ______ had ended."',
    options: ['warning', 'receipt', 'discount', 'bargain'],
    correctAnswer: 'warning',
    explanation: 'Storm warning: bản tin cảnh báo bão.'
  },
  {
    id: 'u9_v_24',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hành động nào sau đây là quan trọng nhất để chuẩn bị ứng phó với bão lũ?',
    options: ['Preparing an emergency kit and reinforcing roofs', 'Going to the shopping mall', 'Playing online games', 'Ignoring news forecasts'],
    correctAnswer: 'Preparing an emergency kit and reinforcing roofs',
    explanation: 'Chuẩn bị bộ cứu hộ và chằng chống nhà cửa là việc làm thiết yếu.'
  },
  {
    id: 'u9_v_25',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "The violent tsunami ______ completely washed away dozens of coastal homes."',
    options: ['waves', 'receipts', 'tags', 'crafts'],
    correctAnswer: 'waves',
    explanation: 'Tsunami waves: những con sóng thần.'
  },
  {
    id: 'u9_v_26',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Thì Quá khứ tiếp diễn kết hợp với quá khứ đơn: "While we ______ (prepare) the kit, the siren sounded."',
    options: ['were preparing', 'prepared', 'are preparing', 'prepare'],
    correctAnswer: 'were preparing',
    explanation: 'Hành động đang diễn ra trong quá khứ dùng Quá khứ tiếp diễn (were preparing).'
  },
  {
    id: 'u9_v_27',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn câu đúng: "When the earthquake struck, everyone ______ for cover."',
    options: ['was running', 'runs', 'is running', 'has run'],
    correctAnswer: 'was running',
    explanation: 'When + quá khứ đơn, quá khứ tiếp diễn (was running).'
  },
  {
    id: 'u9_v_28',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "During an earthquake, stay away from glass windows and heavy ______ that could fall."',
    options: ['furniture', 'discounts', 'bargains', 'receipts'],
    correctAnswer: 'furniture',
    explanation: 'Furniture: đồ đạc, bàn ghế tủ nặng có thể đổ vào người.'
  },
  {
    id: 'u9_v_29',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ trái nghĩa với "destroy" (phá hủy) là:',
    options: ['Rebuild / Construct', 'Damage', 'Ruin', 'Collapse'],
    correctAnswer: 'Rebuild / Construct',
    explanation: 'Rebuild / construct: xây dựng lại, tái thiết.'
  },
  {
    id: 'u9_v_30',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Biện pháp an toàn (safety measure) khi có giông sét là gì?',
    options: ['Avoid standing under tall isolated trees', 'Stand under the tallest metal pole', 'Go swimming in the ocean', 'Fly a kite in the open field'],
    correctAnswer: 'Avoid standing under tall isolated trees',
    explanation: 'Tuyệt đối không đứng trú dưới các cây cao đứng một mình khi có sấm sét.'
  }
];

// ================= UNIT 10 EXTENSIVE VOCABULARY WORDS & QUESTION POOL =================
// Topic: Communication in the future (Giao tiếp tương lai, công nghệ viễn thông, thần giao cách cảm, thực tế ảo)
// Curriculum: Tiếng Anh 8 - Global Success (Kết nối tri thức với cuộc sống) - Unit 10

export const UNIT_10_VOCAB_WORDS_POOL: VocabWord[] = [
  {
    id: 'u10_vw_01',
    word: 'telepathy',
    phonetic: '/təˈlep.ə.θi/',
    partOfSpeech: 'noun',
    meaning: 'thần giao cách cảm (truyền suy nghĩ trực tiếp qua tâm trí)',
    exampleEn: 'Scientists predict that humans might communicate through telepathy in the future.',
    exampleVi: 'Các nhà khoa học dự đoán con người có thể giao tiếp qua thần giao cách cảm trong tương lai.'
  },
  {
    id: 'u10_vw_02',
    word: 'hologram',
    phonetic: '/ˈhɒl.ə.ɡræm/',
    partOfSpeech: 'noun',
    meaning: 'hình ảnh không gian ba chiều (3D hologram)',
    exampleEn: 'A 3D hologram video call makes you feel like the person is standing right in your room.',
    exampleVi: 'Cuộc gọi video hologram 3D khiến bạn cảm thấy người đó như đang đứng ngay trong phòng mình.'
  },
  {
    id: 'u10_vw_03',
    word: 'virtual reality headset',
    phonetic: '/ˈvɜː.tʃu.əl riˈæl.ə.ti ˈhed.set/',
    partOfSpeech: 'noun',
    meaning: 'kính thực tế ảo (VR headset)',
    exampleEn: 'Wearing a virtual reality headset allows students to take interactive virtual field trips.',
    exampleVi: 'Đeo kính thực tế ảo cho phép học sinh tham gia các chuyến đi thực tế ảo tương tác.'
  },
  {
    id: 'u10_vw_04',
    word: 'body language',
    phonetic: '/ˈbɒd.i ˈlæŋ.ɡwɪdʒ/',
    partOfSpeech: 'noun',
    meaning: 'ngôn ngữ cơ thể (cử chỉ tay, ánh mắt, nét mặt)',
    exampleEn: 'Maintaining polite eye contact and a gentle smile is positive body language.',
    exampleVi: 'Duy trì giao tiếp bằng mắt lịch sự và nụ cười dịu dàng là ngôn ngữ cơ thể tích cực.'
  },
  {
    id: 'u10_vw_05',
    word: 'smart translator',
    phonetic: '/smɑːt trænzˈleɪ.tər/',
    partOfSpeech: 'noun',
    meaning: 'thiết bị hoặc tai nghe dịch thuật thông minh',
    exampleEn: 'A smart translator can instantly convert foreign speech into your mother tongue.',
    exampleVi: 'Thiết bị dịch thông minh có thể chuyển đổi tức thì lời nói tiếng nước ngoài sang tiếng mẹ đẻ.'
  },
  {
    id: 'u10_vw_06',
    word: 'face-to-face',
    phonetic: '/ˌfeɪs.təˈfeɪs/',
    partOfSpeech: 'adjective / adverb',
    meaning: 'trực tiếp mặt đối mặt',
    exampleEn: 'Face-to-face communication helps build stronger emotional trust between people.',
    exampleVi: 'Giao tiếp mặt đối mặt giúp xây dựng sự tin tưởng tình cảm sâu sắc hơn giữa mọi người.'
  },
  {
    id: 'u10_vw_07',
    word: 'instant messaging',
    phonetic: '/ˌɪn.stənt ˈmes.ɪ.dʒɪŋ/',
    partOfSpeech: 'noun',
    meaning: 'nhắn tin tức thời qua ứng dụng mạng',
    exampleEn: 'Instant messaging apps allow us to chat, send photos, and share files in seconds.',
    exampleVi: 'Các ứng dụng nhắn tin tức thời cho phép chúng ta trò chuyện, gửi ảnh và chia sẻ tệp trong vài giây.'
  },
  {
    id: 'u10_vw_08',
    word: 'video conference',
    phonetic: '/ˈvɪd.i.əʊ ˌkɒn.fər.əns/',
    partOfSpeech: 'noun',
    meaning: 'hội nghị truyền hình trực tuyến',
    exampleEn: 'Our international team holds a weekly video conference to coordinate projects.',
    exampleVi: 'Đội ngũ quốc tế của chúng tôi tổ chức hội nghị truyền hình hàng tuần để điều phối các dự án.'
  },
  {
    id: 'u10_vw_09',
    word: 'social network',
    phonetic: '/ˌsəʊ.ʃəl ˈnet.wɜːk/',
    partOfSpeech: 'noun',
    meaning: 'mạng xã hội trực tuyến',
    exampleEn: 'Young people often stay in touch with friends through popular social networks.',
    exampleVi: 'Giới trẻ thường giữ liên lạc với bạn bè qua các mạng xã hội phổ biến.'
  },
  {
    id: 'u10_vw_10',
    word: 'voice message',
    phonetic: '/vɔɪs ˈmes.ɪdʒ/',
    partOfSpeech: 'noun',
    meaning: 'tin nhắn ghi âm giọng nói',
    exampleEn: 'She sent a quick voice message when she was too busy to type.',
    exampleVi: 'Cô ấy đã gửi một tin nhắn thoại nhanh khi quá bận để gõ phím.'
  },
  {
    id: 'u10_vw_11',
    word: 'non-verbal communication',
    phonetic: '/nɒn ˈvɜː.bəl kəˌmjuː.nɪˈkeɪ.ʃən/',
    partOfSpeech: 'noun',
    meaning: 'giao tiếp phi ngôn ngữ (không dùng lời nói)',
    exampleEn: 'Hand gestures and facial expressions are important forms of non-verbal communication.',
    exampleVi: 'Cử chỉ tay và nét mặt là những dạng giao tiếp phi ngôn ngữ quan trọng.'
  },
  {
    id: 'u10_vw_12',
    word: 'interact',
    phonetic: '/ˌɪn.təˈrækt/',
    partOfSpeech: 'verb',
    meaning: 'tương tác, tiếp xúc qua lại',
    exampleEn: 'Interactive touchscreens allow users to interact with 3D digital objects.',
    exampleVi: 'Màn hình cảm ứng tương tác cho phép người dùng tương tác với các vật thể kỹ thuật số 3D.'
  },
  {
    id: 'u10_vw_13',
    word: 'emoji',
    phonetic: '/ɪˈməʊ.dʒi/',
    partOfSpeech: 'noun',
    meaning: 'biểu tượng cảm xúc hình ảnh',
    exampleEn: 'Using fun emojis makes text messages more expressive and lively.',
    exampleVi: 'Sử dụng các biểu tượng cảm xúc vui nhộn giúp tin nhắn văn bản biểu cảm và sinh động hơn.'
  },
  {
    id: 'u10_vw_14',
    word: 'cyber world',
    phonetic: '/ˈsaɪ.bə wɜːld/',
    partOfSpeech: 'noun',
    meaning: 'thế giới không gian mạng, thế giới ảo',
    exampleEn: 'Spending too much time in the cyber world can cause eye strain and social isolation.',
    exampleVi: 'Dành quá nhiều thời gian trong thế giới ảo có thể gây mỏi mắt và cô lập xã hội.'
  },
  {
    id: 'u10_vw_15',
    word: 'carrier pigeon',
    phonetic: '/ˈkær.i.ər ˈpɪdʒ.ən/',
    partOfSpeech: 'noun',
    meaning: 'chim bồ câu đưa thư (thời xưa)',
    exampleEn: 'In ancient history, people used carrier pigeons to send secret letters across long distances.',
    exampleVi: 'Vào thời cổ đại, con người đã sử dụng chim bồ câu đưa thư để gửi thư mật qua khoảng cách xa.'
  },
  {
    id: 'u10_vw_16',
    word: 'snail mail',
    phonetic: '/ˈsneɪl meɪl/',
    partOfSpeech: 'noun',
    meaning: 'thư tay gửi bưu điện truyền thống (chậm như sên)',
    exampleEn: 'Traditional snail mail takes several days, while an email arrives in a fraction of a second.',
    exampleVi: 'Thư tay bưu điện truyền thống mất vài ngày, trong khi thư điện tử đến chỉ trong tích tắc.'
  },
  {
    id: 'u10_vw_17',
    word: 'screen time',
    phonetic: '/ˈskriːn taɪm/',
    partOfSpeech: 'noun',
    meaning: 'thời gian nhìn màn hình thiết bị điện tử',
    exampleEn: 'Doctors recommend limiting daily screen time to protect your eyesight.',
    exampleVi: 'Các bác sĩ khuyên nên giới hạn thời gian xem màn hình hàng ngày để bảo vệ thị lực.'
  },
  {
    id: 'u10_vw_18',
    word: 'high-speed connection',
    phonetic: '/ˌhaɪˈspiːd kəˈnek.ʃən/',
    partOfSpeech: 'noun',
    meaning: 'kết nối mạng tốc độ cao (5G, 6G, cáp quang)',
    exampleEn: 'A high-speed connection is required for smooth 4K hologram video streaming.',
    exampleVi: 'Một kết nối tốc độ cao là điều cần thiết để truyền phát video hologram 4K mượt mà.'
  },
  {
    id: 'u10_vw_19',
    word: '3D contact lenses',
    phonetic: '/ˌθriːˈdiː ˈkɒn.tækt len.zɪz/',
    partOfSpeech: 'noun',
    meaning: 'kính áp tròng 3D hiển thị thông tin ảo',
    exampleEn: 'Future 3D contact lenses will display navigation maps right before your eyes.',
    exampleVi: 'Kính áp tròng 3D tương lai sẽ hiển thị bản đồ chỉ đường ngay trước mắt bạn.'
  },
  {
    id: 'u10_vw_20',
    word: 'transmission',
    phonetic: '/trænzˈmɪʃ.ən/',
    partOfSpeech: 'noun',
    meaning: 'sự truyền phát tín hiệu, thông tin',
    exampleEn: 'Satellite technology enables instantaneous data transmission across continents.',
    exampleVi: 'Công nghệ vệ tinh cho phép truyền phát dữ liệu tức thì qua các lục địa.'
  },
  {
    id: 'u10_vw_21',
    word: 'glance',
    phonetic: '/ɡlɑːns/',
    partOfSpeech: 'noun / verb',
    meaning: 'ánh nhìn lướt qua / liếc nhìn nhanh',
    exampleEn: 'A quick glance at your smartwatch can notify you of upcoming meetings.',
    exampleVi: 'Một cái nhìn lướt qua đồng hồ thông minh có thể thông báo cho bạn về các cuộc họp sắp tới.'
  },
  {
    id: 'u10_vw_22',
    word: 'breakdown in communication',
    phonetic: '/ˈbreɪk.daʊn ɪn kəˌmjuː.nɪˈkeɪ.ʃən/',
    partOfSpeech: 'noun',
    meaning: 'sự bất đồng hoặc gián đoạn trong giao tiếp',
    exampleEn: 'Clear language helps prevent misunderstandings and breakdowns in communication.',
    exampleVi: 'Ngôn từ rõ ràng giúp ngăn ngừa hiểu lầm và sự gián đoạn trong giao tiếp.'
  },
  {
    id: 'u10_vw_23',
    word: 'digital device',
    phonetic: '/ˈdɪdʒ.ɪ.təl dɪˈvaɪs/',
    partOfSpeech: 'noun',
    meaning: 'thiết bị kỹ thuật số',
    exampleEn: 'Modern digital devices make remote learning more accessible and convenient.',
    exampleVi: 'Các thiết bị kỹ thuật số hiện đại giúp việc học từ xa dễ tiếp cận và thuận tiện hơn.'
  },
  {
    id: 'u10_vw_24',
    word: 'verbal communication',
    phonetic: '/ˈvɜː.bəl kəˌmjuː.nɪˈkeɪ.ʃən/',
    partOfSpeech: 'noun',
    meaning: 'giao tiếp bằng lời nói / ngôn từ',
    exampleEn: 'Verbal communication involves speaking clearly and choosing appropriate words.',
    exampleVi: 'Giao tiếp bằng lời nói bao gồm việc nói rõ ràng và chọn từ ngữ thích hợp.'
  },
  {
    id: 'u10_vw_25',
    word: 'wireless technology',
    phonetic: '/ˈwaɪə.ləs tekˈnɒl.ə.dʒi/',
    partOfSpeech: 'noun',
    meaning: 'công nghệ không dây',
    exampleEn: 'Wireless technology allows devices to connect without messy physical cables.',
    exampleVi: 'Công nghệ không dây cho phép các thiết bị kết nối mà không cần dây cáp rườm rà.'
  },
  {
    id: 'u10_vw_26',
    word: 'holography',
    phonetic: '/hɒlˈɒɡ.rə.fi/',
    partOfSpeech: 'noun',
    meaning: 'kỹ thuật tạo ảnh không gian 3 chiều',
    exampleEn: 'Advances in holography will revolutionize remote medical surgeries and education.',
    exampleVi: 'Những tiến bộ trong kỹ thuật ảnh 3 chiều sẽ cách mạng hóa giáo dục và phẫu thuật y tế từ xa.'
  },
  {
    id: 'u10_vw_27',
    word: 'multimedia',
    phonetic: '/ˌmʌl.tiˈmiː.di.ə/',
    partOfSpeech: 'noun / adjective',
    meaning: 'đa phương tiện (kết hợp âm thanh, hình ảnh, video)',
    exampleEn: 'Multimedia presentations make learning English far more exciting and engaging.',
    exampleVi: 'Các bài thuyết trình đa phương tiện giúp việc học tiếng Anh hào hứng và lôi cuốn hơn nhiều.'
  },
  {
    id: 'u10_vw_28',
    word: 'code of netiquette',
    phonetic: '/kəʊd əv ˈnet.ɪ.ket/',
    partOfSpeech: 'noun',
    meaning: 'quy tắc ứng xử văn minh trên mạng internet',
    exampleEn: 'Remembering netiquette means being polite and respectful in online chats and comment sections.',
    exampleVi: 'Ghi nhớ quy tắc văn hóa mạng là luôn lịch sự và tôn trọng trong các phòng chat và mục bình luận.'
  }
];

export const UNIT_10_VOCAB_POOL: Question[] = [
  {
    id: 'u10_v_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Khả năng truyền tải suy nghĩ và cảm xúc trực tiếp từ não người này sang người khác gọi là:',
    options: ['Telepathy', 'Hologram', 'Snail mail', 'Netiquette'],
    correctAnswer: 'Telepathy',
    explanation: 'Telepathy là thần giao cách cảm (truyền suy nghĩ không cần lời nói).'
  },
  {
    id: 'u10_v_02',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hình ảnh 3 chiều xuất hiện lơ lửng trong không gian chân thực như người thật gọi là:',
    options: ['Hologram', 'Paddy field', 'Emergency kit', 'Price tag'],
    correctAnswer: 'Hologram',
    explanation: 'Hologram là hình ảnh không gian 3 chiều.'
  },
  {
    id: 'u10_v_03',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Thiết bị đeo vào mắt giúp người dùng bước vào thế giới thực tế ảo là:',
    options: ['VR headset', 'Smart speaker', 'Solar panel', 'Carrier pigeon'],
    correctAnswer: 'VR headset',
    explanation: 'VR headset (Virtual Reality headset) là kính thực tế ảo.'
  },
  {
    id: 'u10_v_04',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Ánh mắt, cử chỉ tay, nét mặt và dáng điệu thuộc hình thức giao tiếp nào?',
    options: ['Body language', 'Snail mail', 'Telepathy', 'Carrier pigeon'],
    correctAnswer: 'Body language',
    explanation: 'Body language là ngôn ngữ cơ thể.'
  },
  {
    id: 'u10_v_05',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Thiết bị dịch tự động tức thì lời nói từ ngôn ngữ này sang ngôn ngữ khác là:',
    options: ['Smart translator', 'Craft kit', 'Origami kit', 'Price tag'],
    correctAnswer: 'Smart translator',
    explanation: 'Smart translator là thiết bị / máy dịch thuật thông minh.'
  },
  {
    id: 'u10_v_06',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Gặp gỡ trực tiếp mặt đối mặt ngoài đời thực được gọi là:',
    options: ['Face-to-face communication', 'Virtual communication', 'Telepathy', 'Social networking'],
    correctAnswer: 'Face-to-face communication',
    explanation: 'Face-to-face communication là giao tiếp trực tiếp mặt đối mặt.'
  },
  {
    id: 'u10_v_07',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tính năng gửi tin nhắn văn bản, hình ảnh tới người nhận ngay trong tích tắc qua mạng là:',
    options: ['Instant messaging', 'Snail mail', 'Carrier pigeon', 'Postal letter'],
    correctAnswer: 'Instant messaging',
    explanation: 'Instant messaging là nhắn tin tức thời.'
  },
  {
    id: 'u10_v_08',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hình thức họp trực tuyến nhiều người ở nhiều nơi cùng nhìn thấy nhau qua màn hình là:',
    options: ['Video conference', 'Snail mail', 'Telegram', 'Landslide'],
    correctAnswer: 'Video conference',
    explanation: 'Video conference là hội nghị truyền hình trực tuyến.'
  },
  {
    id: 'u10_v_09',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Các nền tảng trực tuyến như Facebook, Zalo, Instagram được gọi là:',
    options: ['Social networks', 'Emergency shelters', 'Specialty shops', 'Volcanic eruptions'],
    correctAnswer: 'Social networks',
    explanation: 'Social network là mạng xã hội.'
  },
  {
    id: 'u10_v_10',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Dạng tin nhắn âm thanh người gửi thu giọng nói gửi đi thay vì gõ chữ là:',
    options: ['Voice message', 'Text message', 'Hologram', 'Price tag'],
    correctAnswer: 'Voice message',
    explanation: 'Voice message là tin nhắn thoại.'
  },
  {
    id: 'u10_v_11',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Giao tiếp không sử dụng bất kỳ từ ngữ nào mà chỉ dùng ánh mắt, cử chỉ là:',
    options: ['Non-verbal communication', 'Verbal communication', 'Written communication', 'Oral speech'],
    correctAnswer: 'Non-verbal communication',
    explanation: 'Non-verbal communication là giao tiếp phi ngôn ngữ.'
  },
  {
    id: 'u10_v_12',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Động từ "interact" trong "interact with 3D digital objects" có nghĩa là:',
    options: ['Tương tác, tiếp xúc qua lại', 'Phá hủy', 'Mặc cả', 'Sơ tán'],
    correctAnswer: 'Tương tác, tiếp xúc qua lại',
    explanation: 'Interact nghĩa là tương tác, giao tiếp.'
  },
  {
    id: 'u10_v_13',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Các biểu tượng hình mặt cười, trái tim, ngón tay cái trong tin nhắn gọi là:',
    options: ['Emojis', 'Receipts', 'Shelters', 'Droughts'],
    correctAnswer: 'Emojis',
    explanation: 'Emoji là các biểu tượng cảm xúc.'
  },
  {
    id: 'u10_v_14',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cụm từ "cyber world" có nghĩa là gì?',
    options: ['Thế giới không gian mạng / thế giới ảo', 'Thế giới động vật hoang dã', 'Thế giới đại dương', 'Vùng quê nông thôn'],
    correctAnswer: 'Thế giới không gian mạng / thế giới ảo',
    explanation: 'Cyber world là thế giới mạng internet.'
  },
  {
    id: 'u10_v_15',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cách truyền thư tín thời xưa nhờ chim bay đưa thư gọi là:',
    options: ['Carrier pigeon', 'Snail mail', 'Instant messaging', 'Video call'],
    correctAnswer: 'Carrier pigeon',
    explanation: 'Carrier pigeon là chim bồ câu đưa thư.'
  },
  {
    id: 'u10_v_16',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ lóng "snail mail" trong tiếng Anh dùng để chỉ:',
    options: ['Thư tay gửi bưu điện truyền thống (chậm chạp)', 'Thư điện tử email nhanh', 'Tin nhắn khẩn cấp', 'Cuộc gọi video'],
    correctAnswer: 'Thư tay gửi bưu điện truyền thống (chậm chạp)',
    explanation: 'Snail mail là thư gửi qua đường bưu điện (ví von chậm như ốc sên).'
  },
  {
    id: 'u10_v_17',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tổng thời gian một người ngồi trước điện thoại, máy tính, TV trong ngày là:',
    options: ['Screen time', 'Bedtime', 'Break time', 'Class time'],
    correctAnswer: 'Screen time',
    explanation: 'Screen time là thời gian xem màn hình điện tử.'
  },
  {
    id: 'u10_v_18',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Công nghệ mạng không dây kết nối điện thoại, máy tính không cần dây cáp là:',
    options: ['Wireless technology', 'Snail mail', 'Nomadic life', 'Manual labor'],
    correctAnswer: 'Wireless technology',
    explanation: 'Wireless technology là công nghệ không dây (Wi-Fi, Bluetooth, 5G).'
  },
  {
    id: 'u10_vw_19_q',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Kính áp tròng trong tương lai có khả năng hiển thị bản đồ và tin nhắn gọi là:',
    options: ['3D contact lenses', 'Reading glasses', 'Sunglasses', 'Safety goggles'],
    correctAnswer: '3D contact lenses',
    explanation: '3D contact lenses là kính áp tròng 3D công nghệ cao.'
  },
  {
    id: 'u10_v_20',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ "transmission" trong "data transmission" có nghĩa là:',
    options: ['Sự truyền phát tín hiệu', 'Sự phá hủy', 'Sự ô nhiễm', 'Sự giảm giá'],
    correctAnswer: 'Sự truyền phát tín hiệu',
    explanation: 'Transmission là sự truyền tín hiệu / phát sóng.'
  },
  {
    id: 'u10_v_21',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Quy tắc ứng xử lịch sự, văn minh khi nhắn tin và bình luận trên mạng gọi là:',
    options: ['Netiquette', 'Bargaining', 'Debris', 'Extinction'],
    correctAnswer: 'Netiquette',
    explanation: 'Netiquette (network etiquette) là quy tắc ứng xử trên mạng.'
  },
  {
    id: 'u10_v_22',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chia động từ Thì Tương lai tiếp diễn: "At 8 PM tomorrow, I ______ (have) a video conference with my teacher."',
    options: ['will be having', 'have', 'had', 'am having'],
    correctAnswer: 'will be having',
    explanation: 'Thời điểm cụ thể trong tương lai (At 8 PM tomorrow) -> will be having.'
  },
  {
    id: 'u10_v_23',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn câu đúng ở thì Tương lai tiếp diễn (Future Continuous):',
    options: ['By 2050, people will be using holograms to chat.', 'By 2050, people are using holograms to chat.', 'By 2050, people used holograms to chat.', 'By 2050, people will holograms chat.'],
    correctAnswer: 'By 2050, people will be using holograms to chat.',
    explanation: 'Cấu trúc tương lai tiếp diễn: will be + V-ing (will be using).'
  },
  {
    id: 'u10_v_24',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "When I wear the VR headset, I feel like I am in a completely ______ environment."',
    options: ['virtual', 'single-use', 'nomadic', 'damaged'],
    correctAnswer: 'virtual',
    explanation: 'Virtual environment: môi trường ảo.'
  },
  {
    id: 'u10_v_25',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ trái nghĩa với "non-verbal" (phi ngôn ngữ) là:',
    options: ['Verbal', 'Virtual', 'Visual', 'Digital'],
    correctAnswer: 'Verbal',
    explanation: 'Verbal là bằng lời nói / ngôn từ.'
  },
  {
    id: 'u10_v_26',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "A high-speed internet ______ is essential for smooth hologram video calls."',
    options: ['connection', 'shelter', 'wallet', 'landslide'],
    correctAnswer: 'connection',
    explanation: 'Internet connection: kết nối mạng internet.'
  },
  {
    id: 'u10_v_27',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chia động từ: "This time next week, we ______ (attend) the technology exhibition in Tokyo."',
    options: ['will be attending', 'attended', 'are attending', 'attend'],
    correctAnswer: 'will be attending',
    explanation: 'Dấu hiệu "This time next week" dùng thì tương lai tiếp diễn (will be attending).'
  },
  {
    id: 'u10_v_28',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Đặc điểm nào KHÔNG PHẢI là ưu điểm của cuộc gọi video 3D hologram?',
    options: ['Yêu cầu không cần mạng internet', 'Tạo cảm giác chân thực như người thật', 'Hiển thị hình ảnh 3 chiều sống động', 'Tương tác từ xa mà không cần di chuyển'],
    correctAnswer: 'Yêu cầu không cần mạng internet',
    explanation: 'Hologram video call bắt buộc phải có kết nối mạng tốc độ rất cao.'
  },
  {
    id: 'u10_v_29',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ "glance" trong câu "He gave a quick glance at the notification" có nghĩa là:',
    options: ['Cái nhìn liếc nhanh', 'Bức ảnh chụp màn hình', 'Bản ghi âm', 'Món quà'],
    correctAnswer: 'Cái nhìn liếc nhanh',
    explanation: 'Glance là ánh nhìn lướt qua nhanh chóng.'
  },
  {
    id: 'u10_v_30',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Để tránh mỏi mắt và nghiện thế giới ảo, học sinh nên:',
    options: ['Balance screen time with outdoor physical activities', 'Spend 12 hours playing VR games every day', 'Never talk to friends in real life', 'Keep looking at screens in the dark'],
    correctAnswer: 'Balance screen time with outdoor physical activities',
    explanation: 'Cân bằng thời gian nhìn màn hình với các hoạt động thể chất ngoài trời là lối sống lành mạnh.'
  }
];

// ================= UNIT 11 EXTENSIVE VOCABULARY WORDS & QUESTION POOL =================
// Topic: Science and technology (Khoa học và công nghệ, phát minh, AI, robot, năng lượng tái tạo)
// Curriculum: Tiếng Anh 8 - Global Success (Kết nối tri thức với cuộc sống) - Unit 11

export const UNIT_11_VOCAB_WORDS_POOL: VocabWord[] = [
  {
    id: 'u11_vw_01',
    word: 'artificial intelligence',
    phonetic: '/ˌɑː.tɪˈfɪʃ.əl ɪnˈtel.ɪ.dʒəns/',
    partOfSpeech: 'noun',
    meaning: 'trí tuệ nhân tạo (AI)',
    exampleEn: 'Artificial intelligence helps doctors diagnose diseases with remarkable accuracy.',
    exampleVi: 'Trí tuệ nhân tạo giúp các bác sĩ chẩn đoán bệnh tật với độ chính xác ấn tượng.'
  },
  {
    id: 'u11_vw_02',
    word: 'humanoid robot',
    phonetic: '/ˈhjuː.mə.nɔɪd ˈrəʊ.bɒt/',
    partOfSpeech: 'noun',
    meaning: 'robot hình người (có tay chân, nét mặt giống người)',
    exampleEn: 'Humanoid robots can assist elderly people and perform complex housework.',
    exampleVi: 'Robot hình người có thể hỗ trợ người cao tuổi và làm các việc nhà phức tạp.'
  },
  {
    id: 'u11_vw_03',
    word: 'invention',
    phonetic: '/ɪnˈven.ʃən/',
    partOfSpeech: 'noun',
    meaning: 'phát minh, sáng chế khoa học',
    exampleEn: 'The electric light bulb was a revolutionary invention by Thomas Edison.',
    exampleVi: 'Bóng đèn điện là một phát minh mang tính cách mạng của Thomas Edison.'
  },
  {
    id: 'u11_vw_04',
    word: 'laboratory',
    phonetic: '/ləˈbɒr.ə.tər.i/',
    partOfSpeech: 'noun',
    meaning: 'phòng thí nghiệm khoa học',
    exampleEn: 'Scientists conduct experiments carefully inside modern laboratories.',
    exampleVi: 'Các nhà khoa học tiến hành thí nghiệm cẩn thận bên trong các phòng thí nghiệm hiện đại.'
  },
  {
    id: 'u11_vw_05',
    word: 'solar energy',
    phonetic: '/ˈsəʊ.lər ˈen.ə.dʒi/',
    partOfSpeech: 'noun',
    meaning: 'năng lượng mặt trời (năng lượng sạch)',
    exampleEn: 'Installing solar panels on rooftops harnesses clean solar energy for homes.',
    exampleVi: 'Lắp đặt các tấm pin mặt trời trên mái nhà khai thác năng lượng mặt trời sạch cho gia đình.'
  },
  {
    id: 'u11_vw_06',
    word: 'biotechnology',
    phonetic: '/ˌbaɪ.əʊ.tekˈnɒl.ə.dʒi/',
    partOfSpeech: 'noun',
    meaning: 'công nghệ sinh học',
    exampleEn: 'Biotechnology is used to develop pest-resistant crops and new vaccines.',
    exampleVi: 'Công nghệ sinh học được sử dụng để phát triển cây trồng kháng sâu bệnh và vắc-xin mới.'
  },
  {
    id: 'u11_vw_07',
    word: 'nanotechnology',
    phonetic: '/ˌnæn.əʊ.tekˈnɒl.ə.dʒi/',
    partOfSpeech: 'noun',
    meaning: 'công nghệ nano (ở quy mô siêu vi phân tử)',
    exampleEn: 'Nanotechnology creates microscopic materials that can deliver medicine inside cells.',
    exampleVi: 'Công nghệ nano tạo ra các vật liệu siêu vi có thể đưa thuốc vào bên trong tế bào.'
  },
  {
    id: 'u11_vw_08',
    word: 'breakthrough',
    phonetic: '/ˈbreɪk.θruː/',
    partOfSpeech: 'noun',
    meaning: 'bước đột phá quan trọng trong nghiên cứu',
    exampleEn: 'The discovery of penicillin was a major breakthrough in modern medicine.',
    exampleVi: 'Việc phát hiện ra penicillin là một bước đột phá lớn trong y học hiện đại.'
  },
  {
    id: 'u11_vw_09',
    word: '3D printing',
    phonetic: '/ˌθriːˈdiː ˈprɪn.tɪŋ/',
    partOfSpeech: 'noun',
    meaning: 'công nghệ in không gian ba chiều',
    exampleEn: 'Doctors use 3D printing to manufacture artificial bone prosthetics and organs.',
    exampleVi: 'Các bác sĩ sử dụng công nghệ in 3D để sản xuất các bộ phận giả và xương nhân tạo.'
  },
  {
    id: 'u11_vw_10',
    word: 'driverless car',
    phonetic: '/ˌdraɪ.və.ləs ˈkɑːr/',
    partOfSpeech: 'noun',
    meaning: 'xe tự lái / xe tự hành',
    exampleEn: 'Driverless cars utilize sensors and smart cameras to navigate roads safely.',
    exampleVi: 'Xe tự lái sử dụng cảm biến và camera thông minh để lưu thông trên đường an toàn.'
  },
  {
    id: 'u11_vw_11',
    word: 'cure',
    phonetic: '/kjʊər/',
    partOfSpeech: 'noun / verb',
    meaning: 'phương thuốc chữa bệnh / chữa khỏi',
    exampleEn: 'Researchers are working tirelessly to find an effective cure for cancer.',
    exampleVi: 'Các nhà nghiên cứu đang làm việc không mệt mỏi để tìm ra phương thuốc chữa ung thư hiệu quả.'
  },
  {
    id: 'u11_vw_12',
    word: 'epidemic',
    phonetic: '/ˌep.ɪˈdem.ɪk/',
    partOfSpeech: 'noun',
    meaning: 'dịch bệnh truyền nhiễm',
    exampleEn: 'Scientists rapidly created vaccines to contain the dangerous epidemic.',
    exampleVi: 'Các nhà khoa học đã nhanh chóng tạo ra vắc-xin để ngăn chặn dịch bệnh nguy hiểm.'
  },
  {
    id: 'u11_vw_13',
    word: 'renewable energy',
    phonetic: '/rɪˈnjuː.ə.bəl ˈen.ə.dʒi/',
    partOfSpeech: 'noun',
    meaning: 'năng lượng tái tạo (gió, mặt trời, thủy triều)',
    exampleEn: 'Switching to renewable energy reduces carbon emissions and protects our planet.',
    exampleVi: 'Chuyển sang năng lượng tái tạo giúp giảm phát thải carbon và bảo vệ hành tinh của chúng ta.'
  },
  {
    id: 'u11_vw_14',
    word: 'space station',
    phonetic: '/ˈspeɪs ˌsteɪ.ʃən/',
    partOfSpeech: 'noun',
    meaning: 'trạm không gian vũ trụ',
    exampleEn: 'Astronauts live and carry out experiments aboard the International Space Station.',
    exampleVi: 'Các phi hành gia sinh sống và thực hiện các thí nghiệm trên Trạm vũ trụ quốc tế.'
  },
  {
    id: 'u11_vw_15',
    word: 'satellite',
    phonetic: '/ˈsæt.əl.aɪt/',
    partOfSpeech: 'noun',
    meaning: 'vệ tinh nhân tạo',
    exampleEn: 'Weather satellites monitor cloud movements and warn us of incoming typhoons.',
    exampleVi: 'Các vệ tinh thời tiết theo dõi sự di chuyển của mây và cảnh báo chúng ta về bão sắp tới.'
  },
  {
    id: 'u11_vw_16',
    word: 'automated',
    phonetic: '/ˈɔː.tə.meɪ.tɪd/',
    partOfSpeech: 'adjective',
    meaning: 'tự động hóa (vận hành bằng máy móc)',
    exampleEn: 'The modern factory operates with fully automated robotic assembly lines.',
    exampleVi: 'Nhà máy hiện đại vận hành với các dây chuyền lắp ráp bằng robot hoàn toàn tự động.'
  },
  {
    id: 'u11_vw_17',
    word: 'virtual assistant',
    phonetic: '/ˈvɜː.tʃu.əl əˈsɪs.tənt/',
    partOfSpeech: 'noun',
    meaning: 'trợ lý ảo thông minh (như Siri, Alexa, Google Assistant)',
    exampleEn: 'You can ask your virtual assistant to set alarms and play study music.',
    exampleVi: 'Bạn có thể yêu cầu trợ lý ảo đặt báo thức và phát nhạc học tập.'
  },
  {
    id: 'u11_vw_18',
    word: 'inventor',
    phonetic: '/ɪnˈven.tər/',
    partOfSpeech: 'noun',
    meaning: 'nhà phát minh, người sáng chế',
    exampleEn: 'Alexander Graham Bell was the Scottish inventor of the telephone.',
    exampleVi: 'Alexander Graham Bell là nhà phát minh người Scotland sáng chế ra điện thoại.'
  },
  {
    id: 'u11_vw_19',
    word: 'microchip',
    phonetic: '/ˈmaɪ.krəʊ.tʃɪp/',
    partOfSpeech: 'noun',
    meaning: 'vi mạch điện tử siêu nhỏ',
    exampleEn: 'Tiny silicon microchips power everything from smartphones to spacecraft.',
    exampleVi: 'Những vi mạch silicon siêu nhỏ cung cấp sức mạnh cho mọi thứ từ điện thoại đến tàu vũ trụ.'
  },
  {
    id: 'u11_vw_20',
    word: 'outer space',
    phonetic: '/ˌaʊ.tə ˈspeɪs/',
    partOfSpeech: 'noun',
    meaning: 'không gian vũ trụ ngoài Trái Đất',
    exampleEn: 'Space telescopes capture breathtaking images of distant galaxies in outer space.',
    exampleVi: 'Kính viễn vọng không gian chụp những hình ảnh ngoạn mục về các thiên hà xa xôi ngoài vũ trụ.'
  },
  {
    id: 'u11_vw_21',
    word: 'fossil fuel',
    phonetic: '/ˈfɒs.əl ˌfjuː.əl/',
    partOfSpeech: 'noun',
    meaning: 'nhiên liệu hóa thạch (than đá, dầu mỏ, khí đốt)',
    exampleEn: 'Burning fossil fuels causes heavy air pollution and global warming.',
    exampleVi: 'Đốt nhiên liệu hóa thạch gây ô nhiễm không khí nặng nề và hiện tượng nóng lên toàn cầu.'
  },
  {
    id: 'u11_vw_22',
    word: 'telecommunication',
    phonetic: '/ˌtel.ɪ.kəˌmjuː.nɪˈkeɪ.ʃən/',
    partOfSpeech: 'noun',
    meaning: 'ngành viễn thông, truyền thông từ xa',
    exampleEn: 'Advances in telecommunication keep people connected across different time zones.',
    exampleVi: 'Các tiến bộ trong ngành viễn thông giúp mọi người kết nối qua các múi giờ khác nhau.'
  },
  {
    id: 'u11_vw_23',
    word: 'digital device',
    phonetic: '/ˈdɪdʒ.ɪ.təl dɪˈvaɪs/',
    partOfSpeech: 'noun',
    meaning: 'thiết bị kỹ thuật số',
    exampleEn: 'Tablets, laptops, and smartwatches are popular digital devices.',
    exampleVi: 'Máy tính bảng, máy tính xách tay và đồng hồ thông minh là các thiết bị kỹ thuật số phổ biến.'
  },
  {
    id: 'u11_vw_24',
    word: 'robotic engineer',
    phonetic: '/rəʊˈbɒt.ɪk ˌen.dʒɪˈnɪər/',
    partOfSpeech: 'noun',
    meaning: 'kỹ sư chế tạo và lập trình robot',
    exampleEn: 'She dreams of becoming a robotic engineer to design medical rescue robots.',
    exampleVi: 'Cô ấy mơ ước trở thành kỹ sư robot để thiết kế các robot cứu hộ y tế.'
  },
  {
    id: 'u11_vw_25',
    word: 'flying car',
    phonetic: '/ˈflaɪ.ɪŋ kɑːr/',
    partOfSpeech: 'noun',
    meaning: 'xe bay (phương tiện giao thông tương lai)',
    exampleEn: 'Flying cars could help solve urban traffic congestion in future mega-cities.',
    exampleVi: 'Xe bay có thể giúp giải quyết tình trạng ùn tắc giao thông đô thị ở các siêu đô thị tương lai.'
  },
  {
    id: 'u11_vw_26',
    word: 'smart home',
    phonetic: '/smɑːt həʊm/',
    partOfSpeech: 'noun',
    meaning: 'ngôi nhà thông minh (điều khiển tự động qua cảm biến/app)',
    exampleEn: 'In a smart home, lights and temperature turn on and off automatically.',
    exampleVi: 'Trong một ngôi nhà thông minh, đèn và nhiệt độ tự động bật tắt.'
  },
  {
    id: 'u11_vw_27',
    word: 'solar panel',
    phonetic: '/ˈsəʊ.lə ˌpæn.əl/',
    partOfSpeech: 'noun',
    meaning: 'tấm pin năng lượng mặt trời',
    exampleEn: 'Solar panels convert direct sunlight into usable electrical energy.',
    exampleVi: 'Các tấm pin mặt trời chuyển đổi ánh sáng mặt trời trực tiếp thành năng lượng điện có thể sử dụng.'
  },
  {
    id: 'u11_vw_28',
    word: 'scientific discovery',
    phonetic: '/ˌsaɪənˈtɪf.ɪk dɪˈskʌv.ər.i/',
    partOfSpeech: 'noun',
    meaning: 'phát hiện khoa học mới',
    exampleEn: 'Every scientific discovery deepens our understanding of nature and the universe.',
    exampleVi: 'Mỗi phát hiện khoa học làm sâu sắc thêm hiểu biết của chúng ta về tự nhiên và vũ trụ.'
  }
];

export const UNIT_11_VOCAB_POOL: Question[] = [
  {
    id: 'u11_v_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ viết tắt "AI" là chữ viết tắt của thuật ngữ khoa học nào?',
    options: ['Artificial Intelligence', 'Automatic Internet', 'Aviation Industry', 'Applied Instrument'],
    correctAnswer: 'Artificial Intelligence',
    explanation: 'AI = Artificial Intelligence (Trí tuệ nhân tạo).'
  },
  {
    id: 'u11_v_02',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Robot có hình dáng, tay chân và khuôn mặt giống như con người được gọi là:',
    options: ['Humanoid robot', 'Solar panel', 'Carrier pigeon', 'Paddy field'],
    correctAnswer: 'Humanoid robot',
    explanation: 'Humanoid robot là robot hình người.'
  },
  {
    id: 'u11_v_03',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Căn phòng chuyên dụng nơi các nhà khoa học làm thí nghiệm và nghiên cứu là:',
    options: ['Laboratory', 'Convenience store', 'Terraced field', 'Open-air market'],
    correctAnswer: 'Laboratory',
    explanation: 'Laboratory (thường gọi tắt là lab) là phòng thí nghiệm khoa học.'
  },
  {
    id: 'u11_v_04',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Nguồn năng lượng sạch thu được từ ánh sáng và bức xạ mặt trời là:',
    options: ['Solar energy', 'Fossil fuel', 'Coal power', 'Plastic waste'],
    correctAnswer: 'Solar energy',
    explanation: 'Solar energy là năng lượng mặt trời.'
  },
  {
    id: 'u11_v_05',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Ngành công nghệ ứng dụng sinh vật sống và tế bào để tạo ra thuốc và giống cây mới là:',
    options: ['Biotechnology', 'Archaeology', 'Astrology', 'Nomadic agriculture'],
    correctAnswer: 'Biotechnology',
    explanation: 'Biotechnology là công nghệ sinh học.'
  },
  {
    id: 'u11_v_06',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Công nghệ chế tạo các vật liệu và hạt ở kích thước siêu nhỏ mức nguyên tử là:',
    options: ['Nanotechnology', 'Snail mail', 'Origami kit', 'Tsunami'],
    correctAnswer: 'Nanotechnology',
    explanation: 'Nanotechnology là công nghệ nano.'
  },
  {
    id: 'u11_v_07',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Thuật ngữ "breakthrough" trong nghiên cứu khoa học có nghĩa là:',
    options: ['Bước đột phá quan trọng', 'Sự cố mất điện', 'Thảm họa thiên nhiên', 'Món đồ thủ công'],
    correctAnswer: 'Bước đột phá quan trọng',
    explanation: 'Breakthrough là bước đột phá lớn mang lại tiến bộ khoa học.'
  },
  {
    id: 'u11_v_08',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Công nghệ tạo ra các vật thể 3 chiều bằng cách đắp từng lớp vật liệu gọi là:',
    options: ['3D printing', 'Snail mail', 'Telepathy', 'Carrier pigeon'],
    correctAnswer: '3D printing',
    explanation: '3D printing là công nghệ in 3D.'
  },
  {
    id: 'u11_v_09',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Ô tô thông minh có thể tự lái an toàn trên đường mà không cần tài xế là:',
    options: ['Driverless car', 'Wooden cart', 'Handmade boat', 'Bicycle'],
    correctAnswer: 'Driverless car',
    explanation: 'Driverless car (autonomous vehicle) là xe tự lái không người lái.'
  },
  {
    id: 'u11_v_10',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ "cure" trong cụm "find a cure for the disease" có nghĩa là:',
    options: ['Phương thuốc chữa trị khỏi bệnh', 'Bản đồ chỉ đường', 'Cái nhìn thoáng qua', 'Tấm pin mặt trời'],
    correctAnswer: 'Phương thuốc chữa trị khỏi bệnh',
    explanation: 'Cure là phương thuốc chữa trị / chữa khỏi bệnh.'
  },
  {
    id: 'u11_v_11',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Một căn bệnh truyền nhiễm lây lan nhanh chóng cho số lượng lớn người trong cộng đồng là:',
    options: ['Epidemic', 'Invention', 'Laboratory', 'Solar panel'],
    correctAnswer: 'Epidemic',
    explanation: 'Epidemic là dịch bệnh truyền nhiễm.'
  },
  {
    id: 'u11_v_12',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Nguồn năng lượng có thể tự tái sinh liên tục như gió, mặt trời, sóng biển gọi là:',
    options: ['Renewable energy', 'Fossil fuel', 'Coal energy', 'Oil resource'],
    correctAnswer: 'Renewable energy',
    explanation: 'Renewable energy là năng lượng tái tạo.'
  },
  {
    id: 'u11_v_13',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Trạm nghiên cứu vũ trụ quay quanh Trái Đất nơi các phi hành gia làm việc gọi là:',
    options: ['Space station', 'Convenience store', 'Temporary shelter', 'Open-air market'],
    correctAnswer: 'Space station',
    explanation: 'Space station là trạm không gian vũ trụ (như ISS).'
  },
  {
    id: 'u11_v_14',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Thiết bị nhân tạo được phóng vào quỹ đạo vũ trụ để thu phát sóng và dự báo thời tiết là:',
    options: ['Satellite', 'Microchip', 'Submarine', 'Carrier pigeon'],
    correctAnswer: 'Satellite',
    explanation: 'Satellite là vệ tinh nhân tạo.'
  },
  {
    id: 'u11_v_15',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Dây chuyền sản xuất vận hành hoàn toàn bằng máy móc tự động được gọi là:',
    options: ['Automated assembly line', 'Manual craft line', 'Snail mail system', 'Nomadic farming'],
    correctAnswer: 'Automated assembly line',
    explanation: 'Automated là tự động hóa.'
  },
  {
    id: 'u11_v_16',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Trợ lý phần mềm thông minh tương tác bằng giọng nói như Siri, Google Assistant gọi là:',
    options: ['Virtual assistant', 'Shopaholic', 'Cashier', 'Rescue worker'],
    correctAnswer: 'Virtual assistant',
    explanation: 'Virtual assistant là trợ lý ảo thông minh.'
  },
  {
    id: 'u11_v_17',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Người sáng tạo ra một công cụ, thiết bị hoặc quy trình hoàn toàn mới chưa từng có gọi là:',
    options: ['Inventor', 'Cashier', 'Customer', 'Driver'],
    correctAnswer: 'Inventor',
    explanation: 'Inventor là nhà phát minh / nhà sáng chế.'
  },
  {
    id: 'u11_v_18',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Mạch điện tử siêu nhỏ làm bằng silicon nằm trong điện thoại và máy tính là:',
    options: ['Microchip', 'Postcard', 'First-aid kit', 'Craft kit'],
    correctAnswer: 'Microchip',
    explanation: 'Microchip là vi mạch điện tử siêu nhỏ.'
  },
  {
    id: 'u11_v_19',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Không gian bao la nằm bên ngoài bầu khí quyển Trái Đất được gọi là:',
    options: ['Outer space', 'Undersea canyon', 'Rural village', 'Open market'],
    correctAnswer: 'Outer space',
    explanation: 'Outer space là không gian vũ trụ ngoài Trái Đất.'
  },
  {
    id: 'u11_v_20',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Than đá, dầu mỏ và khí tự nhiên được gọi chung là:',
    options: ['Fossil fuels', 'Renewable energies', 'Solar rays', 'Bio-crops'],
    correctAnswer: 'Fossil fuels',
    explanation: 'Fossil fuels là các loại nhiên liệu hóa thạch.'
  },
  {
    id: 'u11_v_21',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chuyển sang câu gián tiếp: Nam said: "I want to invent a cleaning robot." -> Nam said that ______ a cleaning robot.',
    options: ['he wanted to invent', 'he wants to invent', 'I wanted to invent', 'he will invent'],
    correctAnswer: 'he wanted to invent',
    explanation: 'Lùi thì Hiện tại đơn (want) -> Quá khứ đơn (wanted), đổi "I" thành "he".'
  },
  {
    id: 'u11_v_22',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chuyển sang câu gián tiếp: The teacher said: "Technology is changing the world." -> The teacher said that technology ______ the world.',
    options: ['was changing', 'is changing', 'changed', 'will change'],
    correctAnswer: 'was changing',
    explanation: 'Hiện tại tiếp diễn (is changing) lùi thành Quá khứ tiếp diễn (was changing).'
  },
  {
    id: 'u11_v_23',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Trong câu gián tiếp, từ "will" được lùi thì thành:',
    options: ['would', 'shall', 'can', 'was'],
    correctAnswer: 'would',
    explanation: 'Will -> Would trong câu gián tiếp (Reported Speech).'
  },
  {
    id: 'u11_v_24',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Trong câu gián tiếp, từ "today" được chuyển đổi thành:',
    options: ['that day', 'yesterday', 'the next day', 'now'],
    correctAnswer: 'that day',
    explanation: 'Today chuyển thành that day trong câu gián tiếp.'
  },
  {
    id: 'u11_v_25',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Ngôi nhà có hệ thống đèn chiếu sáng, điều hòa và an ninh kết nối internet tự động là:',
    options: ['Smart home', 'Communal stilt house', 'Nomadic tent', 'Open-air market'],
    correctAnswer: 'Smart home',
    explanation: 'Smart home là ngôi nhà thông minh.'
  },
  {
    id: 'u11_v_26',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tấm thiết bị gắn trên mái nhà hấp thụ ánh nắng để tạo ra dòng điện là:',
    options: ['Solar panel', 'Microchip', 'Rain gauge', 'Shopping cart'],
    correctAnswer: 'Solar panel',
    explanation: 'Solar panel là tấm pin năng lượng mặt trời.'
  },
  {
    id: 'u11_v_27',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn từ phù hợp: "Thomas Edison was a great ______ who invented the electric light bulb."',
    options: ['inventor', 'nomad', 'shopaholic', 'carrier'],
    correctAnswer: 'inventor',
    explanation: 'Inventor là nhà phát minh (danh từ chỉ người).'
  },
  {
    id: 'u11_v_28',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Kỹ sư chuyên thiết kế, chế tạo và lập trình robot phục vụ đời sống gọi là:',
    options: ['Robotic engineer', 'Tour guide', 'Fashion model', 'Cashier'],
    correctAnswer: 'Robotic engineer',
    explanation: 'Robotic engineer là kỹ sư robot.'
  },
  {
    id: 'u11_v_29',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Phương tiện bay cá nhân trong tương lai giúp con người di chuyển trên không là:',
    options: ['Flying car', 'Canoe', 'Bullock cart', 'Steam train'],
    correctAnswer: 'Flying car',
    explanation: 'Flying car là xe bay.'
  },
  {
    id: 'u11_v_30',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Phát biểu nào sau đây đúng về lợi ích của Trí tuệ nhân tạo (AI)?',
    options: [
      'Nâng cao hiệu quả chẩn đoán y tế và xử lý dữ liệu phức tạp',
      'Làm ô nhiễm nguồn nước sạch',
      'Gây ra động đất và sóng thần',
      'Tăng giá hàng hóa trong siêu thị'
    ],
    correctAnswer: 'Nâng cao hiệu quả chẩn đoán y tế và xử lý dữ liệu phức tạp',
    explanation: 'AI mang lại nhiều ứng dụng to lớn trong y tế, giáo dục và khoa học kỹ thuật.'
  }
];

// ================= UNIT 12 EXTENSIVE VOCABULARY WORDS & QUESTION POOL =================
// Topic: Life on other planets (Sự sống ngoài Trái Đất, khám phá vũ trụ, hệ Mặt Trời, phi hành gia)
// Curriculum: Tiếng Anh 8 - Global Success (Kết nối tri thức với cuộc sống) - Unit 12

export const UNIT_12_VOCAB_WORDS_POOL: VocabWord[] = [
  {
    id: 'u12_vw_01',
    word: 'alien',
    phonetic: '/ˈeɪ.li.ən/',
    partOfSpeech: 'noun',
    meaning: 'người ngoài hành tinh / sinh vật ngoài Trái Đất',
    exampleEn: 'Many sci-fi movies depict aliens with advanced technologies visiting Earth.',
    exampleVi: 'Nhiều bộ phim khoa học viễn tưởng miêu tả người ngoài hành tinh với công nghệ tối tân đến thăm Trái Đất.'
  },
  {
    id: 'u12_vw_02',
    word: 'UFO',
    phonetic: '/ˌjuː.efˈəʊ/',
    partOfSpeech: 'noun',
    meaning: 'vật thể bay không xác định (đĩa bay)',
    exampleEn: 'Several eyewitnesses claimed they spotted a glowing UFO flying above the mountains.',
    exampleVi: 'Vài nhân chứng khẳng định họ đã nhìn thấy một đĩa bay UFO phát sáng bay trên núi.'
  },
  {
    id: 'u12_vw_03',
    word: 'spacecraft',
    phonetic: '/ˈspeɪs.krɑːft/',
    partOfSpeech: 'noun',
    meaning: 'tàu vũ trụ, phi thuyền không gian',
    exampleEn: 'The unmanned spacecraft successfully landed on Mars to collect rock samples.',
    exampleVi: 'Tàu vũ trụ không người lái đã hạ cánh thành công lên sao Hỏa để thu thập mẫu đá.'
  },
  {
    id: 'u12_vw_04',
    word: 'solar system',
    phonetic: '/ˈsəʊ.lər ˌsɪs.təm/',
    partOfSpeech: 'noun',
    meaning: 'hệ Mặt Trời (gồm Mặt Trời và 8 hành tinh)',
    exampleEn: 'There are eight main planets orbiting the Sun in our solar system.',
    exampleVi: 'Có tám hành tinh chính quay quanh Mặt Trời trong hệ Mặt Trời của chúng ta.'
  },
  {
    id: 'u12_vw_05',
    word: 'telescope',
    phonetic: '/ˈtel.ɪ.skəʊp/',
    partOfSpeech: 'noun',
    meaning: 'kính thiên văn quan sát vũ trụ',
    exampleEn: 'Astronomers use powerful space telescopes to discover distant stars and galaxies.',
    exampleVi: 'Các nhà thiên văn học sử dụng kính thiên văn vũ trụ công suất lớn để khám phá các vì sao và thiên hà xa xôi.'
  },
  {
    id: 'u12_vw_06',
    word: 'astronaut',
    phonetic: '/ˈæs.trə.nɔːt/',
    partOfSpeech: 'noun',
    meaning: 'phi hành gia (người du hành vào vũ trụ)',
    exampleEn: 'Astronauts undergo rigorous physical training before flying into space.',
    exampleVi: 'Các phi hành gia trải qua quá trình huấn luyện thể lực nghiêm ngặt trước khi bay vào không gian.'
  },
  {
    id: 'u12_vw_07',
    word: 'galaxy',
    phonetic: '/ˈɡæl.ək.si/',
    partOfSpeech: 'noun',
    meaning: 'thiên hà (tập hợp hàng tỷ vì sao)',
    exampleEn: 'The Milky Way is the vast galaxy that contains our solar system.',
    exampleVi: 'Dải Ngân Hà là thiên hà bao la chứa hệ Mặt Trời của chúng ta.'
  },
  {
    id: 'u12_vw_08',
    word: 'weightless',
    phonetic: '/ˈweɪt.ləs/',
    partOfSpeech: 'adjective',
    meaning: 'không trọng lượng, lơ lửng trong không gian',
    exampleEn: 'Astronauts float effortlessly because they are completely weightless inside the space station.',
    exampleVi: 'Các phi hành gia lอย lơ lửng nhẹ nhàng vì họ hoàn toàn không có trọng lượng bên trong trạm vũ trụ.'
  },
  {
    id: 'u12_vw_09',
    word: 'gravity',
    phonetic: '/ˈɡræv.ə.ti/',
    partOfSpeech: 'noun',
    meaning: 'trọng lực, lực hút của Trái Đất/hành tinh',
    exampleEn: 'The Moon has much weaker surface gravity than Earth.',
    exampleVi: 'Mặt Trăng có lực hấp dẫn bề mặt yếu hơn nhiều so với Trái Đất.'
  },
  {
    id: 'u12_vw_10',
    word: 'habitable',
    phonetic: '/ˈhæb.ɪ.tə.bəl/',
    partOfSpeech: 'adjective',
    meaning: 'có thể sinh sống được (có nước, oxy, nhiệt độ phù hợp)',
    exampleEn: 'Scientists are searching for habitable exoplanets that have liquid water and breathable air.',
    exampleVi: 'Các nhà khoa học đang tìm kiếm các ngoại hành tinh có thể sinh sống được với nước lỏng và không khí thở được.'
  },
  {
    id: 'u12_vw_11',
    word: 'crater',
    phonetic: '/ˈkreɪ.tər/',
    partOfSpeech: 'noun',
    meaning: 'hố va chạm thiên thạch / miệng núi lửa',
    exampleEn: 'The surface of the Moon is covered with thousands of impact craters.',
    exampleVi: 'Bề mặt của Mặt Trăng bị bao phủ bởi hàng nghìn hố va chạm thiên thạch.'
  },
  {
    id: 'u12_vw_12',
    word: 'spacesuit',
    phonetic: '/ˈspeɪs.suːt/',
    partOfSpeech: 'noun',
    meaning: 'bộ đồ du hành vũ trụ',
    exampleEn: 'A spacesuit provides oxygen and shields astronauts from extreme cosmic temperatures.',
    exampleVi: 'Bộ đồ du hành vũ trụ cung cấp oxy và bảo vệ phi hành gia khỏi nhiệt độ vũ trụ khắc nghiệt.'
  },
  {
    id: 'u12_vw_13',
    word: 'orbit',
    phonetic: '/ˈɔː.bɪt/',
    partOfSpeech: 'noun / verb',
    meaning: 'quỹ đạo / quay quanh quỹ đạo',
    exampleEn: 'The Earth takes 365 days to complete one full orbit around the Sun.',
    exampleVi: 'Trái Đất mất 365 ngày để hoàn thành một vòng quỹ đạo trọn vẹn quanh Mặt Trời.'
  },
  {
    id: 'u12_vw_14',
    word: 'extraterrestrial',
    phonetic: '/ˌek.strə.təˈres.tri.əl/',
    partOfSpeech: 'adjective / noun',
    meaning: 'ngoài Trái Đất / sinh vật ngoài hành tinh',
    exampleEn: 'Astronomers listen for extraterrestrial radio signals from distant stars.',
    exampleVi: 'Các nhà thiên văn học lắng nghe các tín hiệu vô tuyến ngoài Trái Đất từ những vì sao xa xôi.'
  },
  {
    id: 'u12_vw_15',
    word: 'atmosphere',
    phonetic: '/ˈæt.məs.fɪər/',
    partOfSpeech: 'noun',
    meaning: 'bầu khí quyển',
    exampleEn: 'The thick atmosphere on Mars consists mostly of carbon dioxide.',
    exampleVi: 'Bầu khí quyển mỏng trên sao Hỏa chủ yếu bao gồm khí carbon dioxide.'
  },
  {
    id: 'u12_vw_16',
    word: 'rover',
    phonetic: '/ˈrəʊ.vər/',
    partOfSpeech: 'noun',
    meaning: 'xe tự hành thám hiểm không gian',
    exampleEn: 'The Mars rover explores dusty valleys and analyses soil chemistry.',
    exampleVi: 'Xe tự hành thám hiểm sao Hỏa khám phá các thung lũng bụi bặm và phân tích hóa học đất.'
  },
  {
    id: 'u12_vw_17',
    word: 'oxygen tank',
    phonetic: '/ˈɒk.sɪ.dʒən tæŋk/',
    partOfSpeech: 'noun',
    meaning: 'bình chứa dưỡng khí oxy',
    exampleEn: 'Astronauts carry an oxygen tank on spacewalks outside the craft.',
    exampleVi: 'Các phi hành gia mang bình dưỡng khí oxy khi đi bộ ngoài không gian.'
  },
  {
    id: 'u12_vw_18',
    word: 'universe',
    phonetic: '/ˈjuː.nɪ.vɜːs/',
    partOfSpeech: 'noun',
    meaning: 'vũ trụ bao la',
    exampleEn: 'The universe contains billions of galaxies, each with billions of shining stars.',
    exampleVi: 'Vũ trụ chứa hàng tỷ thiên hà, mỗi thiên hà lại có hàng tỷ vì sao tỏa sáng.'
  },
  {
    id: 'u12_vw_19',
    word: 'launch',
    phonetic: '/lɔːntʃ/',
    partOfSpeech: 'verb / noun',
    meaning: 'phóng tàu vũ trụ / vụ phóng tên lửa',
    exampleEn: 'Thousands of spectators gathered to watch the launch of the moon rocket.',
    exampleVi: 'Hàng nghìn khán giả đã tập trung để theo dõi vụ phóng tên lửa lên Mặt Trăng.'
  },
  {
    id: 'u12_vw_20',
    word: 'surface',
    phonetic: '/ˈsɜː.fɪs/',
    partOfSpeech: 'noun',
    meaning: 'bề mặt hành tinh',
    exampleEn: 'The surface of Venus is extremely hot with crushing atmospheric pressure.',
    exampleVi: 'Bề mặt của sao Kim vô cùng nóng với áp suất khí quyển đè nén nghẹt thở.'
  },
  {
    id: 'u12_vw_21',
    word: 'Milky Way',
    phonetic: '/ˌmɪl.ki ˈweɪ/',
    partOfSpeech: 'noun',
    meaning: 'dải Ngân Hà (thiên hà của chúng ta)',
    exampleEn: 'On a clear summer night, you can see the glowing band of the Milky Way.',
    exampleVi: 'Vào một đêm hè quang đãng, bạn có thể nhìn thấy dải sáng của Ngân Hà.'
  },
  {
    id: 'u12_vw_22',
    word: 'trace of water',
    phonetic: '/treɪs əv ˈwɔː.tər/',
    partOfSpeech: 'noun',
    meaning: 'dấu vết của nguồn nước (dấu hiệu sự sống)',
    exampleEn: 'Finding traces of underground ice on Mars suggests life might have existed.',
    exampleVi: 'Tìm thấy dấu vết băng ngầm trên sao Hỏa gợi ý sự sống có thể từng tồn tại.'
  },
  {
    id: 'u12_vw_23',
    word: 'space exploration',
    phonetic: '/ˈspeɪs ˌek.spləˈreɪ.ʃən/',
    partOfSpeech: 'noun',
    meaning: 'sự thám hiểm không gian vũ trụ',
    exampleEn: 'Space exploration inspires scientific innovations and unites nations.',
    exampleVi: 'Thám hiểm vũ trụ truyền cảm hứng cho các đổi mới khoa học và gắn kết các quốc gia.'
  },
  {
    id: 'u12_vw_24',
    word: 'space probe',
    phonetic: '/ˈspeɪs prəʊb/',
    partOfSpeech: 'noun',
    meaning: 'tàu thăm dò vũ trụ không người lái',
    exampleEn: 'The space probe sent back high-resolution photos of Jupiter and its moons.',
    exampleVi: 'Tàu thăm dò vũ trụ đã gửi về những bức ảnh độ phân giải cao của sao Mộc và các mặt trăng của nó.'
  },
  {
    id: 'u12_vw_25',
    word: 'planet',
    phonetic: '/ˈplæn.ɪt/',
    partOfSpeech: 'noun',
    meaning: 'hành tinh',
    exampleEn: 'Mars is often called the Red Planet because of iron oxide on its surface.',
    exampleVi: 'Sao Hỏa thường được gọi là Hành tinh Đỏ vì có oxit sắt trên bề mặt.'
  },
  {
    id: 'u12_vw_26',
    word: 'alien encounter',
    phonetic: '/ˈeɪ.li.ən ɪnˈkaʊn.tər/',
    partOfSpeech: 'noun',
    meaning: 'cuộc chạm trán với người ngoài hành tinh',
    exampleEn: 'Stories of alien encounters have fascinated readers for centuries.',
    exampleVi: 'Những câu chuyện về cuộc chạm trán với người ngoài hành tinh đã mê hoặc độc giả qua nhiều thế kỷ.'
  },
  {
    id: 'u12_vw_27',
    word: 'spaceship',
    phonetic: '/ˈspeɪs.ʃɪp/',
    partOfSpeech: 'noun',
    meaning: 'phi thuyền vũ trụ',
    exampleEn: 'The futuristic spaceship traveled at near the speed of light.',
    exampleVi: 'Phi thuyền tương lai đã di chuyển với tốc độ gần bằng tốc độ ánh sáng.'
  },
  {
    id: 'u12_vw_28',
    word: 'space station',
    phonetic: '/ˈspeɪs ˌsteɪ.ʃən/',
    partOfSpeech: 'noun',
    meaning: 'trạm vũ trụ quốc tế trên quỹ đạo',
    exampleEn: 'Scientists perform zero-gravity biology experiments aboard the space station.',
    exampleVi: 'Các nhà khoa học thực hiện các thí nghiệm sinh học không trọng lực trên trạm vũ trụ.'
  }
];

export const UNIT_12_VOCAB_POOL: Question[] = [
  {
    id: 'u12_v_01',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ nào dùng để chỉ "người ngoài hành tinh / sinh vật ngoài Trái Đất"?',
    options: ['Alien', 'Astronaut', 'Shopaholic', 'Cashier'],
    correctAnswer: 'Alien',
    explanation: 'Alien = Người ngoài hành tinh.'
  },
  {
    id: 'u12_v_02',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Kính quang học chuyên dụng giúp con người quan sát các ngôi sao và hành tinh xa xôi là:',
    options: ['Telescope', 'VR headset', 'Smart translator', 'Compass'],
    correctAnswer: 'Telescope',
    explanation: 'Telescope = Kính thiên văn.'
  },
  {
    id: 'u12_v_03',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ viết tắt "UFO" có nghĩa là gì?',
    options: ['Unidentified Flying Object', 'Universal Flight Order', 'Underground Forest Office', 'United Future Origin'],
    correctAnswer: 'Unidentified Flying Object',
    explanation: 'UFO = Unidentified Flying Object (Vật thể bay không xác định / Đĩa bay).'
  },
  {
    id: 'u12_v_04',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Người du hành vào không gian vũ trụ và làm việc trên các trạm không gian gọi là:',
    options: ['Astronaut', 'Nomad', 'Cashier', 'Rescue worker'],
    correctAnswer: 'Astronaut',
    explanation: 'Astronaut = Phi hành gia.'
  },
  {
    id: 'u12_v_05',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hệ thống gồm Mặt Trời và 8 hành tinh quay quanh được gọi là:',
    options: ['Solar system', 'Ecosystem', 'Social network', 'Cyber world'],
    correctAnswer: 'Solar system',
    explanation: 'Solar system = Hệ Mặt Trời.'
  },
  {
    id: 'u12_v_06',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tập hợp khổng lồ gồm hàng tỷ vì sao, khí bụi và hệ hành tinh gọi là:',
    options: ['Galaxy', 'Crater', 'Telescope', 'Spacesuit'],
    correctAnswer: 'Galaxy',
    explanation: 'Galaxy = Thiên hà (ví dụ Milky Way - Ngân Hà).'
  },
  {
    id: 'u12_v_07',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Trạng thái lơ lửng trôi bồng bềnh không có sức nặng trong không gian là:',
    options: ['Weightless', 'Heavy', 'Crowded', 'Harmful'],
    correctAnswer: 'Weightless',
    explanation: 'Weightless = Không trọng lượng.'
  },
  {
    id: 'u12_v_08',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Lực hút kéo mọi vật về phía tâm của Trái Đất hoặc các hành tinh gọi là:',
    options: ['Gravity', 'Atmosphere', 'Telepathy', 'Netiquette'],
    correctAnswer: 'Gravity',
    explanation: 'Gravity = Trọng lực, lực hấp dẫn.'
  },
  {
    id: 'u12_v_09',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tính từ "habitable" miêu tả một hành tinh có nghĩa là gì?',
    options: ['Có thể sinh sống được (có đủ nước, oxy, nhiệt độ phù hợp)', 'Rất lạnh và băng giá', 'Bị phá hủy hoàn toàn', 'Đầy khí độc nguy hiểm'],
    correctAnswer: 'Có thể sinh sống được (có đủ nước, oxy, nhiệt độ phù hợp)',
    explanation: 'Habitable = Có thể cư trú, sinh sống được.'
  },
  {
    id: 'u12_v_10',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Các vết lõm hình tròn sâu trên bề mặt Mặt Trăng do thiên thạch rơi xuống gọi là:',
    options: ['Craters', 'Holograms', 'Solar panels', 'Shelters'],
    correctAnswer: 'Craters',
    explanation: 'Crater = Miệng núi lửa / Hố thiên thạch va chạm.'
  },
  {
    id: 'u12_v_11',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Bộ quần áo đặc biệt bảo vệ phi hành gia khi bước ra ngoài không gian là:',
    options: ['Spacesuit', 'Raincoat', 'Traditional costume', 'Life jacket'],
    correctAnswer: 'Spacesuit',
    explanation: 'Spacesuit = Bộ đồ du hành vũ trụ.'
  },
  {
    id: 'u12_v_12',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Đường đi hình elip mà một hành tinh quay quanh Mặt Trời gọi là:',
    options: ['Orbit', 'Crater', 'Runway', 'Highway'],
    correctAnswer: 'Orbit',
    explanation: 'Orbit = Quỹ đạo.'
  },
  {
    id: 'u12_v_13',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Lớp khí bao quanh một hành tinh như Trái Đất hoặc sao Hỏa gọi là:',
    options: ['Atmosphere', 'Biosphere', 'Lithosphere', 'Hydrosphere'],
    correctAnswer: 'Atmosphere',
    explanation: 'Atmosphere = Khí quyển.'
  },
  {
    id: 'u12_v_14',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Robot có bánh xe tự hành chuyên dùng để di chuyển và nghiên cứu trên bề mặt sao Hỏa là:',
    options: ['Rover', 'Submarine', 'Helicopter', 'Steam train'],
    correctAnswer: 'Rover',
    explanation: 'Rover = Xe tự hành thám hiểm bề mặt hành tinh.'
  },
  {
    id: 'u12_v_15',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Bình chứa dưỡng khí giúp các phi hành gia hít thở ngoài không gian là:',
    options: ['Oxygen tank', 'Fuel tank', 'Water bottle', 'Craft kit'],
    correctAnswer: 'Oxygen tank',
    explanation: 'Oxygen tank = Bình oxy.'
  },
  {
    id: 'u12_v_16',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Thiên hà chứa hệ Mặt Trời và Trái Đất của chúng ta có tên là:',
    options: ['Milky Way', 'Andromeda', 'Centauri', 'Orion'],
    correctAnswer: 'Milky Way',
    explanation: 'Milky Way = Dải Ngân Hà.'
  },
  {
    id: 'u12_v_17',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Hành tinh nào trong hệ Mặt Trời được gọi là "Hành tinh Đỏ" (Red Planet)?',
    options: ['Mars', 'Venus', 'Jupiter', 'Saturn'],
    correctAnswer: 'Mars',
    explanation: 'Mars (Sao Hỏa) có bề mặt đỏ do chứa nhiều oxit sắt.'
  },
  {
    id: 'u12_v_18',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chuyển sang câu hỏi gián tiếp: He asked me: "Do you believe in aliens?" -> He asked me ______ in aliens.',
    options: ['if I believed', 'if do I believe', 'that I believed', 'did I believe'],
    correctAnswer: 'if I believed',
    explanation: 'Câu hỏi Yes/No chuyển gián tiếp dùng "if/whether", đổi "you" -> "I", lùi thì "believe" -> "believed".'
  },
  {
    id: 'u12_v_19',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chuyển sang câu hỏi gián tiếp: She asked Tom: "Where are the astronauts living?" -> She asked Tom where the astronauts ______.',
    options: ['were living', 'are living', 'lived', 'had lived'],
    correctAnswer: 'were living',
    explanation: 'Câu hỏi Wh-: giữ nguyên từ để hỏi, đưa về dạng khẳng định (S + V) và lùi thì "are living" -> "were living".'
  },
  {
    id: 'u12_v_20',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Trong câu hỏi gián tiếp Yes/No question, chúng ta sử dụng liên từ nào sau "asked"?',
    options: ['if hoặc whether', 'that', 'because', 'although'],
    correctAnswer: 'if hoặc whether',
    explanation: 'Cấu trúc câu hỏi Yes/No gián tiếp: S + asked + (O) + if / whether + S + V(lùi thì).'
  },
  {
    id: 'u12_v_21',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chọn câu chuyển gián tiếp đúng của: "Can humans live on Mars?" the boy asked.',
    options: [
      'The boy asked if humans could live on Mars.',
      'The boy asked could humans live on Mars.',
      'The boy asked that humans can live on Mars.',
      'The boy asked if can humans live on Mars.'
    ],
    correctAnswer: 'The boy asked if humans could live on Mars.',
    explanation: 'Dùng if, đảo chủ ngữ humans lên trước động từ, lùi can -> could.'
  },
  {
    id: 'u12_v_22',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Từ "launch" trong "launch a rocket into space" có nghĩa là:',
    options: ['Phóng tên lửa', 'Phá hủy tên lửa', 'Vẽ tranh tên lửa', 'Thu thập mẫu đất'],
    correctAnswer: 'Phóng tên lửa',
    explanation: 'Launch = Phóng (tàu vũ trụ / tên lửa).'
  },
  {
    id: 'u12_v_23',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Tàu thăm dò vũ trụ không người lái thu thập dữ liệu từ các hành tinh xa xôi là:',
    options: ['Space probe', 'Carrier pigeon', 'VR headset', 'Price tag'],
    correctAnswer: 'Space probe',
    explanation: 'Space probe = Tàu thăm dò vũ trụ.'
  },
  {
    id: 'u12_v_24',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Dấu hiệu quan trọng nhất để các nhà khoa học tin rằng có thể có sự sống trên hành tinh khác là:',
    options: ['Traces of liquid water', 'High mountains', 'Volcano craters', 'Dark rocks'],
    correctAnswer: 'Traces of liquid water',
    explanation: 'Traces of liquid water (dấu vết nước dạng lỏng) là điều kiện cốt lõi cho sự sống.'
  },
  {
    id: 'u12_v_25',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chuyển sang câu hỏi gián tiếp: "What time will the spacecraft launch?" Mary asked. -> Mary asked what time the spacecraft ______.',
    options: ['would launch', 'will launch', 'launched', 'is launching'],
    correctAnswer: 'would launch',
    explanation: 'Wh-word (what time) + S (the spacecraft) + would launch (will lùi thì thành would).'
  },
  {
    id: 'u12_v_26',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Thuật ngữ "extraterrestrial life" có nghĩa là:',
    options: ['Sự sống ngoài Trái Đất', 'Sự sống dưới lòng đại dương', 'Đời sống du mục', 'Cuộc sống đô thị'],
    correctAnswer: 'Sự sống ngoài Trái Đất',
    explanation: 'Extraterrestrial life = Sự sống ngoài Trái Đất.'
  },
  {
    id: 'u12_v_27',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Điền từ: "Neil Armstrong was the first ______ to walk on the Moon in 1969."',
    options: ['astronaut', 'alien', 'inventor', 'nomad'],
    correctAnswer: 'astronaut',
    explanation: 'Neil Armstrong là phi hành gia đầu tiên đặt chân lên Mặt Trăng.'
  },
  {
    id: 'u12_v_28',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Đặc điểm nào khiến con người KHÔNG THỂ thở trực tiếp trên sao Hỏa nếu không có đồ bảo hộ?',
    options: [
      'Khí quyển sao Hỏa chủ yếu là khí CO2 và thiếu oxy',
      'Sao Hỏa có quá nhiều cây xanh',
      'Nhiệt độ sao Hỏa luôn luôn là 100 độ C',
      'Có quá nhiều chim bay'
    ],
    correctAnswer: 'Khí quyển sao Hỏa chủ yếu là khí CO2 và thiếu oxy',
    explanation: 'Khí quyển sao Hỏa chứa hơn 95% CO2 và hầu như không có oxy tự do để thở.'
  },
  {
    id: 'u12_v_29',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Cụm từ "alien encounter" có nghĩa là:',
    options: ['Cuộc chạm trán với người ngoài hành tinh', 'Trận động đất lớn', 'Cuộc thi thả diều', 'Chuyến đi săn thú'],
    correctAnswer: 'Cuộc chạm trán với người ngoài hành tinh',
    explanation: 'Alien encounter = Cuộc gặp gỡ / chạm trán người ngoài hành tinh.'
  },
  {
    id: 'u12_v_30',
    type: 'MULTIPLE_CHOICE',
    prompt: 'Chuyển sang câu hỏi gián tiếp: The teacher asked: "Is Mars the fourth planet from the Sun?" -> The teacher asked ______ the fourth planet from the Sun.',
    options: [
      'if Mars was',
      'if was Mars',
      'that Mars is',
      'whether is Mars'
    ],
    correctAnswer: 'if Mars was',
    explanation: 'Câu hỏi Yes/No: if + Mars (S) + was (V lùi thì).'
  }
];

/**
 * Main Generator Function:
 * Call this every time a student opens a Unit, restarts a section, or starts a practice session.
 * 
 * For UNIT 1: Dynamic curriculum questions with history tracking.
 * For UNIT 2: Dynamic 10 vocabulary words & 10 questions with history tracking.
 * For UNIT 3: Dynamic 10 vocabulary words & 10 questions with history tracking.
 * For UNIT 4: Dynamic 10 vocabulary words & 10 questions with history tracking.
 * For UNIT 6: Dynamic 10 vocabulary words & 10 questions with history tracking.
 * For UNIT 7: Dynamic 10 vocabulary words & 10 questions with history tracking.
 * For UNIT 8: Dynamic 10 vocabulary words & 10 questions with history tracking.
 * For UNIT 9: Dynamic 10 vocabulary words & 10 questions with history tracking.
 * For UNIT 10: Dynamic 10 vocabulary words & 10 questions with history tracking.
 * For UNIT 11: Dynamic 10 vocabulary words & 10 questions with history tracking.
 * For UNIT 12: Dynamic 10 vocabulary words & 10 questions with history tracking.
 * For OTHER UNITS: Preserves standard question sets with fresh option shuffling.
 */
// Helper to get dynamically sampled, non-repeating sentence building questions for any unit
function getDynamicSentenceQuestions(unitId: number, baseSentenceQuestions: Question[] = [], userId?: string): Question[] {
  let combined: Question[] = [];
  const sbPool = getSentenceBuildingPoolForUnit(unitId);
  if (unitId === 1) {
    combined = [...UNIT_1_SENTENCE_POOL, ...sbPool];
  } else if (unitId === 4) {
    combined = [...UNIT_4_SENTENCE_POOL, ...sbPool];
  } else if (unitId === 5) {
    combined = [...UNIT_5_SENTENCE_POOL, ...sbPool];
  } else if (unitId === 6) {
    combined = [...UNIT_6_SENTENCE_POOL, ...sbPool];
  } else if (unitId === 7) {
    combined = [...UNIT_7_SENTENCE_POOL, ...sbPool];
  } else if (unitId === 8) {
    combined = [...UNIT_8_SENTENCE_POOL, ...sbPool];
  } else if (unitId === 9) {
    combined = [...UNIT_9_SENTENCE_POOL, ...sbPool];
  } else if (unitId === 10) {
    combined = [...UNIT_10_SENTENCE_POOL, ...sbPool];
  } else if (unitId === 11) {
    combined = [...UNIT_11_SENTENCE_POOL, ...sbPool];
  } else if (unitId === 12) {
    combined = [...UNIT_12_SENTENCE_POOL, ...sbPool];
  } else {
    combined = sbPool.length > 0 ? sbPool : baseSentenceQuestions;
  }
  if (combined.length === 0) return [];
  const targetCount = combined.length >= 10 ? 10 : Math.min(5, combined.length);
  return sampleUniqueQuestions(combined, targetCount, userId, `u${unitId}_sentence`);
}

// Helper to get dynamically sampled, non-repeating grammar questions for Units 1-12 (10 questions per turn)
function getDynamicGrammarQuestions(unitId: number, baseGrammarQuestions: Question[] = [], userId?: string): Question[] {
  const pool = getGrammarPoolForUnit(unitId);
  if (pool && pool.length > 0) {
    return sampleUniqueQuestions(pool, 10, userId, `u${unitId}_grammar`);
  }
  return (baseGrammarQuestions || []).map(shuffleQuestionOptions);
}

/**
 * Enhanced Dynamic Unit Generation with History Tracking
 * Prevents repetition of vocabulary, grammar, reading passages, listening dialogues,
 * sentence building, and game questions across sessions for each student.
 */
export function generateDynamicUnitData(
  baseUnit: UnitTopicComprehensive,
  userId?: string
): UnitTopicComprehensive {
  const unitId = baseUnit.id || baseUnit.number;
  const core = scopePractice(unitId);
  if (core) baseUnit = alignGS8Unit(baseUnit);

  if (core) {
    const vocab = generateSectionQuestions(unitId, 'vocabulary', userId);
    const grammar = generateSectionQuestions(unitId, 'grammar', userId);
    const reading = generateSectionQuestions(unitId, 'reading', userId);
    const listening = generateSectionQuestions(unitId, 'listening', userId);
    const sentence = generateSectionQuestions(unitId, 'sentence', userId);
    const game = generateSectionQuestions(unitId, 'game', userId);
    const passage = reading.readingPassage;
    const dialogue = listening.listeningDialogue;
    return {
      ...baseUnit,
      vocabularySection: { ...baseUnit.vocabularySection, words: vocab.words || core.words, practiceQuestions: vocab.questions },
      grammarSection: { ...baseUnit.grammarSection, practiceQuestions: grammar.questions },
      readingSection: passage ? { ...passage, questions: reading.questions } : baseUnit.readingSection,
      listeningSection: dialogue ? { ...dialogue, questions: listening.questions } : baseUnit.listeningSection,
      sentenceSection: { ...baseUnit.sentenceSection, questions: sentence.questions },
      gameSection: { ...baseUnit.gameSection, gameQuestions: game.questions }
    };
  }

  // UNIT 1: Generate dynamic, non-repeating curriculum questions with history tracking
  if (baseUnit.id === 1 || baseUnit.number === 1) {
    const vocabWords = sampleUniqueWords(UNIT_1_VOCAB_WORDS_POOL, 10, userId, 1);
    const vocabQs = sampleUniqueQuestions(UNIT_1_VOCAB_POOL, 10, userId, 'u1_vocab');
    const grammarQs = getDynamicGrammarQuestions(1, baseUnit.grammarSection?.practiceQuestions, userId);
    const readingOption = sampleUniquePassage(userId);
    const readingQs = readingOption.questions.map(shuffleQuestionOptions);
    const listeningOption = sampleUniqueDialogue(userId);
    const listeningQs = listeningOption.questions.map(shuffleQuestionOptions);
    const sentenceQs = getDynamicSentenceQuestions(1, UNIT_1_SENTENCE_POOL, userId);
    const gameQs = sampleUniqueQuestions(UNIT_1_GAME_POOL, 10, userId, 'u1_game');

    return {
      ...baseUnit,
      vocabularySection: {
        ...baseUnit.vocabularySection,
        words: vocabWords,
        practiceQuestions: vocabQs
      },
      grammarSection: {
        ...baseUnit.grammarSection,
        practiceQuestions: grammarQs
      },
      readingSection: {
        ...baseUnit.readingSection,
        title: readingOption.title,
        passageEn: readingOption.passageEn,
        passageVi: readingOption.passageVi,
        wordCount: readingOption.wordCount,
        questions: readingQs
      },
      listeningSection: {
        title: listeningOption.title,
        description: listeningOption.description,
        dialogue: listeningOption.dialogue,
        questions: listeningQs
      },
      sentenceSection: {
        ...baseUnit.sentenceSection,
        questions: sentenceQs
      },
      gameSection: {
        ...baseUnit.gameSection,
        gameQuestions: gameQs
      },
      writingSection: baseUnit.writingSection
    };
  }

  // UNIT 2: Dynamic 10 focus vocabulary words, 10 grammar, 10 reading, 10 listening, 10 sentence, 10 game questions with history tracking
  if (baseUnit.id === 2 || baseUnit.number === 2) {
    const vocabWords = sampleUniqueWords(UNIT_2_VOCAB_WORDS_POOL, 10, userId, 2);
    const vocabQs = sampleUniqueQuestions(UNIT_2_VOCAB_POOL, 10, userId, 'u2_vocab');
    const grammarQs = getDynamicGrammarQuestions(2, baseUnit.grammarSection?.practiceQuestions, userId);
    const readingOption = sampleUniquePassageU2(userId);
    const readingQs = readingOption.questions.map(shuffleQuestionOptions);
    const listeningOption = sampleUniqueDialogueU2(userId);
    const listeningQs = listeningOption.questions.map(shuffleQuestionOptions);
    const sentenceQs = getDynamicSentenceQuestions(2, baseUnit.sentenceSection?.questions, userId);
    const gameQs = sampleUniqueQuestions(UNIT_2_GAME_POOL, 10, userId, 'u2_game');

    return {
      ...baseUnit,
      vocabularySection: {
        ...baseUnit.vocabularySection,
        words: vocabWords,
        practiceQuestions: vocabQs
      },
      grammarSection: {
        ...baseUnit.grammarSection,
        practiceQuestions: grammarQs
      },
      readingSection: {
        ...baseUnit.readingSection,
        title: readingOption.title,
        passageEn: readingOption.passageEn,
        passageVi: readingOption.passageVi,
        wordCount: readingOption.wordCount,
        questions: readingQs
      },
      listeningSection: {
        title: listeningOption.title,
        description: listeningOption.description,
        dialogue: listeningOption.dialogue,
        questions: listeningQs
      },
      sentenceSection: {
        ...baseUnit.sentenceSection,
        questions: sentenceQs
      },
      gameSection: {
        ...baseUnit.gameSection,
        gameQuestions: gameQs
      },
      writingSection: baseUnit.writingSection
    };
  }

  // UNIT 3: Dynamic 10 focus vocabulary words, 10 grammar, 10 reading, 10 listening, 10 sentence, 10 game questions with history tracking
  if (baseUnit.id === 3 || baseUnit.number === 3) {
    const vocabWords = sampleUniqueWords(UNIT_3_VOCAB_WORDS_POOL, 10, userId, 3);
    const vocabQs = sampleUniqueQuestions(UNIT_3_VOCAB_POOL, 10, userId, 'u3_vocab');
    const grammarQs = getDynamicGrammarQuestions(3, baseUnit.grammarSection?.practiceQuestions, userId);
    const readingOption = sampleUniquePassageU3(userId);
    const readingQs = readingOption.questions.map(shuffleQuestionOptions);
    const listeningOption = sampleUniqueDialogueU3(userId);
    const listeningQs = listeningOption.questions.map(shuffleQuestionOptions);
    const sentenceQs = getDynamicSentenceQuestions(3, baseUnit.sentenceSection?.questions, userId);
    const gameQs = sampleUniqueQuestions(UNIT_3_GAME_POOL, 10, userId, 'u3_game');

    return {
      ...baseUnit,
      vocabularySection: {
        ...baseUnit.vocabularySection,
        words: vocabWords,
        practiceQuestions: vocabQs
      },
      grammarSection: {
        ...baseUnit.grammarSection,
        practiceQuestions: grammarQs
      },
      readingSection: {
        ...baseUnit.readingSection,
        title: readingOption.title,
        passageEn: readingOption.passageEn,
        passageVi: readingOption.passageVi,
        wordCount: readingOption.wordCount,
        questions: readingQs
      },
      listeningSection: {
        title: listeningOption.title,
        description: listeningOption.description,
        dialogue: listeningOption.dialogue,
        questions: listeningQs
      },
      sentenceSection: {
        ...baseUnit.sentenceSection,
        questions: sentenceQs
      },
      gameSection: {
        ...baseUnit.gameSection,
        gameQuestions: gameQs
      },
      writingSection: baseUnit.writingSection
    };
  }

  // UNIT 4: Dynamic 10 focus vocabulary words, 10 grammar, 10 reading, 10 listening, 10 sentence, 10 game questions with history tracking
  if (baseUnit.id === 4 || baseUnit.number === 4) {
    const allVocabWords = [...UNIT_4_VOCAB_WORDS_POOL, ...UNIT_4_VOCAB_WORDS_EXTENDED];
    const allVocabQs = [...UNIT_4_VOCAB_POOL, ...UNIT_4_VOCAB_POOL_EXTENDED];
    const vocabWords = sampleUniqueWords(allVocabWords, 10, userId, 4);
    const vocabQs = sampleUniqueQuestions(allVocabQs, 10, userId, 'u4_vocab');
    const grammarQs = getDynamicGrammarQuestions(4, baseUnit.grammarSection?.practiceQuestions, userId);
    const readingOption = sampleUniquePassageU4(userId);
    const readingQs = readingOption.questions.map(shuffleQuestionOptions);
    const listeningOption = sampleUniqueDialogueU4(userId);
    const listeningQs = listeningOption.questions.map(shuffleQuestionOptions);
    const sentenceQs = getDynamicSentenceQuestions(4, baseUnit.sentenceSection?.questions, userId);
    const gameQs = sampleUniqueQuestions(UNIT_4_GAME_POOL, 10, userId, 'u4_game');

    return {
      ...baseUnit,
      vocabularySection: {
        ...baseUnit.vocabularySection,
        words: vocabWords,
        practiceQuestions: vocabQs
      },
      grammarSection: {
        ...baseUnit.grammarSection,
        practiceQuestions: grammarQs
      },
      readingSection: {
        ...baseUnit.readingSection,
        title: readingOption.title,
        passageEn: readingOption.passageEn,
        passageVi: readingOption.passageVi,
        wordCount: readingOption.wordCount,
        questions: readingQs
      },
      listeningSection: {
        title: listeningOption.title,
        description: listeningOption.description,
        dialogue: listeningOption.dialogue,
        questions: listeningQs
      },
      sentenceSection: {
        ...baseUnit.sentenceSection,
        questions: sentenceQs
      },
      gameSection: {
        ...baseUnit.gameSection,
        gameQuestions: gameQs
      },
      writingSection: baseUnit.writingSection
    };
  }

  // UNIT 5: Dynamic 10 focus vocabulary words, 10 grammar, 10 reading, 10 listening, 10 sentence, 10 game questions with history tracking
  if (baseUnit.id === 5 || baseUnit.number === 5) {
    const vocabWords = sampleUniqueWords(UNIT_5_VOCAB_WORDS_EXTENDED, 10, userId, 5);
    const vocabQs = sampleUniqueQuestions(UNIT_5_VOCAB_POOL_EXTENDED, 10, userId, 'u5_vocab');
    const grammarQs = getDynamicGrammarQuestions(5, baseUnit.grammarSection?.practiceQuestions, userId);
    const readingOption = sampleUniquePassageU5(userId);
    const readingQs = readingOption.questions.map(shuffleQuestionOptions);
    const listeningOption = sampleUniqueDialogueU5(userId);
    const listeningQs = listeningOption.questions.map(shuffleQuestionOptions);
    const sentenceQs = getDynamicSentenceQuestions(5, baseUnit.sentenceSection?.questions, userId);
    const gameQs = sampleUniqueQuestions(UNIT_5_GAME_POOL, 10, userId, 'u5_game');

    return {
      ...baseUnit,
      vocabularySection: {
        ...baseUnit.vocabularySection,
        words: vocabWords,
        practiceQuestions: vocabQs
      },
      grammarSection: {
        ...baseUnit.grammarSection,
        practiceQuestions: grammarQs
      },
      readingSection: {
        ...baseUnit.readingSection,
        title: readingOption.title,
        passageEn: readingOption.passageEn,
        passageVi: readingOption.passageVi,
        wordCount: readingOption.wordCount,
        questions: readingQs
      },
      listeningSection: {
        title: listeningOption.title,
        description: listeningOption.description,
        dialogue: listeningOption.dialogue,
        questions: listeningQs
      },
      sentenceSection: {
        ...baseUnit.sentenceSection,
        questions: sentenceQs
      },
      gameSection: {
        ...baseUnit.gameSection,
        gameQuestions: gameQs
      },
      writingSection: baseUnit.writingSection
    };
  }

  // UNIT 6: Dynamic 10 focus vocabulary words, 10 grammar, 10 reading, 10 listening, 10 sentence, 10 game questions with history tracking
  if (baseUnit.id === 6 || baseUnit.number === 6) {
    const allVocabWords = [...UNIT_6_VOCAB_WORDS_POOL, ...UNIT_6_VOCAB_WORDS_EXTENDED];
    const allVocabQs = [...UNIT_6_VOCAB_POOL, ...UNIT_6_VOCAB_POOL_EXTENDED];
    const vocabWords = sampleUniqueWords(allVocabWords, 10, userId, 6);
    const vocabQs = sampleUniqueQuestions(allVocabQs, 10, userId, 'u6_vocab');
    const grammarQs = getDynamicGrammarQuestions(6, baseUnit.grammarSection?.practiceQuestions, userId);
    const readingOption = sampleUniquePassageU6(userId);
    const readingQs = readingOption.questions.map(shuffleQuestionOptions);
    const listeningOption = sampleUniqueDialogueU6(userId);
    const listeningQs = listeningOption.questions.map(shuffleQuestionOptions);
    const sentenceQs = getDynamicSentenceQuestions(6, baseUnit.sentenceSection?.questions, userId);
    const gameQs = sampleUniqueQuestions(UNIT_6_GAME_POOL, 10, userId, 'u6_game');

    return {
      ...baseUnit,
      vocabularySection: {
        ...baseUnit.vocabularySection,
        words: vocabWords,
        practiceQuestions: vocabQs
      },
      grammarSection: {
        ...baseUnit.grammarSection,
        practiceQuestions: grammarQs
      },
      readingSection: {
        ...baseUnit.readingSection,
        title: readingOption.title,
        passageEn: readingOption.passageEn,
        passageVi: readingOption.passageVi,
        wordCount: readingOption.wordCount,
        questions: readingQs
      },
      listeningSection: {
        title: listeningOption.title,
        description: listeningOption.description,
        dialogue: listeningOption.dialogue,
        questions: listeningQs
      },
      sentenceSection: {
        ...baseUnit.sentenceSection,
        questions: sentenceQs
      },
      gameSection: {
        ...baseUnit.gameSection,
        gameQuestions: gameQs
      },
      writingSection: baseUnit.writingSection
    };
  }

  // UNIT 7: Dynamic 10 focus vocabulary words, 10 grammar, 10 reading, 10 listening, 10 sentence, 10 game questions with history tracking
  if (baseUnit.id === 7 || baseUnit.number === 7) {
    const allVocabWords = [...UNIT_7_VOCAB_WORDS_POOL, ...UNIT_7_VOCAB_WORDS_EXTENDED];
    const allVocabQs = [...UNIT_7_VOCAB_POOL, ...UNIT_7_VOCAB_POOL_EXTENDED];
    const vocabWords = sampleUniqueWords(allVocabWords, 10, userId, 7);
    const vocabQs = sampleUniqueQuestions(allVocabQs, 10, userId, 'u7_vocab');
    const grammarQs = getDynamicGrammarQuestions(7, baseUnit.grammarSection?.practiceQuestions, userId);
    const readingOption = sampleUniquePassageU7(userId);
    const readingQs = readingOption.questions.map(shuffleQuestionOptions);
    const listeningOption = sampleUniqueDialogueU7(userId);
    const listeningQs = listeningOption.questions.map(shuffleQuestionOptions);
    const sentenceQs = getDynamicSentenceQuestions(7, baseUnit.sentenceSection?.questions, userId);
    const gameQs = sampleUniqueQuestions(UNIT_7_GAME_POOL, 10, userId, 'u7_game');

    return {
      ...baseUnit,
      vocabularySection: {
        ...baseUnit.vocabularySection,
        words: vocabWords,
        practiceQuestions: vocabQs
      },
      grammarSection: {
        ...baseUnit.grammarSection,
        practiceQuestions: grammarQs
      },
      readingSection: {
        ...baseUnit.readingSection,
        title: readingOption.title,
        passageEn: readingOption.passageEn,
        passageVi: readingOption.passageVi,
        wordCount: readingOption.wordCount,
        questions: readingQs
      },
      listeningSection: {
        title: listeningOption.title,
        description: listeningOption.description,
        dialogue: listeningOption.dialogue,
        questions: listeningQs
      },
      sentenceSection: {
        ...baseUnit.sentenceSection,
        questions: sentenceQs
      },
      gameSection: {
        ...baseUnit.gameSection,
        gameQuestions: gameQs
      },
      writingSection: baseUnit.writingSection
    };
  }

  // UNIT 8: Dynamic 10 focus vocabulary words, 10 grammar, 10 reading, 10 listening, 10 sentence, 10 game questions with history tracking
  if (baseUnit.id === 8 || baseUnit.number === 8) {
    const allVocabWords = [...UNIT_8_VOCAB_WORDS_POOL, ...UNIT_8_VOCAB_WORDS_EXTENDED];
    const allVocabQs = [...UNIT_8_VOCAB_POOL, ...UNIT_8_VOCAB_POOL_EXTENDED];
    const vocabWords = sampleUniqueWords(allVocabWords, 10, userId, 8);
    const vocabQs = sampleUniqueQuestions(allVocabQs, 10, userId, 'u8_vocab');
    const grammarQs = getDynamicGrammarQuestions(8, baseUnit.grammarSection?.practiceQuestions, userId);
    const readingOption = sampleUniquePassageU8(userId);
    const readingQs = readingOption.questions.map(shuffleQuestionOptions);
    const listeningOption = sampleUniqueDialogueU8(userId);
    const listeningQs = listeningOption.questions.map(shuffleQuestionOptions);
    const sentenceQs = getDynamicSentenceQuestions(8, baseUnit.sentenceSection?.questions, userId);
    const gameQs = sampleUniqueQuestions(UNIT_8_GAME_POOL, 10, userId, 'u8_game');

    return {
      ...baseUnit,
      vocabularySection: {
        ...baseUnit.vocabularySection,
        words: vocabWords,
        practiceQuestions: vocabQs
      },
      grammarSection: {
        ...baseUnit.grammarSection,
        practiceQuestions: grammarQs
      },
      readingSection: {
        ...baseUnit.readingSection,
        title: readingOption.title,
        passageEn: readingOption.passageEn,
        passageVi: readingOption.passageVi,
        wordCount: readingOption.wordCount,
        questions: readingQs
      },
      listeningSection: {
        title: listeningOption.title,
        description: listeningOption.description,
        dialogue: listeningOption.dialogue,
        questions: listeningQs
      },
      sentenceSection: {
        ...baseUnit.sentenceSection,
        questions: sentenceQs
      },
      gameSection: {
        ...baseUnit.gameSection,
        gameQuestions: gameQs
      },
      writingSection: baseUnit.writingSection
    };
  }

  // UNIT 9: Dynamic 10 focus vocabulary words, 10 grammar, 10 reading, 10 listening, 10 sentence, 10 game questions with history tracking
  if (baseUnit.id === 9 || baseUnit.number === 9) {
    const allVocabWords = [...UNIT_9_VOCAB_WORDS_POOL, ...UNIT_9_VOCAB_WORDS_EXTENDED];
    const allVocabQs = [...UNIT_9_VOCAB_POOL, ...UNIT_9_VOCAB_POOL_EXTENDED];
    const vocabWords = sampleUniqueWords(allVocabWords, 10, userId, 9);
    const vocabQs = sampleUniqueQuestions(allVocabQs, 10, userId, 'u9_vocab');
    const grammarQs = getDynamicGrammarQuestions(9, baseUnit.grammarSection?.practiceQuestions, userId);
    const readingOption = sampleUniquePassageU9(userId);
    const readingQs = readingOption.questions.map(shuffleQuestionOptions);
    const listeningOption = sampleUniqueDialogueU9(userId);
    const listeningQs = listeningOption.questions.map(shuffleQuestionOptions);
    const sentenceQs = getDynamicSentenceQuestions(9, baseUnit.sentenceSection?.questions, userId);
    const gameQs = sampleUniqueQuestions(UNIT_9_GAME_POOL, 10, userId, 'u9_game');

    return {
      ...baseUnit,
      vocabularySection: {
        ...baseUnit.vocabularySection,
        words: vocabWords,
        practiceQuestions: vocabQs
      },
      grammarSection: {
        ...baseUnit.grammarSection,
        practiceQuestions: grammarQs
      },
      readingSection: {
        ...baseUnit.readingSection,
        title: readingOption.title,
        passageEn: readingOption.passageEn,
        passageVi: readingOption.passageVi,
        wordCount: readingOption.wordCount,
        questions: readingQs
      },
      listeningSection: {
        title: listeningOption.title,
        description: listeningOption.description,
        dialogue: listeningOption.dialogue,
        questions: listeningQs
      },
      sentenceSection: {
        ...baseUnit.sentenceSection,
        questions: sentenceQs
      },
      gameSection: {
        ...baseUnit.gameSection,
        gameQuestions: gameQs
      },
      writingSection: baseUnit.writingSection
    };
  }

  // UNIT 10: Dynamic 10 focus vocabulary words, 10 grammar, 10 reading, 10 listening, 10 sentence, 10 game questions with history tracking
  if (baseUnit.id === 10 || baseUnit.number === 10) {
    const allVocabWords = [...UNIT_10_VOCAB_WORDS_POOL, ...UNIT_10_VOCAB_WORDS_EXTENDED];
    const allVocabQs = [...UNIT_10_VOCAB_POOL, ...UNIT_10_VOCAB_POOL_EXTENDED];
    const vocabWords = sampleUniqueWords(allVocabWords, 10, userId, 10);
    const vocabQs = sampleUniqueQuestions(allVocabQs, 10, userId, 'u10_vocab');
    const grammarQs = getDynamicGrammarQuestions(10, baseUnit.grammarSection?.practiceQuestions, userId);
    const readingOption = sampleUniquePassageU10(userId);
    const readingQs = readingOption.questions.map(shuffleQuestionOptions);
    const listeningOption = sampleUniqueDialogueU10(userId);
    const listeningQs = listeningOption.questions.map(shuffleQuestionOptions);
    const sentenceQs = getDynamicSentenceQuestions(10, baseUnit.sentenceSection?.questions, userId);
    const gameQs = sampleUniqueQuestions(UNIT_10_GAME_POOL, 10, userId, 'u10_game');

    return {
      ...baseUnit,
      vocabularySection: {
        ...baseUnit.vocabularySection,
        words: vocabWords,
        practiceQuestions: vocabQs
      },
      grammarSection: {
        ...baseUnit.grammarSection,
        practiceQuestions: grammarQs
      },
      readingSection: {
        ...baseUnit.readingSection,
        title: readingOption.title,
        passageEn: readingOption.passageEn,
        passageVi: readingOption.passageVi,
        wordCount: readingOption.wordCount,
        questions: readingQs
      },
      listeningSection: {
        title: listeningOption.title,
        description: listeningOption.description,
        dialogue: listeningOption.dialogue,
        questions: listeningQs
      },
      sentenceSection: {
        ...baseUnit.sentenceSection,
        questions: sentenceQs
      },
      gameSection: {
        ...baseUnit.gameSection,
        gameQuestions: gameQs
      },
      writingSection: baseUnit.writingSection
    };
  }

  // UNIT 11: Dynamic 10 focus vocabulary words, 10 grammar, 10 reading, 10 listening, 10 sentence, 10 game questions with history tracking
  if (baseUnit.id === 11 || baseUnit.number === 11) {
    const allVocabWords = [...UNIT_11_VOCAB_WORDS_POOL, ...UNIT_11_VOCAB_WORDS_EXTENDED];
    const allVocabQs = [...UNIT_11_VOCAB_POOL, ...UNIT_11_VOCAB_POOL_EXTENDED];
    const vocabWords = sampleUniqueWords(allVocabWords, 10, userId, 11);
    const vocabQs = sampleUniqueQuestions(allVocabQs, 10, userId, 'u11_vocab');
    const grammarQs = getDynamicGrammarQuestions(11, baseUnit.grammarSection?.practiceQuestions, userId);
    const readingOption = sampleUniquePassageU11(userId);
    const readingQs = readingOption.questions.map(shuffleQuestionOptions);
    const listeningOption = sampleUniqueDialogueU11(userId);
    const listeningQs = listeningOption.questions.map(shuffleQuestionOptions);
    const sentenceQs = getDynamicSentenceQuestions(11, baseUnit.sentenceSection?.questions, userId);
    const gameQs = sampleUniqueQuestions(UNIT_11_GAME_POOL, 10, userId, 'u11_game');

    return {
      ...baseUnit,
      vocabularySection: {
        ...baseUnit.vocabularySection,
        words: vocabWords,
        practiceQuestions: vocabQs
      },
      grammarSection: {
        ...baseUnit.grammarSection,
        practiceQuestions: grammarQs
      },
      readingSection: {
        ...baseUnit.readingSection,
        title: readingOption.title,
        passageEn: readingOption.passageEn,
        passageVi: readingOption.passageVi,
        wordCount: readingOption.wordCount,
        questions: readingQs
      },
      listeningSection: {
        title: listeningOption.title,
        description: listeningOption.description,
        dialogue: listeningOption.dialogue,
        questions: listeningQs
      },
      sentenceSection: {
        ...baseUnit.sentenceSection,
        questions: sentenceQs
      },
      gameSection: {
        ...baseUnit.gameSection,
        gameQuestions: gameQs
      },
      writingSection: baseUnit.writingSection
    };
  }

  // UNIT 12: Dynamic 10 focus vocabulary words, 10 grammar, 10 reading, 10 listening, 10 sentence, 10 game questions with history tracking
  if (baseUnit.id === 12 || baseUnit.number === 12) {
    const allVocabWords = [...UNIT_12_VOCAB_WORDS_POOL, ...UNIT_12_VOCAB_WORDS_EXTENDED];
    const allVocabQs = [...UNIT_12_VOCAB_POOL, ...UNIT_12_VOCAB_POOL_EXTENDED];
    const vocabWords = sampleUniqueWords(allVocabWords, 10, userId, 12);
    const vocabQs = sampleUniqueQuestions(allVocabQs, 10, userId, 'u12_vocab');
    const grammarQs = getDynamicGrammarQuestions(12, baseUnit.grammarSection?.practiceQuestions, userId);
    const readingOption = sampleUniquePassageU12(userId);
    const readingQs = readingOption.questions.map(shuffleQuestionOptions);
    const listeningOption = sampleUniqueDialogueU12(userId);
    const listeningQs = listeningOption.questions.map(shuffleQuestionOptions);
    const sentenceQs = getDynamicSentenceQuestions(12, baseUnit.sentenceSection?.questions, userId);
    const gameQs = sampleUniqueQuestions(UNIT_12_GAME_POOL, 10, userId, 'u12_game');

    return {
      ...baseUnit,
      vocabularySection: {
        ...baseUnit.vocabularySection,
        words: vocabWords,
        practiceQuestions: vocabQs
      },
      grammarSection: {
        ...baseUnit.grammarSection,
        practiceQuestions: grammarQs
      },
      readingSection: {
        ...baseUnit.readingSection,
        title: readingOption.title,
        passageEn: readingOption.passageEn,
        passageVi: readingOption.passageVi,
        wordCount: readingOption.wordCount,
        questions: readingQs
      },
      listeningSection: {
        title: listeningOption.title,
        description: listeningOption.description,
        dialogue: listeningOption.dialogue,
        questions: listeningQs
      },
      sentenceSection: {
        ...baseUnit.sentenceSection,
        questions: sentenceQs
      },
      gameSection: {
        ...baseUnit.gameSection,
        gameQuestions: gameQs
      },
      writingSection: baseUnit.writingSection
    };
  }

  // OTHER UNITS (5): Untouched, exact preservation with standard shuffle & dynamic sentence building
  return {
    ...baseUnit,
    vocabularySection: {
      ...baseUnit.vocabularySection,
      practiceQuestions: (baseUnit.vocabularySection.practiceQuestions || []).map(shuffleQuestionOptions)
    },
    grammarSection: {
      ...baseUnit.grammarSection,
      practiceQuestions: (baseUnit.grammarSection.practiceQuestions || []).map(shuffleQuestionOptions)
    },
    readingSection: {
      ...baseUnit.readingSection,
      questions: (baseUnit.readingSection.questions || []).map(shuffleQuestionOptions)
    },
    listeningSection: baseUnit.listeningSection ? {
      ...baseUnit.listeningSection,
      questions: (baseUnit.listeningSection.questions || []).map(shuffleQuestionOptions)
    } : undefined,
    sentenceSection: {
      ...baseUnit.sentenceSection,
      questions: getDynamicSentenceQuestions(unitId, baseUnit.sentenceSection?.questions, userId)
    },
    gameSection: {
      ...baseUnit.gameSection,
      gameQuestions: (baseUnit.gameSection.gameQuestions || []).map(shuffleQuestionOptions)
    }
  };
}

/**
 * Regenerate questions for a specific section on demand with history rotation
 */
export function generateSectionQuestions(
  unitId: number,
  sectionType: 'vocabulary' | 'grammar' | 'reading' | 'listening' | 'sentence' | 'game',
  userId?: string
): {
  questions: Question[];
  words?: VocabWord[];
  readingPassage?: ReadingPassageOption;
  listeningDialogue?: ListeningDialogueOption;
} {
  const core = scopePractice(unitId);
  if (core) {
    const key = CURRICULUM_VERSION + '-u' + unitId + '-' + sectionType;
    const skills = getGS8Skills(unitId);
    if (skills && sectionType === 'reading') {
      return { readingPassage: skills.reading, questions: skills.reading.questions.map(shuffleQuestionOptions) };
    }
    if (skills && sectionType === 'listening') {
      return { listeningDialogue: skills.listening, questions: skills.listening.questions.map(shuffleQuestionOptions) };
    }

    if (sectionType === 'vocabulary') {
      const words = sampleUniqueWords(core.words, 10, userId, unitId);
      const ids = new Set(words.map(w => w.id.replace(/-w(\d+)$/, '-v$1')));
      return { words, questions: sampleUniqueQuestions(core.vocabulary.filter(q => ids.has(q.id)), 10, userId, key) };
    }
    if (sectionType === 'grammar' || sectionType === 'sentence' || sectionType === 'game') {
      return { questions: sampleUniqueQuestions(core[sectionType], 10, userId, key) };
    }
  }
  if (sectionType === 'sentence') {
    return {
      questions: getDynamicSentenceQuestions(unitId, undefined, userId)
    };
  }

  if (sectionType === 'grammar' && unitId >= 1 && unitId <= 12) {
    return {
      questions: getDynamicGrammarQuestions(unitId, undefined, userId)
    };
  }

  if (unitId === 1) {
    if (sectionType === 'vocabulary') {
      return {
        words: sampleUniqueWords(UNIT_1_VOCAB_WORDS_POOL, 10, userId, 1),
        questions: sampleUniqueQuestions(UNIT_1_VOCAB_POOL, 10, userId, 'u1_vocab')
      };
    }
    if (sectionType === 'reading') {
      const option = sampleUniquePassage(userId);
      return {
        readingPassage: option,
        questions: option.questions.map(shuffleQuestionOptions)
      };
    }
    if (sectionType === 'listening') {
      const option = sampleUniqueDialogue(userId);
      return {
        listeningDialogue: option,
        questions: option.questions.map(shuffleQuestionOptions)
      };
    }
    if (sectionType === 'game') {
      return { questions: sampleUniqueQuestions(UNIT_1_GAME_POOL, 10, userId, 'u1_game') };
    }
  }

  if (unitId === 2) {
    if (sectionType === 'vocabulary') {
      return {
        words: sampleUniqueWords(UNIT_2_VOCAB_WORDS_POOL, 10, userId, 2),
        questions: sampleUniqueQuestions(UNIT_2_VOCAB_POOL, 10, userId, 'u2_vocab')
      };
    }
    if (sectionType === 'reading') {
      const option = sampleUniquePassageU2(userId);
      return {
        readingPassage: option,
        questions: option.questions.map(shuffleQuestionOptions)
      };
    }
    if (sectionType === 'listening') {
      const option = sampleUniqueDialogueU2(userId);
      return {
        listeningDialogue: option,
        questions: option.questions.map(shuffleQuestionOptions)
      };
    }
    if (sectionType === 'game') {
      return { questions: sampleUniqueQuestions(UNIT_2_GAME_POOL, 10, userId, 'u2_game') };
    }
  }

  if (unitId === 3) {
    if (sectionType === 'vocabulary') {
      return {
        words: sampleUniqueWords(UNIT_3_VOCAB_WORDS_POOL, 10, userId, 3),
        questions: sampleUniqueQuestions(UNIT_3_VOCAB_POOL, 10, userId, 'u3_vocab')
      };
    }
    if (sectionType === 'reading') {
      const option = sampleUniquePassageU3(userId);
      return {
        readingPassage: option,
        questions: option.questions.map(shuffleQuestionOptions)
      };
    }
    if (sectionType === 'listening') {
      const option = sampleUniqueDialogueU3(userId);
      return {
        listeningDialogue: option,
        questions: option.questions.map(shuffleQuestionOptions)
      };
    }
    if (sectionType === 'game') {
      return { questions: sampleUniqueQuestions(UNIT_3_GAME_POOL, 10, userId, 'u3_game') };
    }
  }

  if (unitId === 4) {
    if (sectionType === 'vocabulary') {
      const allVocabWords = [...UNIT_4_VOCAB_WORDS_POOL, ...UNIT_4_VOCAB_WORDS_EXTENDED];
      const allVocabQs = [...UNIT_4_VOCAB_POOL, ...UNIT_4_VOCAB_POOL_EXTENDED];
      return {
        words: sampleUniqueWords(allVocabWords, 10, userId, 4),
        questions: sampleUniqueQuestions(allVocabQs, 10, userId, 'u4_vocab')
      };
    }
    if (sectionType === 'reading') {
      const option = sampleUniquePassageU4(userId);
      return {
        readingPassage: option,
        questions: option.questions.map(shuffleQuestionOptions)
      };
    }
    if (sectionType === 'listening') {
      const option = sampleUniqueDialogueU4(userId);
      return {
        listeningDialogue: option,
        questions: option.questions.map(shuffleQuestionOptions)
      };
    }
    if (sectionType === 'game') {
      return { questions: sampleUniqueQuestions(UNIT_4_GAME_POOL, 10, userId, 'u4_game') };
    }
  }

  if (unitId === 5) {
    if (sectionType === 'vocabulary') {
      return {
        words: sampleUniqueWords(UNIT_5_VOCAB_WORDS_EXTENDED, 10, userId, 5),
        questions: sampleUniqueQuestions(UNIT_5_VOCAB_POOL_EXTENDED, 10, userId, 'u5_vocab')
      };
    }
    if (sectionType === 'reading') {
      const option = sampleUniquePassageU5(userId);
      return {
        readingPassage: option,
        questions: option.questions.map(shuffleQuestionOptions)
      };
    }
    if (sectionType === 'listening') {
      const option = sampleUniqueDialogueU5(userId);
      return {
        listeningDialogue: option,
        questions: option.questions.map(shuffleQuestionOptions)
      };
    }
    if (sectionType === 'game') {
      return { questions: sampleUniqueQuestions(UNIT_5_GAME_POOL, 10, userId, 'u5_game') };
    }
  }

  if (unitId === 6) {
    if (sectionType === 'vocabulary') {
      const allVocabWords = [...UNIT_6_VOCAB_WORDS_POOL, ...UNIT_6_VOCAB_WORDS_EXTENDED];
      const allVocabQs = [...UNIT_6_VOCAB_POOL, ...UNIT_6_VOCAB_POOL_EXTENDED];
      return {
        words: sampleUniqueWords(allVocabWords, 10, userId, 6),
        questions: sampleUniqueQuestions(allVocabQs, 10, userId, 'u6_vocab')
      };
    }
    if (sectionType === 'reading') {
      const option = sampleUniquePassageU6(userId);
      return {
        readingPassage: option,
        questions: option.questions.map(shuffleQuestionOptions)
      };
    }
    if (sectionType === 'listening') {
      const option = sampleUniqueDialogueU6(userId);
      return {
        listeningDialogue: option,
        questions: option.questions.map(shuffleQuestionOptions)
      };
    }
    if (sectionType === 'game') {
      return { questions: sampleUniqueQuestions(UNIT_6_GAME_POOL, 10, userId, 'u6_game') };
    }
  }

  if (unitId === 7) {
    if (sectionType === 'vocabulary') {
      const allVocabWords = [...UNIT_7_VOCAB_WORDS_POOL, ...UNIT_7_VOCAB_WORDS_EXTENDED];
      const allVocabQs = [...UNIT_7_VOCAB_POOL, ...UNIT_7_VOCAB_POOL_EXTENDED];
      return {
        words: sampleUniqueWords(allVocabWords, 10, userId, 7),
        questions: sampleUniqueQuestions(allVocabQs, 10, userId, 'u7_vocab')
      };
    }
    if (sectionType === 'reading') {
      const option = sampleUniquePassageU7(userId);
      return {
        readingPassage: option,
        questions: option.questions.map(shuffleQuestionOptions)
      };
    }
    if (sectionType === 'listening') {
      const option = sampleUniqueDialogueU7(userId);
      return {
        listeningDialogue: option,
        questions: option.questions.map(shuffleQuestionOptions)
      };
    }
    if (sectionType === 'game') {
      return { questions: sampleUniqueQuestions(UNIT_7_GAME_POOL, 10, userId, 'u7_game') };
    }
  }

  if (unitId === 8) {
    if (sectionType === 'vocabulary') {
      const allVocabWords = [...UNIT_8_VOCAB_WORDS_POOL, ...UNIT_8_VOCAB_WORDS_EXTENDED];
      const allVocabQs = [...UNIT_8_VOCAB_POOL, ...UNIT_8_VOCAB_POOL_EXTENDED];
      return {
        words: sampleUniqueWords(allVocabWords, 10, userId, 8),
        questions: sampleUniqueQuestions(allVocabQs, 10, userId, 'u8_vocab')
      };
    }
    if (sectionType === 'reading') {
      const option = sampleUniquePassageU8(userId);
      return {
        readingPassage: option,
        questions: option.questions.map(shuffleQuestionOptions)
      };
    }
    if (sectionType === 'listening') {
      const option = sampleUniqueDialogueU8(userId);
      return {
        listeningDialogue: option,
        questions: option.questions.map(shuffleQuestionOptions)
      };
    }
    if (sectionType === 'game') {
      return { questions: sampleUniqueQuestions(UNIT_8_GAME_POOL, 10, userId, 'u8_game') };
    }
  }

  if (unitId === 9) {
    if (sectionType === 'vocabulary') {
      const allVocabWords = [...UNIT_9_VOCAB_WORDS_POOL, ...UNIT_9_VOCAB_WORDS_EXTENDED];
      const allVocabQs = [...UNIT_9_VOCAB_POOL, ...UNIT_9_VOCAB_POOL_EXTENDED];
      return {
        words: sampleUniqueWords(allVocabWords, 10, userId, 9),
        questions: sampleUniqueQuestions(allVocabQs, 10, userId, 'u9_vocab')
      };
    }
    if (sectionType === 'reading') {
      const option = sampleUniquePassageU9(userId);
      return {
        readingPassage: option,
        questions: option.questions.map(shuffleQuestionOptions)
      };
    }
    if (sectionType === 'listening') {
      const option = sampleUniqueDialogueU9(userId);
      return {
        listeningDialogue: option,
        questions: option.questions.map(shuffleQuestionOptions)
      };
    }
    if (sectionType === 'game') {
      return { questions: sampleUniqueQuestions(UNIT_9_GAME_POOL, 10, userId, 'u9_game') };
    }
  }

  if (unitId === 10) {
    if (sectionType === 'vocabulary') {
      const allVocabWords = [...UNIT_10_VOCAB_WORDS_POOL, ...UNIT_10_VOCAB_WORDS_EXTENDED];
      const allVocabQs = [...UNIT_10_VOCAB_POOL, ...UNIT_10_VOCAB_POOL_EXTENDED];
      return {
        words: sampleUniqueWords(allVocabWords, 10, userId, 10),
        questions: sampleUniqueQuestions(allVocabQs, 10, userId, 'u10_vocab')
      };
    }
    if (sectionType === 'reading') {
      const option = sampleUniquePassageU10(userId);
      return {
        readingPassage: option,
        questions: option.questions.map(shuffleQuestionOptions)
      };
    }
    if (sectionType === 'listening') {
      const option = sampleUniqueDialogueU10(userId);
      return {
        listeningDialogue: option,
        questions: option.questions.map(shuffleQuestionOptions)
      };
    }
    if (sectionType === 'game') {
      return { questions: sampleUniqueQuestions(UNIT_10_GAME_POOL, 10, userId, 'u10_game') };
    }
  }

  if (unitId === 11) {
    if (sectionType === 'vocabulary') {
      const allVocabWords = [...UNIT_11_VOCAB_WORDS_POOL, ...UNIT_11_VOCAB_WORDS_EXTENDED];
      const allVocabQs = [...UNIT_11_VOCAB_POOL, ...UNIT_11_VOCAB_POOL_EXTENDED];
      return {
        words: sampleUniqueWords(allVocabWords, 10, userId, 11),
        questions: sampleUniqueQuestions(allVocabQs, 10, userId, 'u11_vocab')
      };
    }
    if (sectionType === 'reading') {
      const option = sampleUniquePassageU11(userId);
      return {
        readingPassage: option,
        questions: option.questions.map(shuffleQuestionOptions)
      };
    }
    if (sectionType === 'listening') {
      const option = sampleUniqueDialogueU11(userId);
      return {
        listeningDialogue: option,
        questions: option.questions.map(shuffleQuestionOptions)
      };
    }
    if (sectionType === 'game') {
      return { questions: sampleUniqueQuestions(UNIT_11_GAME_POOL, 10, userId, 'u11_game') };
    }
  }

  if (unitId === 12) {
    if (sectionType === 'vocabulary') {
      const allVocabWords = [...UNIT_12_VOCAB_WORDS_POOL, ...UNIT_12_VOCAB_WORDS_EXTENDED];
      const allVocabQs = [...UNIT_12_VOCAB_POOL, ...UNIT_12_VOCAB_POOL_EXTENDED];
      return {
        words: sampleUniqueWords(allVocabWords, 10, userId, 12),
        questions: sampleUniqueQuestions(allVocabQs, 10, userId, 'u12_vocab')
      };
    }
    if (sectionType === 'reading') {
      const option = sampleUniquePassageU12(userId);
      return {
        readingPassage: option,
        questions: option.questions.map(shuffleQuestionOptions)
      };
    }
    if (sectionType === 'listening') {
      const option = sampleUniqueDialogueU12(userId);
      return {
        listeningDialogue: option,
        questions: option.questions.map(shuffleQuestionOptions)
      };
    }
    if (sectionType === 'game') {
      return { questions: sampleUniqueQuestions(UNIT_12_GAME_POOL, 10, userId, 'u12_game') };
    }
  }

  return { questions: [] };
}
