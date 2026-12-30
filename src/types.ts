export type LessonType = 
  | 'VOCABULARY' 
  | 'GRAMMAR' 
  | 'LISTENING' 
  | 'SPEAKING' 
  | 'READING' 
  | 'WRITING' 
  | 'MINI_QUIZ' 
  | 'BOSS_CHALLENGE';

export type QuestionType = 
  | 'MULTIPLE_CHOICE' 
  | 'TRUE_FALSE' 
  | 'DRAG_DROP' 
  | 'MATCHING' 
  | 'TYPING' 
  | 'SPEAKING' 
  | 'LISTENING' 
  | 'IMAGE_SELECT' 
  | 'SENTENCE_BUILDING';

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  className: string; // e.g. "Lớp 8A1"
  avatar: string;
  level: number;
  xp: number;
  coins: number;
  hearts: number;
  maxHearts: number;
  streak: number;
  lastActiveDate: string;
  completedLessons: string[]; // lesson IDs
  completedVocabulary?: string[];
  completedGrammar?: string[];
  completedReading?: string[];
  completedListening?: string[];
  completedWriting?: string[];
  completedSpeaking?: string[];
  lessonStars: Record<string, number>; // lessonID -> stars (1-3)
  lessonScores?: Record<string, number>; // lessonID -> score (0-100)
  unlockedUnits: number[]; // unit IDs
  totalStudyTime?: number; // total study time in minutes
  badges: string[]; // badge IDs
  unlockedItems?: string[]; // shop/chest items (e.g. 'heart_pack', 'streak_freeze', 'badge_special', 'avatar_frame_special', 'trophy_unit_master', 'badge_super_learner', 'title_legendary')
  activeFrame?: string; // active avatar frame ID (e.g. 'avatar_frame_special')
  activeTitle?: string; // active title (e.g. '🌟 Đại Sứ Anh Ngữ Octar')
  streakFreezeCount?: number; // number of streak freezes owned
  unlockedCoinMilestones?: string[]; // IDs of achieved coin milestones (e.g. 'milestone_coins_500', 'milestone_coins_1000')
  history: LearningHistoryItem[];
  settings: UserSettings;
  unitProgress?: Record<number, UnitTopicProgress>;
  unitTopicProgress?: Record<number, UnitTopicProgress>;
}

export type UnitSectionType = 'VOCABULARY' | 'GRAMMAR' | 'READING' | 'LISTENING' | 'SENTENCE' | 'WRITING' | 'GAME';

export interface UnitTopicProgress {
  unitId: number;
  vocabScore: number;
  vocabularyScore?: number;
  grammarScore: number;
  readingScore: number;
  listeningScore?: number;
  sentenceScore: number;
  writingScore: number;
  gameScore: number;
  totalScore: number; // Sum out of 600 or 700
  stars?: number;
  unlockedSections: UnitSectionType[];
  isCompleted: boolean;
  completedAt?: string;
  lastCompletedAt?: string;
  writingFeedback?: {
    text: string;
    score: number;
    feedback: string;
    suggestions: string[];
    submittedAt: string;
  };
}

export interface ListeningDialogueLine {
  speaker: string;
  text: string;
  textVi?: string;
  translation?: string;
  avatarEmoji?: string;
}

export interface UnitTopicComprehensive {
  id: number;
  number: number;
  title: string;
  titleVi: string;
  topic: string;
  description: string;
  icon: string;
  color: string;
  
  // 1. Vocabulary
  vocabularySection: {
    title: string;
    words: VocabWord[];
    practiceQuestions: Question[];
  };
  
  // 2. Grammar
  grammarSection: {
    title: string;
    rules: GrammarRule[];
    practiceQuestions: Question[];
  };
  
  // 3. Reading Comprehension
  readingSection: {
    title: string;
    passageEn: string;
    passageVi: string;
    wordCount: number;
    questions: Question[];
  };

  // 4. Listening Comprehension (Bài nghe hội thoại)
  listeningSection?: {
    title: string;
    description?: string;
    dialogue: ListeningDialogueLine[];
    questions: Question[];
  };
  
  // 5. Sentence Completion
  sentenceSection: {
    title: string;
    instruction: string;
    questions: Question[];
  };
  
