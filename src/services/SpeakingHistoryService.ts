import { UserProfile } from '../types';

export const normalizeSpeakingSentence = (str: string): string => {
  if (!str) return '';
  return str
    .toLowerCase()
    .replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F000}-\u{1F02F}\u{1F0A0}-\u{1F0FF}\u{1F100}-\u{1F64F}\u{1F680}-\u{1F6FF}]/gu, '') // remove emojis
    .replace(/[^a-z0-9\s]/g, '') // remove punctuation: . , ? ! ' " : ; - etc.
    .replace(/\s+/g, ' ')
    .trim();
};

export class SpeakingHistoryService {
  private static getStorageKey(studentId: string): string {
    const cleanId = (studentId || 'default_student')
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_-]/g, '_');
    return `octareng_speaking_history_${cleanId}`;
  }

  public static getStudentId(user?: UserProfile | null): string {
    return user?.id || user?.email || 'default_student';
  }

  public static getUsedSentences(studentId: string, topicId?: string): string[] {
    if (typeof window === 'undefined') return [];
    try {
      const key = this.getStorageKey(studentId);
      const raw = localStorage.getItem(key);
      if (!raw) return [];
      const parsed: Record<string, string[]> = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return [];

      if (topicId) {
        return Array.isArray(parsed[topicId]) ? parsed[topicId] : [];
      }

      // Return all topics combined
      const all: string[] = [];
      Object.values(parsed).forEach(list => {
        if (Array.isArray(list)) {
          all.push(...list);
        }
      });
      return all;
    } catch (e) {
      console.warn('Error reading speaking history from localStorage:', e);
      return [];
    }
  }

  public static isSentenceUsed(sentence: string, usedList: string[]): boolean {
    if (!sentence || !Array.isArray(usedList) || usedList.length === 0) return false;
    const norm = normalizeSpeakingSentence(sentence);
    if (!norm) return false;
    return usedList.some(item => normalizeSpeakingSentence(item) === norm);
  }

  public static recordUsedSentence(studentId: string, topicId: string, sentence: string): void {
    if (typeof window === 'undefined' || !sentence || !topicId) return;
    const cleanSentence = sentence.trim();
    if (!cleanSentence) return;

    try {
      const key = this.getStorageKey(studentId);
      const raw = localStorage.getItem(key);
      const data: Record<string, string[]> = raw ? JSON.parse(raw) : {};

      const currentList: string[] = Array.isArray(data[topicId]) ? data[topicId] : [];
      const norm = normalizeSpeakingSentence(cleanSentence);

      const alreadyExists = currentList.some(item => normalizeSpeakingSentence(item) === norm);
      if (!alreadyExists) {
        currentList.push(cleanSentence);
        data[topicId] = currentList;
        localStorage.setItem(key, JSON.stringify(data));
      }
    } catch (e) {
      console.warn('Error saving speaking sentence to history:', e);
    }
  }

  public static clearHistory(studentId: string, topicId?: string): void {
    if (typeof window === 'undefined') return;
    try {
      const key = this.getStorageKey(studentId);
      if (topicId) {
        const raw = localStorage.getItem(key);
        if (raw) {
          const data = JSON.parse(raw);
          delete data[topicId];
          localStorage.setItem(key, JSON.stringify(data));
        }
      } else {
        localStorage.removeItem(key);
      }
    } catch (e) {}
  }
}
