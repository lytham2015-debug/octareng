import type { Question } from '../types';

export interface AnswerEvidence {
  questionId: string;
  questionType: string;
  prompt: string;
  content: string;
  options: string[];
  answer: string | null;
  expectedAnswer: string;
  correct: boolean;
  feedback: string;
}

export interface WritingEvidence {
  prompt: string;
  text: string;
  feedback: string;
  correctedText: string;
  strengths: string;
  improvements: string;
  suggestions: string[];
  assessment: 'automated' | 'fallback';
}

export interface AttemptDetails {
  durationSeconds: number;
  answers: AnswerEvidence[];
  writing?: WritingEvidence;
}

export interface LearningAttempt {
  schemaVersion: 1;
  id: string;
  studentId: string;
  kind: 'lesson' | 'unit-section' | 'speaking';
  activityId: string;
  unitId: number | null;
  title: string;
  section: string;
  submittedAt: string;
  score: number;
  durationSeconds: number;
  answers: AnswerEvidence[];
  writing?: WritingEvidence;
}

// Store the displayed question as well as its ID: regenerated question IDs are not sufficient evidence.
export const evidenceText = (value: unknown, max = 2000): string => {
  const text = Array.isArray(value) ? value.map(String).join(' | ') : String(value ?? '');
  return text.length <= max ? text : text.slice(0, max - 1) + '…';
};

export function answerEvidence(question: Question, answer: unknown, correct: boolean, feedback?: unknown): AnswerEvidence {
  return {
    questionId: evidenceText(question.id, 250),
    questionType: question.type,
    prompt: evidenceText(question.prompt),
    content: evidenceText(question.content || question.audioText),
    options: (question.options || []).slice(0, 20).map(option => evidenceText(option, 250)),
    answer: answer === null || answer === undefined ? null : evidenceText(answer),
    expectedAnswer: evidenceText(question.correctAnswer),
    correct,
    feedback: evidenceText(feedback ?? question.explanation)
  };
}

export function sectionAnswers(questions: Question[], answers: Record<string, string>, ordered?: Record<string, string[]>): AnswerEvidence[] {
  return questions.map(q => {
    const sentence = q.type === 'SENTENCE_BUILDING' && ordered !== undefined;
    const answer = sentence ? (ordered[q.id] || []).join(' ').trim() || null : answers[q.id] ?? null;
    const correct = answer !== null && (sentence
      ? answer.toLowerCase() === String(q.correctAnswer).toLowerCase()
      : answer === q.correctAnswer);
    return answerEvidence(q, answer, correct);
  });
}

export const elapsedSeconds = (startedAt: number): number =>
  Math.min(86400, Math.max(0, Math.round((Date.now() - startedAt) / 1000)));

export function writingEvidence(prompt: string, text: string, result: {
  feedback?: string; correctedText?: string; strengths?: string; improvements?: string;
  suggestions?: string[]; isFallback?: boolean;
}): WritingEvidence {
  return {
    prompt: evidenceText(prompt), text: evidenceText(text, 12000),
    feedback: evidenceText(result.feedback, 12000),
    correctedText: evidenceText(result.correctedText, 12000),
    strengths: evidenceText(result.strengths, 4000), improvements: evidenceText(result.improvements, 4000),
    suggestions: Array.isArray(result.suggestions) ? result.suggestions.slice(0, 20).map(x => evidenceText(x, 1000)) : [],
    assessment: result.isFallback ? 'fallback' : 'automated'
  };
}