  // 6. Short Essay Writing
  writingSection: {
    title: string;
    prompt: string;
    promptVi: string;
    targetWords: number; // e.g. 50-80
    suggestedKeywords: string[];
    suggestedStructures: string[];
    guide: string;
    sampleEssay?: string;
  };
  
  // 7. Review Mini-game
  gameSection: {
    gameType: 'ROCKET_RACE' | 'WORD_MATCH' | 'STAR_CATCHER' | 'SPEED_QUIZ';
    title: string;
    description: string;
    gameQuestions: Question[];
    pairs?: { id: string; left: string; right: string }[];
  };
}

export interface UserSettings {
  theme: 'light' | 'dark';
  language: 'vi' | 'en';
  notifications: boolean;
  soundEffects: boolean;
  bgMusic: boolean;
  reminderEnabled?: boolean;
  reminderTime?: string; // e.g. "20:00"
}

export interface LearningHistoryItem {
  id: string;
  lessonId: string;
  lessonTitle: string;
  unitTitle: string;
  completedAt: string;
  score: number;
  xpEarned: number;
  coinsEarned: number;
}

export interface VocabWord {
  id: string;
  word: string;
  phonetic?: string;
  pronunciation?: string;
  meaning: string;
  exampleEn?: string;
  exampleVi?: string;
  example?: string;
  imageUrl?: string;
  audioUrl?: string;
  partOfSpeech?: string;
  type?: string;
}

export interface GrammarRule {
  id: string;
  title: string;
  explanation: string; // Vietnamese explanation
  formula?: string;
  examples: { en: string; vi: string }[];
  note?: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  prompt: string; // Vietnamese prompt or instruction
  content?: string; // Sentence or passage or audio transcript
  options?: string[];
  correctAnswer: string | string[] | number;
  explanation: string;
  audioText?: string;
  imageUrl?: string;
  matchPairs?: { id: string; left: string; right: string }[];
  wordsToOrder?: string[];
}

export interface Lesson {
  id: string;
  unitId: number;
  unitNumber: number;
  title: string;
  titleVi: string;
  type: LessonType;
  description: string;
  icon: string;
  xpReward: number;
  coinReward: number;
  vocabularies?: VocabWord[];
  grammarRules?: GrammarRule[];
  readingPassage?: { title: string; text: string; translation: string };
  listeningScript?: { audioText: string; title: string };
  questions: Question[];
  isBossLesson?: boolean;
  bossName?: string;
  bossHp?: number;
}

export interface Unit {
  id: number;
  number: number;
  title: string;
  titleVi: string;
  topic: string;
  description: string;
  icon: string;
  color: string;
  lessons: Lesson[];
}

export interface Mission {
  id: string;
  title: string;
  description: string;
  type: 'DAILY' | 'WEEKLY' | 'MONTHLY';
  target: number;
  current: number;
  xpReward: number;
  coinReward: number;
  completed: boolean;
  claimed: boolean;
  icon: string;
}

export interface AchievementBadge {
  id: string;
  name: string;
  description: string;
  category: 'STREAK' | 'LESSONS' | 'ACCURACY' | 'BOSS' | 'COINS';
  tier: 'BRONZE' | 'SILVER' | 'GOLD' | 'SPECIAL';
  icon: string;
  requiredValue: number;
  currentValue: number;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface LeaderboardUser {
  id: string;
  name: string;
  email?: string;
  className: string;
  avatar: string;
  level: number;
  xp: number;
  rank: number;
  isCurrentUser?: boolean;
  weeklyStreak: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'herobot';
  text: string;
  timestamp: Date;
  isHint?: boolean;
  recommendedLessonId?: string;
}

export interface LuckyWheelPrize {
  id: string;
  label: string;
  type: 'COINS' | 'XP' | 'HEART' | 'CHEST';
  amount: number;
  color: string;
  icon: string;
}

export interface CoinMilestone {
  id: string;
  targetCoins: number;
  rewardType: 'BADGE' | 'TITLE';
  title: string;
  rewardName: string;
  rewardCode: string;
  iconEmoji: string;
  description: string;
  color: string;
  bgColor: string;
  borderColor: string;
}
