import { getGS8Scope, OFFICIAL_TEXTBOOK_URL } from '../../data/globalSuccess8Scope';
import React, { useState, useRef, useEffect } from 'react';
import { UnitTopicComprehensive, UserProfile, UnitTopicProgress } from '../../types';
import { UserService } from '../../services/UserService';
import { elapsedSeconds, sectionAnswers, writingEvidence } from '../../services/LearningAttempt';
import { AIService } from '../../services/AIService';
import { sounds } from '../../utils/soundEffects';
import { fireCoinsBurst, fireLuckyStarsBurst } from '../../utils/confetti';
import { generateDynamicUnitData, generateSectionQuestions } from '../../services/unitQuestionBank';
import { 
  X, 
  BookOpen, 
  Edit3, 
  FileText, 
  Puzzle, 
  PenTool, 
  Gamepad2, 
  CheckCircle2, 
  Sparkles, 
  Volume2, 
  ArrowRight, 
  RefreshCw, 
  Trophy, 
  Star, 
  ChevronRight,
  Send,
  HelpCircle,
  Lightbulb,
  Award,
  Headphones,
  Play,
  Square,
  Flame,
  Heart,
  RotateCcw,
  Zap,
  Shuffle
} from 'lucide-react';

interface UnitTopicRunnerScreenProps {
  unit: UnitTopicComprehensive;
  user: UserProfile;
  initialTab?: TabType;
  onClose: () => void;
  onUserUpdate: (user: UserProfile) => void;
}

type TabType = 'overview' | 'vocabulary' | 'grammar' | 'reading' | 'listening' | 'sentence' | 'writing' | 'game';

export const UnitTopicRunnerScreen: React.FC<UnitTopicRunnerScreenProps> = ({
  unit,
  user,
  initialTab = 'overview',
  onClose,
  onUserUpdate
}) => {
  const [currentTab, setCurrentTab] = useState<TabType>(initialTab);
  const [unitProgress, setUnitProgress] = useState<UnitTopicProgress>(() => 
    UserService.getUnitTopicProgress(unit.id)
  );

  const curriculum = getGS8Scope(unit.id);
  // Dynamic Unit Data state: generates fresh questions capped at max 10 questions per section
  const [activeUnit, setActiveUnit] = useState<UnitTopicComprehensive>(() => {
    const raw = generateDynamicUnitData(unit, user?.id);
    return {
      ...raw,
      vocabularySection: {
        ...raw.vocabularySection,
        practiceQuestions: (raw.vocabularySection?.practiceQuestions || []).slice(0, 10)
      },
      grammarSection: {
        ...raw.grammarSection,
        practiceQuestions: (raw.grammarSection?.practiceQuestions || []).slice(0, 10)
      },
      readingSection: {
        ...raw.readingSection,
        questions: (raw.readingSection?.questions || []).slice(0, 10)
      },
      listeningSection: raw.listeningSection ? {
        ...raw.listeningSection,
        questions: (raw.listeningSection?.questions || []).slice(0, 10)
      } : raw.listeningSection,
      sentenceSection: {
        ...raw.sentenceSection,
        questions: (raw.sentenceSection?.questions || []).slice(0, 10)
      },
      gameSection: {
        ...raw.gameSection,
        gameQuestions: (raw.gameSection?.gameQuestions || []).slice(0, 10)
      }
    };
  });

  // 10/10 questions completion celebration state
  const [tenQuestionsCelebration, setTenQuestionsCelebration] = useState<{
    show: boolean;
    sectionTitle: string;
  } | null>(null);

  // Guard to prevent multiple reward additions for the same attempt
  const submittedSectionAttemptsRef = useRef<Record<string, boolean>>({});
  const sectionStarted = useRef<Record<string, number>>({});
  const writingInFlight = useRef(false);
  useEffect(() => {
    if (currentTab !== 'overview' && !sectionStarted.current[currentTab]) sectionStarted.current[currentTab] = Date.now();
  }, [currentTab]);
  const sectionDuration = (section: string) => elapsedSeconds(sectionStarted.current[section] || Date.now());

  const triggerTenQuestionsCelebration = (sectionTitle: string) => {
    sounds.playCelebrationFanfare();
    fireLuckyStarsBurst();
    setTenQuestionsCelebration({
      show: true,
      sectionTitle
    });
  };

  useEffect(() => {
    if (tenQuestionsCelebration?.show) {
      const timer = setTimeout(() => {
        setTenQuestionsCelebration(null);
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, [tenQuestionsCelebration]);

  // Vocabulary Section state
  const [vocabIndex, setVocabIndex] = useState(0);
  const [vocabQuizAnswers, setVocabQuizAnswers] = useState<Record<string, string>>({});
  const [vocabSubmitted, setVocabSubmitted] = useState(false);
  const [vocabScore, setVocabScore] = useState<number | null>(null);

  // Grammar Section state
  const [grammarQuizAnswers, setGrammarQuizAnswers] = useState<Record<string, string>>({});
  const [grammarOrderWordsMap, setGrammarOrderWordsMap] = useState<Record<string, string[]>>({});
  const [grammarSubmitted, setGrammarSubmitted] = useState(false);
  const [grammarScore, setGrammarScore] = useState<number | null>(null);

  // Reading Section state
  const [readingAnswers, setReadingAnswers] = useState<Record<string, string>>({});
  const [showViReading, setShowViReading] = useState(false);
  const [readingSubmitted, setReadingSubmitted] = useState(false);
  const [readingScore, setReadingScore] = useState<number | null>(null);

  // Listening Section state
  const [listeningAnswers, setListeningAnswers] = useState<Record<string, string>>({});
  const [showViListening, setShowViListening] = useState(false);
  const [activeListeningIndex, setActiveListeningIndex] = useState<number | null>(null);
  const [isPlayingAllDialogue, setIsPlayingAllDialogue] = useState(false);
  const [listeningSubmitted, setListeningSubmitted] = useState(false);
  const [listeningScore, setListeningScore] = useState<number | null>(null);

  // Sentence Completion state
  const [sentenceAnswers, setSentenceAnswers] = useState<Record<string, string>>({});
  const [sentenceOrderWordsMap, setSentenceOrderWordsMap] = useState<Record<string, string[]>>({});
  const [sentenceSubmitted, setSentenceSubmitted] = useState(false);
  const [sentenceScore, setSentenceScore] = useState<number | null>(null);

  // Writing Section state
  const [writingEssay, setWritingEssay] = useState('');
  const [writingFeedback, setWritingFeedback] = useState<string | null>(null);
  const [writingScore, setWritingScore] = useState<number | null>(null);
  const [writingDetails, setWritingDetails] = useState<{
    strengths?: string;
    improvements?: string;
    correctedText?: string;
    suggestions?: string[];
  } | null>(null);
  const [isEvaluatingWriting, setIsEvaluatingWriting] = useState(false);
  const [evaluatingStep, setEvaluatingStep] = useState(0);
  const [showSampleEssay, setShowSampleEssay] = useState(false);
  const writingFeedbackRef = useRef<HTMLDivElement | null>(null);

  // Mini-game Section state
  const [gameAnswers, setGameAnswers] = useState<Record<string, string>>({});
  const [gameSubmitted, setGameSubmitted] = useState(false);
  const [gameScore, setGameScore] = useState<number | null>(null);
  const [gameState, setGameState] = useState<'lobby' | 'playing' | 'completed'>('lobby');
  const [gameActiveIndex, setGameActiveIndex] = useState(0);
  const [gameStreak, setGameStreak] = useState(0);
  const [gameMaxStreak, setGameMaxStreak] = useState(0);
  const [gameLives, setGameLives] = useState(3);

  // Text to Speech
  const speakText = (text: string) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Section Dynamic Regeneration Handlers
  const handleRegenerateVocab = () => {
    sounds.playClick();
    submittedSectionAttemptsRef.current['vocabulary'] = false;
    sectionStarted.current['vocabulary'] = Date.now();
    const res = generateSectionQuestions(unit.id, 'vocabulary', user?.id);
    if (res.questions && res.questions.length > 0) {
      setActiveUnit(prev => ({
        ...prev,
        vocabularySection: {
          ...prev.vocabularySection,
          words: res.words && res.words.length > 0 ? res.words : prev.vocabularySection.words,
          practiceQuestions: (res.questions || []).slice(0, 10)
        }
      }));
    }
    setVocabIndex(0);
    setVocabQuizAnswers({});
    setVocabSubmitted(false);
    setVocabScore(null);
  };

  const handleRegenerateGrammar = () => {
    sounds.playClick();
    submittedSectionAttemptsRef.current['grammar'] = false;
    sectionStarted.current['grammar'] = Date.now();
    const res = generateSectionQuestions(unit.id, 'grammar', user?.id);
    if (res.questions && res.questions.length > 0) {
      setActiveUnit(prev => ({
        ...prev,
        grammarSection: {
          ...prev.grammarSection,
          practiceQuestions: (res.questions || []).slice(0, 10)
        }
      }));
    }
    setGrammarQuizAnswers({});
    setGrammarOrderWordsMap({});
    setGrammarSubmitted(false);
    setGrammarScore(null);
  };

  const handleRegenerateReading = () => {
    sounds.playClick();
    submittedSectionAttemptsRef.current['reading'] = false;
    sectionStarted.current['reading'] = Date.now();
    const res = generateSectionQuestions(unit.id, 'reading', user?.id);
    if (res.readingPassage && res.questions && res.questions.length > 0) {
      setActiveUnit(prev => ({
        ...prev,
        readingSection: {
          ...prev.readingSection,
          title: res.readingPassage!.title,
          passageEn: res.readingPassage!.passageEn,
          passageVi: res.readingPassage!.passageVi,
          wordCount: res.readingPassage!.wordCount,
          questions: (res.questions || []).slice(0, 10)
        }
      }));
    }
    setReadingAnswers({});
    setReadingSubmitted(false);
    setReadingScore(null);
  };

  const handleRegenerateListening = () => {
    sounds.playClick();
    stopDialogueAudio();
    submittedSectionAttemptsRef.current['listening'] = false;
    sectionStarted.current['listening'] = Date.now();
    const res = generateSectionQuestions(unit.id, 'listening', user?.id);
    if (res.listeningDialogue && res.questions && res.questions.length > 0) {
      setActiveUnit(prev => ({
        ...prev,
        listeningSection: {
          title: res.listeningDialogue!.title,
          description: res.listeningDialogue!.description,
          dialogue: res.listeningDialogue!.dialogue,
          questions: (res.questions || []).slice(0, 10)
        }
      }));
    }
    setListeningAnswers({});
    setListeningSubmitted(false);
    setListeningScore(null);
    setActiveListeningIndex(null);
    setIsPlayingAllDialogue(false);
  };

  const handleRegenerateSentence = () => {
    sounds.playClick();
    submittedSectionAttemptsRef.current['sentence'] = false;
    sectionStarted.current['sentence'] = Date.now();
    const res = generateSectionQuestions(unit.id, 'sentence', user?.id);
    if (res.questions && res.questions.length > 0) {
      setActiveUnit(prev => ({
        ...prev,
        sentenceSection: {
          ...prev.sentenceSection,
          questions: (res.questions || []).slice(0, 10)
        }
      }));
    }
    setSentenceAnswers({});
    setSentenceOrderWordsMap({});
    setSentenceSubmitted(false);
    setSentenceScore(null);
  };

  const restartMiniGame = () => {
    sounds.playClick();
    submittedSectionAttemptsRef.current['game'] = false;
    sectionStarted.current['game'] = Date.now();
    const res = generateSectionQuestions(unit.id, 'game', user?.id);
    if (res.questions && res.questions.length > 0) {
      setActiveUnit(prev => ({
        ...prev,
        gameSection: {
          ...prev.gameSection,
          gameQuestions: (res.questions || []).slice(0, 10)
        }
      }));
    }
    setGameAnswers({});
    setGameSubmitted(false);
    setGameScore(null);
    setGameActiveIndex(0);
    setGameStreak(0);
    setGameMaxStreak(0);
    setGameLives(3);
    setGameState('playing');
  };

  const handleRegenerateAll = () => {
    sounds.playClick();
    stopDialogueAudio();
    submittedSectionAttemptsRef.current = {};
    sectionStarted.current = { [currentTab]: Date.now() };
    const raw = generateDynamicUnitData(unit, user?.id);
    setActiveUnit({
      ...raw,
      vocabularySection: {
        ...raw.vocabularySection,
        practiceQuestions: (raw.vocabularySection?.practiceQuestions || []).slice(0, 10)
      },
      grammarSection: {
        ...raw.grammarSection,
        practiceQuestions: (raw.grammarSection?.practiceQuestions || []).slice(0, 10)
      },
      readingSection: {
        ...raw.readingSection,
        questions: (raw.readingSection?.questions || []).slice(0, 10)
      },
      listeningSection: raw.listeningSection ? {
        ...raw.listeningSection,
        questions: (raw.listeningSection?.questions || []).slice(0, 10)
      } : raw.listeningSection,
      sentenceSection: {
        ...raw.sentenceSection,
        questions: (raw.sentenceSection?.questions || []).slice(0, 10)
      },
      gameSection: {
        ...raw.gameSection,
        gameQuestions: (raw.gameSection?.gameQuestions || []).slice(0, 10)
      }
    });
    setVocabQuizAnswers({});
    setVocabSubmitted(false);
    setVocabScore(null);
    setGrammarQuizAnswers({});
    setGrammarOrderWordsMap({});
    setGrammarSubmitted(false);
    setGrammarScore(null);
    setReadingAnswers({});
    setReadingSubmitted(false);
    setReadingScore(null);
    setListeningAnswers({});
    setListeningSubmitted(false);
    setListeningScore(null);
    setSentenceAnswers({});
    setSentenceOrderWordsMap({});
    setSentenceSubmitted(false);
    setSentenceScore(null);
    setGameAnswers({});
    setGameSubmitted(false);
    setGameScore(null);
    setGameState('lobby');
    setGameActiveIndex(0);
    setGameStreak(0);
    setGameMaxStreak(0);
    setGameLives(3);
  };

  // Section 1: Submit Vocabulary
  const handleSubmitVocabQuiz = () => {
    if (vocabSubmitted || submittedSectionAttemptsRef.current['vocabulary']) return;
    submittedSectionAttemptsRef.current['vocabulary'] = true;

    sounds.playClick();
    const questions = (activeUnit.vocabularySection.practiceQuestions || []).slice(0, 10);
    let correctCount = 0;
    questions.forEach((q) => {
      if (vocabQuizAnswers[q.id] === q.correctAnswer) {
        correctCount += 1;
      }
    });

    const score = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 100;
    setVocabScore(score);
    setVocabSubmitted(true);

    const completedCount = questions.filter((q) => vocabQuizAnswers[q.id] !== undefined).length;
    const isCompletedTenOfTen = questions.length === 10 && completedCount === 10;

    if (isCompletedTenOfTen) {
      triggerTenQuestionsCelebration('Từ vựng (Vocabulary)');
    }

    const xpEarned = Math.round(score * 0.5) + 15;
    const coinsEarned = score >= 80 ? 10 : 5;

    const result = UserService.recordUnitTopicSectionCompletion(
      unit.id,
      unit.title,
      'vocabulary',
      'Từ vựng (Vocabulary)',
      score,
      xpEarned,
      coinsEarned,
      { durationSeconds: sectionDuration('vocabulary'), answers: sectionAnswers(questions, vocabQuizAnswers) }
    );

    setUnitProgress(result.progress);
    onUserUpdate(result.user);
  };

  // Section 2: Submit Grammar
  const handleSubmitGrammar = () => {
    if (grammarSubmitted || submittedSectionAttemptsRef.current['grammar']) return;
    submittedSectionAttemptsRef.current['grammar'] = true;

    sounds.playClick();
    const questions = (activeUnit.grammarSection.practiceQuestions || []).slice(0, 10);
    let correctCount = 0;

    questions.forEach((q) => {
      if (q.type === 'SENTENCE_BUILDING') {
        const assembled = (grammarOrderWordsMap[q.id] || []).join(' ').trim();
        if (assembled.toLowerCase() === String(q.correctAnswer).toLowerCase()) {
          correctCount += 1;
        }
      } else {
        if (grammarQuizAnswers[q.id] === q.correctAnswer) {
          correctCount += 1;
        }
      }
    });

    const score = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 100;
    setGrammarScore(score);
    setGrammarSubmitted(true);

    const completedCount = questions.filter((q) => 
      q.type === 'SENTENCE_BUILDING'
        ? (grammarOrderWordsMap[q.id] || []).length > 0
        : grammarQuizAnswers[q.id] !== undefined
    ).length;
    const isCompletedTenOfTen = questions.length === 10 && completedCount === 10;

    if (isCompletedTenOfTen) {
      triggerTenQuestionsCelebration('Ngữ pháp (Grammar)');
    }

    const xpEarned = Math.round(score * 0.5) + 15;
    const coinsEarned = score >= 80 ? 10 : 5;

    const result = UserService.recordUnitTopicSectionCompletion(
      unit.id,
      unit.title,
      'grammar',
      'Ngữ pháp (Grammar)',
      score,
      xpEarned,
      coinsEarned,
      { durationSeconds: sectionDuration('grammar'), answers: sectionAnswers(questions, grammarQuizAnswers, grammarOrderWordsMap) }
    );

    setUnitProgress(result.progress);
    onUserUpdate(result.user);
  };

  // Section 3: Submit Reading
  const handleSubmitReading = () => {
    if (readingSubmitted || submittedSectionAttemptsRef.current['reading']) return;
    submittedSectionAttemptsRef.current['reading'] = true;

    sounds.playClick();
    const questions = (activeUnit.readingSection.questions || []).slice(0, 10);
    let correctCount = 0;

    questions.forEach((q) => {
      if (readingAnswers[q.id] === q.correctAnswer) {
        correctCount += 1;
      }
    });

    const score = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 100;
    setReadingScore(score);
    setReadingSubmitted(true);

    const completedCount = questions.filter((q) => readingAnswers[q.id] !== undefined).length;
    const isCompletedTenOfTen = questions.length === 10 && completedCount === 10;

    if (isCompletedTenOfTen) {
      triggerTenQuestionsCelebration('Đọc hiểu (Reading Comprehension)');
    }

    const xpEarned = Math.round(score * 0.5) + 15;
    const coinsEarned = score >= 80 ? 10 : 5;

    const result = UserService.recordUnitTopicSectionCompletion(
      unit.id,
      unit.title,
      'reading',
      'Đọc hiểu (Reading Comprehension)',
      score,
      xpEarned,
      coinsEarned,
      { durationSeconds: sectionDuration('reading'), answers: sectionAnswers(questions, readingAnswers) }
    );

    setUnitProgress(result.progress);
    onUserUpdate(result.user);
  };

  // Section 4: Dialogue Audio Playback
  const stopDialogueAudio = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setActiveListeningIndex(null);
    setIsPlayingAllDialogue(false);
  };

  const speakDialogueLine = (speaker: string, text: string, index: number) => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setActiveListeningIndex(index);
      setIsPlayingAllDialogue(false);

      const utterance = new SpeechSynthesisUtterance(`${speaker}: ${text}`);
      utterance.lang = 'en-US';
      utterance.rate = 0.88;
      utterance.onend = () => setActiveListeningIndex(null);
      utterance.onerror = () => setActiveListeningIndex(null);
      window.speechSynthesis.speak(utterance);
    }
  };

  const playEntireDialogue = () => {
    if (!activeUnit.listeningSection?.dialogue || activeUnit.listeningSection.dialogue.length === 0) return;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      sounds.playClick();
      setIsPlayingAllDialogue(true);
      
      let currentIdx = 0;
      const dialogueLines = activeUnit.listeningSection.dialogue;

      const speakNext = () => {
        if (currentIdx >= dialogueLines.length) {
          setActiveListeningIndex(null);
          setIsPlayingAllDialogue(false);
          return;
        }
        const item = dialogueLines[currentIdx];
        setActiveListeningIndex(currentIdx);
        const utterance = new SpeechSynthesisUtterance(`${item.speaker}: ${item.text}`);
        utterance.lang = 'en-US';
        utterance.rate = 0.88;
        utterance.onend = () => {
          currentIdx++;
          setTimeout(speakNext, 450);
        };
        utterance.onerror = () => {
          setActiveListeningIndex(null);
          setIsPlayingAllDialogue(false);
        };
        window.speechSynthesis.speak(utterance);
      };

      speakNext();
    }
  };

  // Section 4: Submit Listening
  const handleSubmitListening = () => {
    if (listeningSubmitted || submittedSectionAttemptsRef.current['listening']) return;
    submittedSectionAttemptsRef.current['listening'] = true;

    sounds.playClick();
    const questions = (activeUnit.listeningSection?.questions || []).slice(0, 10);
    let correctCount = 0;

    questions.forEach((q) => {
      if (listeningAnswers[q.id] === q.correctAnswer) {
        correctCount += 1;
      }
    });

    const score = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 100;
    setListeningScore(score);
    setListeningSubmitted(true);

    const completedCount = questions.filter((q) => listeningAnswers[q.id] !== undefined).length;
    const isCompletedTenOfTen = questions.length === 10 && completedCount === 10;

    if (isCompletedTenOfTen) {
      triggerTenQuestionsCelebration('Bài nghe hội thoại (Listening)');
    }

    const xpEarned = Math.round(score * 0.5) + 15;
    const coinsEarned = score >= 80 ? 10 : 5;

    const result = UserService.recordUnitTopicSectionCompletion(
      unit.id,
      unit.title,
      'listening',
      'Bài nghe hội thoại (Listening)',
      score,
      xpEarned,
      coinsEarned,
      { durationSeconds: sectionDuration('listening'), answers: sectionAnswers(questions, listeningAnswers) }
    );

    setUnitProgress(result.progress);
    onUserUpdate(result.user);
  };

  // Section 5: Submit Sentence
  const handleSubmitSentence = () => {
    if (sentenceSubmitted || submittedSectionAttemptsRef.current['sentence']) return;
    submittedSectionAttemptsRef.current['sentence'] = true;

    sounds.playClick();
    const questions = (activeUnit.sentenceSection.questions || []).slice(0, 10);
    let correctCount = 0;

    questions.forEach((q) => {
      if (q.type === 'SENTENCE_BUILDING') {
        const assembled = (sentenceOrderWordsMap[q.id] || []).join(' ').trim();
        if (assembled.toLowerCase() === String(q.correctAnswer).toLowerCase()) {
          correctCount += 1;
        }
      } else {
        if (sentenceAnswers[q.id] === q.correctAnswer) {
          correctCount += 1;
        }
      }
    });

    const score = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 100;
    setSentenceScore(score);
    setSentenceSubmitted(true);

    const completedCount = questions.filter((q) => 
      q.type === 'SENTENCE_BUILDING'
        ? (sentenceOrderWordsMap[q.id] || []).length > 0
        : sentenceAnswers[q.id] !== undefined
    ).length;
    const isCompletedTenOfTen = questions.length === 10 && completedCount === 10;

    if (isCompletedTenOfTen) {
      triggerTenQuestionsCelebration('Hoàn thành câu (Sentence Completion)');
    }

    const xpEarned = Math.round(score * 0.5) + 15;
    const coinsEarned = score >= 80 ? 10 : 5;

    const result = UserService.recordUnitTopicSectionCompletion(
      unit.id,
      unit.title,
      'sentence',
      'Hoàn thành câu (Sentence Completion)',
      score,
      xpEarned,
      coinsEarned,
      { durationSeconds: sectionDuration('sentence'), answers: sectionAnswers(questions, sentenceAnswers, sentenceOrderWordsMap) }
    );

    setUnitProgress(result.progress);
    onUserUpdate(result.user);
  };

  // Section 5: Submit Writing via AI Teacher
  const handleEvaluateWriting = async () => {
    if (writingInFlight.current) return;
    const trimmedEssay = writingEssay.trim();
    if (!trimmedEssay) {
      alert('Vui lòng nhập bài viết tiếng Anh của em để AI Teacher chấm điểm và nhận xét nhé!');
      return;
    }

    writingInFlight.current = true;
    const durationSeconds = sectionDuration('writing');
    sounds.playClick();
    setIsEvaluatingWriting(true);
    setEvaluatingStep(0);

    // Dynamic thinking steps animation
    const stepInterval = setInterval(() => {
      setEvaluatingStep((prev) => (prev < 2 ? prev + 1 : prev));
    }, 700);

    try {
      const evaluation = await AIService.evaluateWriting(
        activeUnit.writingSection.prompt,
        trimmedEssay,
        {
          promptVi: activeUnit.writingSection.promptVi,
          targetWords: activeUnit.writingSection.targetWords,
          suggestedKeywords: activeUnit.writingSection.suggestedKeywords,
          unitId: activeUnit.id,
          unitTitle: activeUnit.title,
          unitTopic: activeUnit.topic
        }
      );

      if (UserService.getUser().id !== user.id) return;
      clearInterval(stepInterval);
      const computedScore = typeof evaluation.score === 'number' 
        ? Math.min(100, Math.max(0, Math.round(evaluation.score))) 
        : 75;

      setWritingScore(computedScore);
      setWritingFeedback(evaluation.feedback || 'Đã hoàn thành đánh giá bài viết theo tiêu chuẩn Tiếng Anh 8.');
      setWritingDetails({
        strengths: evaluation.strengths,
        improvements: evaluation.improvements,
        correctedText: evaluation.correctedText,
        suggestions: evaluation.suggestions
      });

      if (computedScore >= 75) {
        sounds.playCorrect();
        fireCoinsBurst();
      } else if (computedScore >= 50) {
        sounds.playCorrect();
      } else {
        sounds.playClick();
      }

      const xpEarned = computedScore >= 80 
        ? Math.round(computedScore * 0.5) + 15 
        : computedScore >= 50 
        ? Math.round(computedScore * 0.4) + 10 
        : Math.round(computedScore * 0.3) + 5;

      const coinsEarned = computedScore >= 80 
        ? 15 
        : computedScore >= 60 
        ? 10 
        : computedScore >= 40 
        ? 5 
        : 2;

      const result = UserService.recordUnitTopicSectionCompletion(
        unit.id,
        unit.title,
        'writing',
        'Luyện viết (Writing)',
        computedScore,
        xpEarned,
        coinsEarned,
        { durationSeconds, answers: [], writing: writingEvidence(activeUnit.writingSection.prompt, trimmedEssay, evaluation) }
      );

      setUnitProgress(result.progress);
      onUserUpdate(result.user);

      // Smooth scroll to feedback card
      setTimeout(() => {
        writingFeedbackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 150);
    } catch (e) {
      if (UserService.getUser().id !== user.id) return;
      clearInterval(stepInterval);
      sounds.playClick();
      // Direct heuristic assessment in case of unexpected network failure
      const words = trimmedEssay.split(/\s+/).filter(Boolean).length;
      const target = activeUnit.writingSection.targetWords || 50;
      const fallbackScore = Math.min(90, Math.max(50, Math.round((words / target) * 40) + 45));
      setWritingScore(fallbackScore);
      const fallbackFeedback = `Bài viết của em đã thể hiện được ý tưởng chính về chủ đề "${activeUnit.writingSection.prompt}". Hãy chú ý kiểm tra lại chia động từ và cấu trúc câu để đạt điểm cao hơn nhé!`;
      setWritingFeedback(fallbackFeedback);

      const result = UserService.recordUnitTopicSectionCompletion(
        unit.id,
        unit.title,
        'writing',
        'Luyện viết (Writing)',
        fallbackScore,
        Math.round(fallbackScore * 0.4) + 5,
        5,
        { durationSeconds, answers: [], writing: writingEvidence(activeUnit.writingSection.prompt, trimmedEssay, { feedback: fallbackFeedback, isFallback: true }) }
      );
      setUnitProgress(result.progress);
      onUserUpdate(result.user);

      setTimeout(() => {
        writingFeedbackRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 150);
    } finally {
      clearInterval(stepInterval);
      writingInFlight.current = false;
      sectionStarted.current.writing = Date.now();
      setIsEvaluatingWriting(false);
    }
  };

  // Section 7: Submit Mini-game
  const handleSubmitGame = (customAnswers?: Record<string, string>) => {
    if (gameSubmitted || submittedSectionAttemptsRef.current['game']) return;
    submittedSectionAttemptsRef.current['game'] = true;

    sounds.playClick();
    const questions = (activeUnit.gameSection.gameQuestions || []).slice(0, 10);
    const answersToUse = customAnswers || gameAnswers;
    let correctCount = 0;

    questions.forEach((q) => {
      if (answersToUse[q.id] === q.correctAnswer) {
        correctCount += 1;
      }
    });

    const score = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 100;
    setGameScore(score);
    setGameSubmitted(true);
    setGameState('completed');

    const completedCount = questions.filter((q) => answersToUse[q.id] !== undefined).length;
    const isCompletedTenOfTen = questions.length === 10 && completedCount === 10;

    if (isCompletedTenOfTen) {
      triggerTenQuestionsCelebration('Mini-game Trò chơi');
    }

    const xpEarned = Math.round(score * 0.5) + 20;
    const coinsEarned = score >= 80 ? 15 : 10;

    const result = UserService.recordUnitTopicSectionCompletion(
      unit.id,
      unit.title,
      'game',
      'Mini-game Trò chơi',
      score,
      xpEarned,
      coinsEarned,
      { durationSeconds: sectionDuration('game'), answers: sectionAnswers(questions, answersToUse) }
    );

    setUnitProgress(result.progress);
    onUserUpdate(result.user);
  };

  const handleGameSelectOption = (questionId: string, option: string, correctAnswer: string) => {
    if (gameAnswers[questionId]) return;

    const isCorrect = option === correctAnswer;
    const updatedAnswers = { ...gameAnswers, [questionId]: option };
    setGameAnswers(updatedAnswers);

    if (isCorrect) {
      sounds.playCorrect();
      const newStreak = gameStreak + 1;
      setGameStreak(newStreak);
      if (newStreak > gameMaxStreak) setGameMaxStreak(newStreak);
    } else {
      sounds.playWrong();
      setGameStreak(0);
      setGameLives((prev) => Math.max(0, prev - 1));
    }
  };

  const sectionsList = [
    { id: 'vocabulary', title: '1. Từ vựng', icon: '📚', max: 100, score: unitProgress.vocabularyScore || 0 },
    { id: 'grammar', title: '2. Ngữ pháp', icon: '✏️', max: 100, score: unitProgress.grammarScore || 0 },
    { id: 'reading', title: '3. Đọc hiểu', icon: '📖', max: 100, score: unitProgress.readingScore || 0 },
    { id: 'listening', title: '4. Bài nghe', icon: '🎧', max: 100, score: unitProgress.listeningScore || 0 },
    { id: 'sentence', title: '5. Hoàn thành câu', icon: '🧩', max: 100, score: unitProgress.sentenceScore || 0 },
    { id: 'writing', title: '6. Luyện viết', icon: '✍️', max: 100, score: unitProgress.writingScore || 0 },
    { id: 'game', title: '7. Mini-game', icon: '🎮', max: 100, score: unitProgress.gameScore || 0 }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto animate-fade-in">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border-2 border-pink-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Top Header */}
        <div className="bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 px-6 py-4 text-white flex items-center justify-between shrink-0 shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-2xl border border-white/30 shrink-0">
              {unit.icon}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="bg-white text-pink-600 text-[11px] font-black px-2 py-0.5 rounded-md uppercase tracking-wider shadow-xs">
                  Unit {unit.number}
                </span>
                <span className="text-xs font-bold text-pink-100">{unit.topic}</span>
              </div>
              <h2 className="text-lg sm:text-xl font-black tracking-tight leading-tight mt-0.5">
                {unit.title} • <span className="text-pink-100 font-bold">{unit.titleVi}</span>
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Total Points Badge */}
            <div className="bg-white/20 backdrop-blur-xs px-3 py-1.5 rounded-2xl border border-white/30 flex items-center gap-1.5 text-xs font-black">
              <Trophy className="w-4 h-4 text-yellow-300" />
              <span>{unitProgress.totalScore || 0}/700 Điểm</span>
            </div>

            <button
              onClick={() => {
                stopDialogueAudio();
                sounds.playClick();
                onClose();
              }}
              className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white transition-all active:scale-95"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 7-Part Horizontal Navigation Tabs */}
        <div className="bg-pink-50/80 border-b border-pink-100 px-4 py-2 flex items-center gap-2 overflow-x-auto shrink-0 scrollbar-none">
          <button
            onClick={() => {
              stopDialogueAudio();
              sounds.playClick();
              setCurrentTab('overview');
            }}
            className={`px-3 py-1.5 rounded-xl font-black text-xs whitespace-nowrap transition-all flex items-center gap-1.5 ${
              currentTab === 'overview'
                ? 'bg-pink-600 text-white shadow-sm'
                : 'bg-white text-slate-700 hover:bg-pink-100 border border-pink-200/60'
            }`}
          >
            <span>🌟</span>
            <span>Tổng quan (700đ)</span>
          </button>

          {sectionsList.map((sec) => {
            const isDone = sec.score > 0;
            return (
              <button
                key={sec.id}
                onClick={() => {
                  stopDialogueAudio();
                  sounds.playClick();
                  setCurrentTab(sec.id as TabType);
                }}
                className={`px-3 py-1.5 rounded-xl font-black text-xs whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  currentTab === sec.id
                    ? 'bg-pink-600 text-white shadow-sm'
                    : isDone
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100'
                    : 'bg-white text-slate-700 hover:bg-pink-100 border border-pink-200/60'
                }`}
              >
                <span>{sec.icon}</span>
                <span>{sec.title}</span>
                {isDone && <span className="text-[10px] bg-emerald-600 text-white px-1.5 py-0.2 rounded-full font-bold">{sec.score}đ</span>}
              </button>
            );
          })}
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">

          {/* TAB: OVERVIEW */}
          {currentTab === 'overview' && (
            <div className="space-y-6">
              
              {/* Unit Info Banner */}
              <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-3xl p-5 border-2 border-pink-200 flex flex-col sm:flex-row items-center justify-between gap-5">
                <div className="space-y-2 flex-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <div className="inline-flex items-center gap-2 bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-xs font-black">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Cấu trúc chuẩn 7 phần học • 700 điểm trọn vẹn</span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-black">
                      <Shuffle className="w-3 h-3 text-emerald-600" />
                      <span>Ôn tập theo chủ điểm Global Success 8</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-black text-slate-900">
                    Chinh phục Unit {unit.number}: {unit.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 font-semibold leading-relaxed">
                    {unit.description}
                  </p>
                  <div className="pt-1">
                    <button
                      onClick={handleRegenerateAll}
                      className="px-3.5 py-1.5 bg-white hover:bg-pink-100 text-pink-700 rounded-xl text-xs font-black border border-pink-300 shadow-2xs flex items-center gap-1.5 transition-all cursor-pointer"
                      title="Làm mới hoàn toàn tất cả câu hỏi trong Unit"
                    >
                      <RefreshCw className="w-3.5 h-3.5 text-pink-600" />
                      <span>🔄 Trộn lại bài luyện tập</span>
                    </button>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-4 shadow-sm border border-pink-100 text-center shrink-0 min-w-[150px]">
                  <p className="text-xs font-bold text-slate-500">Tổng điểm tích lũy</p>
                  <p className="text-3xl font-black text-pink-600 mt-1">{unitProgress.totalScore || 0} <span className="text-sm text-slate-400">/ 700</span></p>
                  <div className="flex items-center justify-center gap-1 mt-2">
                    {[1, 2, 3].map((s) => (
                      <Star key={s} className={`w-4 h-4 ${s <= (unitProgress.stars || 0) ? 'text-amber-400 fill-amber-400' : 'text-slate-300'}`} />
                    ))}
                  </div>
                </div>
              </div>

              {curriculum && (
                <div className="bg-white border-2 border-pink-100 rounded-2xl p-4 space-y-2 text-sm text-slate-700">
                  <h4 className="font-black text-pink-700">Trọng tâm Global Success 8</h4>
                  <p><strong>Ngữ pháp:</strong> {curriculum.focus}</p>
                  <p><strong>Phát âm:</strong> {curriculum.pronunciation} ({curriculum.pronunciationExamples})</p>
                  <p><strong>Luyện nói:</strong> {curriculum.speaking}</p>
                  <p><strong>Đọc:</strong> {curriculum.reading}</p>
                  <p><strong>Nghe:</strong> {curriculum.listening}</p>
                  <p className="text-xs text-slate-500">Học liệu luyện tập tự biên soạn, bám chủ điểm SGK; không phải bản sao sách giáo khoa.</p>
                  <a href={OFFICIAL_TEXTBOOK_URL} target="_blank" rel="noopener noreferrer" className="inline-block text-pink-700 underline font-bold">Xem SGK chính thức của NXB Giáo dục Việt Nam</a>
                </div>
              )}


              {/* 6 Sections Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {sectionsList.map((sec) => (
                  <div
                    key={sec.id}
                    onClick={() => {
                      sounds.playClick();
                      setCurrentTab(sec.id as TabType);
                    }}
                    className="bg-white rounded-2xl p-4 border-2 border-pink-100 hover:border-pink-300 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between group"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-2xl bg-pink-50 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                          {sec.icon}
                        </div>
                        <div>
                          <h4 className="text-sm font-black text-slate-900 leading-tight group-hover:text-pink-600 transition-colors">
                            {sec.title}
                          </h4>
                          <p className="text-[11px] text-slate-500 font-bold mt-0.5">Tối đa 100 điểm</p>
                        </div>
                      </div>

                      {sec.score > 0 ? (
                        <div className="flex items-center gap-1 bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-xl text-xs font-black border border-emerald-200">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>{sec.score}đ</span>
                        </div>
                      ) : (
                        <span className="text-xs font-bold text-pink-500 bg-pink-50 px-2.5 py-1 rounded-xl border border-pink-200/60">
                          Chưa học
                        </span>
                      )}
                    </div>

                    <button className="mt-4 w-full py-2 bg-pink-50 hover:bg-pink-600 text-pink-600 hover:text-white rounded-xl font-black text-xs transition-all flex items-center justify-center gap-1">
                      <span>{sec.score > 0 ? 'Học lại / Cải thiện điểm' : 'Bắt đầu học ngay'}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* TAB 1: VOCABULARY */}
          {currentTab === 'vocabulary' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    <span>📚</span> 1. Từ vựng cốt lõi Unit {unit.number}
                  </h3>
                  <p className="text-xs text-slate-500 font-bold">Học từ mới, nghe phát âm và làm bài tập trắc nghiệm (100 điểm)</p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={handleRegenerateVocab}
                    className="px-3 py-1.5 bg-pink-100 hover:bg-pink-200 text-pink-700 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
                    title="Đổi bộ 10 từ vựng và 10 câu hỏi trắc nghiệm ngẫu nhiên mới"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-pink-600" />
                    <span>🔄 Trộn 10 câu hỏi & từ</span>
                  </button>
                  <button
                    onClick={() => {
                      const words = activeUnit.vocabularySection.words || [];
                      const cur = words[vocabIndex] || words[0];
                      if (cur) speakText(cur.word);
                    }}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Nghe từ hiện tại</span>
                  </button>
                </div>
              </div>

              {/* Word Flashcards Carousel */}
              {(() => {
                const words = activeUnit.vocabularySection.words || [];
                const currentWord = words[vocabIndex] || words[0];
                if (!currentWord) return null;

                return (
                  <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-3xl p-6 border-2 border-pink-200 text-center relative">
                    <div className="max-w-lg mx-auto space-y-3">
                      <span className="text-[11px] font-black uppercase text-pink-600 bg-white px-3 py-1 rounded-full border border-pink-200">
                        Từ {vocabIndex + 1} / {words.length} {currentWord.partOfSpeech ? "• " + currentWord.partOfSpeech : ""}
                      </span>
                      <div className="flex items-center justify-center gap-3">
                        <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
                          {currentWord.word}
                        </h2>
                        <button
                          onClick={() => speakText(currentWord.word)}
                          className="w-10 h-10 rounded-full bg-pink-600 text-white flex items-center justify-center hover:scale-110 active:scale-95 transition-all shadow-md"
                        >
                          <Volume2 className="w-5 h-5" />
                        </button>
                      </div>
                      <p className="text-sm font-bold text-slate-500">{currentWord.phonetic}</p>
                      <div className="bg-white rounded-2xl p-4 border border-pink-100 shadow-xs space-y-2">
                        <p className="text-base font-black text-pink-700">{currentWord.meaning}</p>
                        {currentWord.exampleEn && <div className="text-xs sm:text-sm text-slate-600 font-semibold space-y-1 text-left border-t border-slate-100 pt-2">
                          {currentWord.exampleEn && <p>✨ <strong>EN:</strong> {currentWord.exampleEn}</p>}
                          {currentWord.exampleVi && <p className="text-slate-500">🇻🇳 <strong>VI:</strong> {currentWord.exampleVi}</p>}
                        </div>}
                      </div>
                    </div>

                    {/* Prev / Next buttons */}
                    <div className="flex items-center justify-between mt-4">
                      <button
                        disabled={vocabIndex === 0}
                        onClick={() => {
                          sounds.playClick();
                          setVocabIndex(Math.max(0, vocabIndex - 1));
                        }}
                        className="px-4 py-2 rounded-xl bg-white disabled:opacity-40 text-slate-700 font-black text-xs border border-pink-200 hover:bg-pink-50"
                      >
                        ← Từ trước
                      </button>
                      <button
                        disabled={vocabIndex >= words.length - 1}
                        onClick={() => {
                          sounds.playClick();
                          setVocabIndex(Math.min(words.length - 1, vocabIndex + 1));
                        }}
                        className="px-4 py-2 rounded-xl bg-pink-600 disabled:opacity-40 text-white font-black text-xs hover:bg-pink-700 shadow-sm"
                      >
                        Từ kế tiếp →
                      </button>
                    </div>
                  </div>
                );
              })()}

              {/* Practice Quiz */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                    <span>📝</span> Bài tập củng cố Từ vựng (100 điểm)
                  </h4>
                  <span className="text-[11px] font-bold text-pink-600 bg-pink-50 px-2 py-0.5 rounded-md border border-pink-200">
                    🎲 Đề thi ngẫu nhiên ({activeUnit.vocabularySection.practiceQuestions.length} câu)
                  </span>
                </div>

                {activeUnit.vocabularySection.practiceQuestions.map((q, idx) => {
                  const selected = vocabQuizAnswers[q.id];
                  const isCorrect = selected === q.correctAnswer;

                  return (
                    <div key={q.id} className="bg-white rounded-2xl p-4 border-2 border-slate-100 shadow-xs space-y-3">
                      <p className="text-xs sm:text-sm font-black text-slate-800">
                        Câu {idx + 1}: {q.prompt}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options?.map((opt) => (
                          <button
                            key={opt}
                            disabled={vocabSubmitted}
                            onClick={() => {
                              sounds.playClick();
                              setVocabQuizAnswers({ ...vocabQuizAnswers, [q.id]: opt });
                            }}
                            className={`p-3 rounded-xl text-xs font-bold text-left transition-all border-2 ${
                              selected === opt
                                ? vocabSubmitted
                                  ? isCorrect
                                    ? 'bg-emerald-100 border-emerald-500 text-emerald-800 font-black'
                                    : 'bg-rose-100 border-rose-500 text-rose-800 font-black'
                                  : 'bg-pink-100 border-pink-500 text-pink-900 font-black'
                                : vocabSubmitted && opt === q.correctAnswer
                                ? 'bg-emerald-50 border-emerald-400 text-emerald-700 font-black'
                                : 'bg-slate-50 border-slate-200 hover:bg-pink-50/50 text-slate-700'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>

                      {vocabSubmitted && (
                        <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-600 font-semibold border border-slate-200">
                          💡 <strong>Giải thích:</strong> {q.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}

                {!vocabSubmitted ? (
                  <button
                    onClick={handleSubmitVocabQuiz}
                    disabled={Object.keys(vocabQuizAnswers).length === 0}
                    className="w-full py-3 bg-pink-600 hover:bg-pink-700 disabled:opacity-50 text-white rounded-2xl font-black text-sm transition-all shadow-md cursor-pointer"
                  >
                    Nộp bài Từ vựng & Nhận điểm
                  </button>
                ) : (
                  <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Trophy className="w-8 h-8 text-emerald-600 shrink-0" />
                      <div>
                        <p className="text-sm font-black text-emerald-800">Hoàn thành phần Từ vựng!</p>
                        <p className="text-xs text-emerald-600 font-bold">Điểm đạt được: {vocabScore} / 100 điểm</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleRegenerateVocab}
                        className="px-3.5 py-2 bg-white hover:bg-pink-50 text-pink-700 border border-pink-300 rounded-xl text-xs font-black flex items-center gap-1 shadow-2xs cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-pink-600" />
                        <span>Làm lại</span>
                      </button>
                      <button
                        onClick={() => {
                          sounds.playClick();
                          setCurrentTab('grammar');
                        }}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black flex items-center gap-1 shadow-sm cursor-pointer"
                      >
                        <span>Sang phần Ngữ pháp</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 2: GRAMMAR */}
          {currentTab === 'grammar' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    <span>✏️</span> 2. Ngữ pháp Unit {unit.number}: {activeUnit.grammarSection.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-bold">Nắm vững lý thuyết ngữ pháp và làm bài tập vận dụng (100 điểm)</p>
                </div>
                <button
                  onClick={handleRegenerateGrammar}
                  className="px-3 py-1.5 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
                  title="Đổi bộ 10 câu hỏi ngữ pháp ngẫu nhiên mới"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-purple-600" />
                  <span>🔄 Trộn 10 câu hỏi</span>
                </button>
              </div>

              {/* Grammar Rules Box */}
              <div className="space-y-4">
                {activeUnit.grammarSection.rules.map((rule) => (
                  <div key={rule.id} className="bg-white rounded-3xl p-5 border-2 border-purple-200 shadow-xs space-y-3">
                    <h4 className="text-base font-black text-purple-900 flex items-center gap-2">
                      <Lightbulb className="w-4 h-4 text-purple-600" />
                      <span>{rule.title}</span>
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 font-semibold whitespace-pre-line leading-relaxed">
                      {rule.explanation}
                    </p>
                    {rule.formula && (
                      <div className="bg-purple-50 p-3 rounded-2xl border border-purple-200 text-xs sm:text-sm font-black text-purple-800 font-mono">
                        📐 Công thức: {rule.formula}
                      </div>
                    )}
                    <div className="bg-slate-50 p-3 rounded-2xl border border-slate-200 space-y-1.5 text-xs text-slate-600 font-semibold">
                      <p className="font-black text-slate-700">Ví dụ minh họa:</p>
                      {rule.examples.map((ex, i) => (
                        <p key={i}>• {ex.en} - <span className="text-slate-500">{ex.vi}</span></p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Grammar Practice Questions */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                    <span>📝</span> Bài tập Ngữ pháp (100 điểm)
                  </h4>
                  <span className="text-[11px] font-bold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-200">
                    🎲 Đề thi ngẫu nhiên ({activeUnit.grammarSection.practiceQuestions.length} câu)
                  </span>
                </div>

                {activeUnit.grammarSection.practiceQuestions.map((q, idx) => {
                  if (q.type === 'SENTENCE_BUILDING' && q.wordsToOrder) {
                    const chosenWords = grammarOrderWordsMap[q.id] || [];
                    const isCorrect = grammarSubmitted && chosenWords.join(' ').trim().toLowerCase() === String(q.correctAnswer).trim().toLowerCase();

                    return (
                      <div key={q.id} className="bg-white rounded-2xl p-4 border-2 border-purple-100 shadow-xs space-y-3">
                        <div className="flex items-center justify-between">
                          <p className="text-xs sm:text-sm font-black text-slate-800">
                            Câu {idx + 1} (Sắp xếp câu): {q.prompt}
                          </p>
                          {chosenWords.length > 0 && !grammarSubmitted && (
                            <button
                              type="button"
                              onClick={() => {
                                sounds.playClick();
                                setGrammarOrderWordsMap(prev => ({ ...prev, [q.id]: [] }));
                              }}
                              className="text-[11px] font-bold text-purple-600 hover:text-purple-800 underline cursor-pointer"
                            >
                              Làm lại
                            </button>
                          )}
                        </div>

                        {/* Selected Words Area */}
                        <div className={`min-h-[48px] p-3 rounded-2xl border-2 border-dashed flex flex-wrap gap-2 items-center ${
                          grammarSubmitted
                            ? isCorrect
                              ? 'bg-emerald-50/80 border-emerald-300'
                              : 'bg-rose-50/80 border-rose-300'
                            : 'bg-purple-50/60 border-purple-300'
                        }`}>
                          {chosenWords.length === 0 ? (
                            <span className="text-xs text-slate-400 font-bold">Bấm vào các từ bên dưới để ghép câu...</span>
                          ) : (
                            chosenWords.map((word, wIdx) => (
                              <button
                                key={`${q.id}_sel_${wIdx}`}
                                disabled={grammarSubmitted}
                                onClick={() => {
                                  sounds.playClick();
                                  setGrammarOrderWordsMap(prev => {
                                    const current = prev[q.id] || [];
                                    return {
                                      ...prev,
                                      [q.id]: current.filter((_, i) => i !== wIdx)
                                    };
                                  });
                                }}
                                className="px-3 py-1.5 bg-purple-600 text-white rounded-xl text-xs font-black shadow-xs hover:bg-purple-700 cursor-pointer active:scale-95"
                              >
                                {word} ✕
                              </button>
                            ))
                          )}
                        </div>

                        {/* Available Word Bank */}
                        <div className="flex flex-wrap gap-2">
                          {q.wordsToOrder.map((word, wIdx) => {
                            const countInUsed = chosenWords.filter(w => w === word).length;
                            const countInBank = q.wordsToOrder!.filter(w => w === word).length;
                            const isAllUsed = countInUsed >= countInBank;

                            return (
                              <button
                                key={`${q.id}_avail_${wIdx}`}
                                disabled={isAllUsed || grammarSubmitted}
                                onClick={() => {
                                  sounds.playClick();
                                  setGrammarOrderWordsMap(prev => ({
                                    ...prev,
                                    [q.id]: [...(prev[q.id] || []), word]
                                  }));
                                }}
                                className={`px-3 py-1.5 rounded-xl text-xs font-bold border-2 transition-all ${
                                  isAllUsed
                                    ? 'bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed'
                                    : 'bg-white text-slate-800 border-purple-200 hover:bg-purple-100 shadow-2xs cursor-pointer active:scale-95'
                                }`}
                              >
                                {word}
                              </button>
                            );
                          })}
                        </div>

                        {grammarSubmitted && (
                          <div className={`p-3 rounded-xl text-xs font-semibold border ${
                            isCorrect
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : 'bg-rose-50 text-rose-800 border-rose-200'
                          }`}>
                            💡 <strong>Đáp án đúng:</strong> {q.correctAnswer} {q.explanation ? `- ${q.explanation}` : ''}
                          </div>
                        )}
                      </div>
                    );
                  }

                  const selected = grammarQuizAnswers[q.id];
                  const isCorrect = selected === q.correctAnswer;

                  return (
                    <div key={q.id} className="bg-white rounded-2xl p-4 border-2 border-slate-100 shadow-xs space-y-3">
                      <p className="text-xs sm:text-sm font-black text-slate-800">
                        Câu {idx + 1}: {q.prompt}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options?.map((opt) => (
                          <button
                            key={opt}
                            disabled={grammarSubmitted}
                            onClick={() => {
                              sounds.playClick();
                              setGrammarQuizAnswers({ ...grammarQuizAnswers, [q.id]: opt });
                            }}
                            className={`p-3 rounded-xl text-xs font-bold text-left transition-all border-2 ${
                              selected === opt
                                ? grammarSubmitted
                                  ? isCorrect
                                    ? 'bg-emerald-100 border-emerald-500 text-emerald-800 font-black'
                                    : 'bg-rose-100 border-rose-500 text-rose-800 font-black'
                                  : 'bg-purple-100 border-purple-500 text-purple-900 font-black'
                                : grammarSubmitted && opt === q.correctAnswer
                                ? 'bg-emerald-50 border-emerald-400 text-emerald-700 font-black'
                                : 'bg-slate-50 border-slate-200 hover:bg-purple-50/50 text-slate-700'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>

                      {grammarSubmitted && (
                        <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-600 font-semibold border border-slate-200">
                          💡 <strong>Giải thích:</strong> {q.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}

                {!grammarSubmitted ? (
                  <button
                    onClick={handleSubmitGrammar}
                    disabled={
                      !activeUnit.grammarSection.practiceQuestions.some((q) =>
                        q.type === 'SENTENCE_BUILDING'
                          ? (grammarOrderWordsMap[q.id] || []).length > 0
                          : grammarQuizAnswers[q.id] !== undefined
                      )
                    }
                    className="w-full py-3 bg-purple-600 hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-2xl font-black text-sm transition-all shadow-md cursor-pointer"
                  >
                    Nộp bài Ngữ pháp & Nhận điểm
                  </button>
                ) : (
                  <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Trophy className="w-8 h-8 text-emerald-600 shrink-0" />
                      <div>
                        <p className="text-sm font-black text-emerald-800">Hoàn thành phần Ngữ pháp!</p>
                        <p className="text-xs text-emerald-600 font-bold">Điểm đạt được: {grammarScore} / 100 điểm</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleRegenerateGrammar}
                        className="px-3.5 py-2 bg-white hover:bg-purple-50 text-purple-700 border border-purple-300 rounded-xl text-xs font-black flex items-center gap-1 shadow-2xs cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-purple-600" />
                        <span>Làm lại</span>
                      </button>
                      <button
                        onClick={() => {
                          sounds.playClick();
                          setCurrentTab('reading');
                        }}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black flex items-center gap-1 shadow-sm cursor-pointer"
                      >
                        <span>Sang phần Đọc hiểu</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: READING COMPREHENSION */}
          {currentTab === 'reading' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    <span>📖</span> 3. Đọc hiểu: {activeUnit.readingSection.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-bold">Đọc đoạn văn, nghe đọc mẫu và trả lời câu hỏi đọc hiểu (100 điểm)</p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={handleRegenerateReading}
                    className="px-3 py-1.5 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
                    title="Làm lại bài đọc và trộn đáp án"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-blue-600" />
                    <span>🔄 Làm lại bài đọc</span>
                  </button>
                  <button
                    onClick={() => speakText(activeUnit.readingSection.passageEn)}
                    className="px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-xl text-xs font-black flex items-center gap-1 transition-all"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Nghe bài đọc</span>
                  </button>
                  <button
                    onClick={() => setShowViReading(!showViReading)}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-black transition-all"
                  >
                    {showViReading ? 'Ẩn bản dịch 🇻🇳' : 'Xem bản dịch 🇻🇳'}
                  </button>
                </div>
              </div>

              {/* Reading Passage Card */}
              <div className="bg-gradient-to-r from-blue-50/70 via-indigo-50/50 to-white rounded-3xl p-6 border-2 border-blue-200 shadow-xs space-y-4">
                <div className="text-slate-800 text-sm sm:text-base font-semibold leading-relaxed whitespace-pre-line">
                  {activeUnit.readingSection.passageEn}
                </div>

                {showViReading && (
                  <div className="border-t border-blue-200/80 pt-4 text-xs sm:text-sm text-slate-600 font-semibold leading-relaxed bg-white/80 p-4 rounded-2xl border border-blue-100">
                    <p className="font-black text-blue-700 mb-1">🇻🇳 Bản dịch tiếng Việt:</p>
                    {activeUnit.readingSection.passageVi}
                  </div>
                )}
              </div>

              {/* Reading Questions */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                    <span>📝</span> Câu hỏi đọc hiểu (100 điểm)
                  </h4>
                  <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200">
                    🎲 Câu hỏi luyện tập ({activeUnit.readingSection.questions.length} câu)
                  </span>
                </div>

                {activeUnit.readingSection.questions.map((q, idx) => {
                  const selected = readingAnswers[q.id];
                  const isCorrect = selected === q.correctAnswer;

                  return (
                    <div key={q.id} className="bg-white rounded-2xl p-4 border-2 border-slate-100 shadow-xs space-y-3">
                      <p className="text-xs sm:text-sm font-black text-slate-800">
                        Câu {idx + 1}: {q.prompt}
                      </p>

                      <div className="grid grid-cols-1 gap-2">
                        {q.options?.map((opt) => (
                          <button
                            key={opt}
                            disabled={readingSubmitted}
                            onClick={() => {
                              sounds.playClick();
                              setReadingAnswers({ ...readingAnswers, [q.id]: opt });
                            }}
                            className={`p-3 rounded-xl text-xs font-bold text-left transition-all border-2 ${
                              selected === opt
                                ? readingSubmitted
                                  ? isCorrect
                                    ? 'bg-emerald-100 border-emerald-500 text-emerald-800 font-black'
                                    : 'bg-rose-100 border-rose-500 text-rose-800 font-black'
                                  : 'bg-blue-100 border-blue-500 text-blue-900 font-black'
                                : readingSubmitted && opt === q.correctAnswer
                                ? 'bg-emerald-50 border-emerald-400 text-emerald-700 font-black'
                                : 'bg-slate-50 border-slate-200 hover:bg-blue-50/50 text-slate-700'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>

                      {readingSubmitted && (
                        <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-600 font-semibold border border-slate-200">
                          💡 <strong>Dẫn chứng & Giải thích:</strong> {q.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}

                {!readingSubmitted ? (
                  <button
                    onClick={handleSubmitReading}
                    disabled={Object.keys(readingAnswers).length === 0}
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-2xl font-black text-sm transition-all shadow-md cursor-pointer"
                  >
                    Nộp bài Đọc hiểu & Nhận điểm
                  </button>
                ) : (
                  <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Trophy className="w-8 h-8 text-emerald-600 shrink-0" />
                      <div>
                        <p className="text-sm font-black text-emerald-800">Hoàn thành phần Đọc hiểu!</p>
                        <p className="text-xs text-emerald-600 font-bold">Điểm đạt được: {readingScore} / 100 điểm</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleRegenerateReading}
                        className="px-3.5 py-2 bg-white hover:bg-blue-50 text-blue-700 border border-blue-300 rounded-xl text-xs font-black flex items-center gap-1 shadow-2xs cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-blue-600" />
                        <span>Làm lại</span>
                      </button>
                      <button
                        onClick={() => {
                          sounds.playClick();
                          setCurrentTab('listening');
                        }}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black flex items-center gap-1 shadow-sm cursor-pointer"
                      >
                        <span>Sang phần Bài nghe</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 4: LISTENING COMPREHENSION */}
          {currentTab === 'listening' && (
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    <span>🎧</span> 4. Bài nghe: {activeUnit.listeningSection?.title || 'Hội thoại tiếng Anh'}
                  </h3>
                  <p className="text-xs text-slate-500 font-bold">
                    {activeUnit.listeningSection?.description || 'Lắng nghe toàn bộ bài đàm thoại và làm bài tập trắc nghiệm A/B/C/D (100 điểm)'}
                  </p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={handleRegenerateListening}
                    className="px-3 py-2 bg-rose-100 hover:bg-rose-200 text-rose-700 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
                    title="Nghe lại và trộn đáp án"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-rose-600" />
                    <span>🔄 Nghe lại & làm bài</span>
                  </button>

                  {!isPlayingAllDialogue ? (
                    <button
                      onClick={playEntireDialogue}
                      className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-black flex items-center gap-1.5 shadow-sm transition-all active:scale-95 cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" />
                      <span>▶️ Nghe toàn bộ</span>
                    </button>
                  ) : (
                    <button
                      onClick={stopDialogueAudio}
                      className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-xs font-black flex items-center gap-1.5 shadow-sm transition-all active:scale-95 animate-pulse cursor-pointer"
                    >
                      <Square className="w-3.5 h-3.5 fill-white" />
                      <span>⏹️ Dừng phát</span>
                    </button>
                  )}
                  
                  <button
                    onClick={() => {
                      stopDialogueAudio();
                      setTimeout(() => playEntireDialogue(), 100);
                    }}
                    className="px-3.5 py-2 bg-pink-100 hover:bg-pink-200 text-pink-700 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all active:scale-95 cursor-pointer"
                    title="Nghe lại toàn bộ đoạn từ đầu"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-pink-600" />
                    <span>🔊 Nghe lại</span>
                  </button>

                  <button
                    onClick={() => setShowViListening(!showViListening)}
                    className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-black transition-all cursor-pointer"
                  >
                    {showViListening ? 'Ẩn bản dịch 🇻🇳' : 'Xem bản dịch 🇻🇳'}
                  </button>
                </div>
              </div>

              {/* Dialogue Transcript Container */}
              <div className="bg-gradient-to-br from-rose-50/60 via-pink-50/40 to-white rounded-3xl p-5 sm:p-6 border-2 border-rose-200 shadow-xs space-y-3.5">
                <div className="flex items-center justify-between border-b border-rose-200/70 pb-3">
                  <span className="text-xs font-black text-rose-800 uppercase tracking-wider flex items-center gap-1.5">
                    <Headphones className="w-4 h-4" />
                    <span>Đoạn hội thoại hoàn chỉnh (Audio Passage)</span>
                  </span>
                  <div className="flex items-center gap-2">
                    {isPlayingAllDialogue && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[11px] font-black animate-pulse">
                        <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                        Đang phát audio...
                      </span>
                    )}
                    <span className="text-[11px] text-slate-500 font-bold hidden sm:inline">Bấm ▶️ Nghe toàn bộ hoặc 🔊 Nghe lại</span>
                  </div>
                </div>

                <div className="space-y-3">
                  {activeUnit.listeningSection?.dialogue.map((line, idx) => {
                    const isPlayingThis = activeListeningIndex === idx;
                    const isEven = idx % 2 === 0;

                    return (
                      <div
                        key={idx}
                        className={`p-3.5 sm:p-4 rounded-2xl border-2 transition-all flex items-start gap-3 sm:gap-4 ${
                          isPlayingThis
                            ? 'bg-rose-100/90 border-rose-500 shadow-md ring-2 ring-rose-300'
                            : isEven
                            ? 'bg-white border-rose-100 hover:border-rose-300'
                            : 'bg-slate-50/80 border-slate-200/80 hover:border-rose-200'
                        }`}
                      >
                        <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-rose-400 to-pink-500 text-white flex items-center justify-center text-xl shrink-0 shadow-xs">
                          {line.avatarEmoji || (isEven ? '👦' : '👧')}
                        </div>

                        <div className="flex-1 space-y-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-black text-rose-900 tracking-wide">{line.speaker}</span>
                            <button
                              onClick={() => speakDialogueLine(line.speaker, line.text, idx)}
                              className={`p-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 cursor-pointer ${
                                isPlayingThis
                                  ? 'bg-rose-600 text-white animate-pulse'
                                  : 'bg-rose-100 hover:bg-rose-200 text-rose-700'
                              }`}
                              title="Nghe câu này"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                              <span className="text-[10px] hidden sm:inline">{isPlayingThis ? 'Đang đọc...' : 'Nghe câu'}</span>
                            </button>
                          </div>
                          
                          <p className="text-xs sm:text-sm font-bold text-slate-800 leading-relaxed">
                            {line.text}
                          </p>

                          {showViListening && line.textVi && (
                            <p className="text-[11px] sm:text-xs font-semibold text-slate-500 italic pt-0.5 border-t border-slate-100">
                              🇻🇳 {line.textVi}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Listening Comprehension Quiz Questions */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-black text-slate-900 flex items-center gap-2">
                    <span>📝</span> Câu hỏi trắc nghiệm A/B/C/D sau bài nghe (100 điểm)
                  </h4>
                  <span className="text-[11px] font-bold text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md border border-rose-200">
                    🎲 Câu hỏi luyện tập ({(activeUnit.listeningSection?.questions || []).length} câu)
                  </span>
                </div>

                {(activeUnit.listeningSection?.questions || []).map((q, idx) => {
                  const selected = listeningAnswers[q.id];
                  const isCorrect = selected === q.correctAnswer;
                  const optionLetters = ['A', 'B', 'C', 'D'];

                  return (
                    <div key={q.id} className="bg-white rounded-2xl p-4 border-2 border-slate-100 shadow-xs space-y-3">
                      <p className="text-xs sm:text-sm font-black text-slate-800">
                        Câu {idx + 1}: {q.prompt}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {q.options?.map((opt, optIdx) => {
                          const letter = optionLetters[optIdx] || String.fromCharCode(65 + optIdx);
                          const isThisSelected = selected === opt;
                          const isThisCorrectAnswer = opt === q.correctAnswer;

                          return (
                            <button
                              key={opt}
                              disabled={listeningSubmitted}
                              onClick={() => {
                                sounds.playClick();
                                setListeningAnswers({ ...listeningAnswers, [q.id]: opt });
                              }}
                              className={`p-3 rounded-xl text-xs font-bold text-left transition-all border-2 flex items-start gap-2.5 cursor-pointer ${
                                isThisSelected
                                  ? listeningSubmitted
                                    ? isCorrect
                                      ? 'bg-emerald-100 border-emerald-500 text-emerald-900 font-black ring-2 ring-emerald-300'
                                      : 'bg-rose-100 border-rose-500 text-rose-900 font-black ring-2 ring-rose-300'
                                    : 'bg-rose-100 border-rose-500 text-rose-950 font-black ring-2 ring-rose-300'
                                  : listeningSubmitted && isThisCorrectAnswer
                                  ? 'bg-emerald-50 border-emerald-400 text-emerald-800 font-black'
                                  : 'bg-slate-50 border-slate-200 hover:bg-rose-50/60 text-slate-700 hover:border-rose-300'
                              }`}
                            >
                              <span
                                className={`w-6 h-6 rounded-lg flex items-center justify-center font-black text-xs shrink-0 ${
                                  isThisSelected
                                    ? listeningSubmitted
                                      ? isCorrect
                                        ? 'bg-emerald-600 text-white'
                                        : 'bg-rose-600 text-white'
                                      : 'bg-rose-600 text-white'
                                    : listeningSubmitted && isThisCorrectAnswer
                                    ? 'bg-emerald-500 text-white'
                                    : 'bg-slate-200 text-slate-700'
                                }`}
                              >
                                {letter}
                              </span>
                              <span className="pt-0.5 leading-relaxed">{opt}</span>
                            </button>
                          );
                        })}
                      </div>

                      {listeningSubmitted && (
                        <div
                          className={`p-3 rounded-xl text-xs font-semibold border ${
                            isCorrect
                              ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                              : 'bg-rose-50 text-rose-900 border-rose-200'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 font-black mb-1">
                            {isCorrect ? (
                              <span className="text-emerald-700">✅ Chính xác!</span>
                            ) : (
                              <span className="text-rose-700">❌ Chưa chính xác. Đáp án đúng: {q.correctAnswer}</span>
                            )}
                          </div>
                          <p className="text-slate-600">💡 <strong>Dẫn chứng bài nghe:</strong> {q.explanation}</p>
                        </div>
                      )}
                    </div>
                  );
                })}

                {!listeningSubmitted ? (
                  <button
                    onClick={handleSubmitListening}
                    disabled={Object.keys(listeningAnswers).length === 0}
                    className="w-full py-3 bg-rose-600 hover:bg-rose-700 disabled:opacity-50 text-white rounded-2xl font-black text-sm transition-all shadow-md active:scale-98 cursor-pointer"
                  >
                    Nộp bài Nghe & Nhận điểm
                  </button>
                ) : (
                  <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Trophy className="w-8 h-8 text-emerald-600 shrink-0" />
                      <div>
                        <p className="text-sm font-black text-emerald-800">Hoàn thành phần Bài nghe!</p>
                        <p className="text-xs text-emerald-600 font-bold">Điểm đạt được: {listeningScore} / 100 điểm</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleRegenerateListening}
                        className="px-3.5 py-2 bg-white hover:bg-rose-50 text-rose-700 border border-rose-300 rounded-xl text-xs font-black flex items-center gap-1 shadow-2xs cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-rose-600" />
                        <span>Làm lại</span>
                      </button>
                      <button
                        onClick={() => {
                          stopDialogueAudio();
                          sounds.playClick();
                          setCurrentTab('sentence');
                        }}
                        className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black flex items-center justify-center gap-1 shadow-sm cursor-pointer"
                      >
                        <span>Sang phần Hoàn thành câu</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 5: SENTENCE COMPLETION */}
          {currentTab === 'sentence' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    <span>🧩</span> 5. Hoàn thành câu (Sentence Completion)
                  </h3>
                  <p className="text-xs text-slate-500 font-bold">Chia động từ, điền từ vào chỗ trống và ghép câu chuẩn ngữ pháp (100 điểm)</p>
                </div>
                <button
                  onClick={handleRegenerateSentence}
                  className="px-3 py-1.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer shadow-2xs"
                  title="Đổi bộ 10 câu hỏi hoàn thành câu ngẫu nhiên mới"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-emerald-700" />
                  <span>🔄 Trộn 10 câu hỏi</span>
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-500">Các dạng câu hỏi ngữ pháp Unit {unit.number}</span>
                  <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    🎲 Đề thi ngẫu nhiên ({activeUnit.sentenceSection.questions.length} câu)
                  </span>
                </div>

                {activeUnit.sentenceSection.questions.map((q, idx) => {
                  if (q.type === 'SENTENCE_BUILDING' && q.wordsToOrder) {
                    const chosenWords = sentenceOrderWordsMap[q.id] || [];
                    const isCorrect = sentenceSubmitted && chosenWords.join(' ').trim().toLowerCase() === String(q.correctAnswer).trim().toLowerCase();

                    return (
                      <div key={q.id} className="bg-white rounded-2xl p-4 border-2 border-emerald-100 shadow-xs space-y-3">
                        <div className="flex items-center justify-between">
                          <p className="text-xs sm:text-sm font-black text-slate-800">
                            Câu {idx + 1} (Sắp xếp từ thành câu): {q.prompt}
                          </p>
                          {chosenWords.length > 0 && !sentenceSubmitted && (
                            <button
                              type="button"
                              onClick={() => {
                                sounds.playClick();
                                setSentenceOrderWordsMap(prev => ({ ...prev, [q.id]: [] }));
                              }}
                              className="text-[11px] font-bold text-emerald-600 hover:text-emerald-800 underline cursor-pointer"
                            >
                              Làm lại
                            </button>
                          )}
                        </div>

                        {/* Selected Words */}
                        <div className={`min-h-[48px] p-3 rounded-2xl border-2 border-dashed flex flex-wrap gap-2 items-center ${
                          sentenceSubmitted
                            ? isCorrect
                              ? 'bg-emerald-50/80 border-emerald-300'
                              : 'bg-rose-50/80 border-rose-300'
                            : 'bg-emerald-50/60 border-emerald-300'
                        }`}>
                          {chosenWords.length === 0 ? (
                            <span className="text-xs text-slate-400 font-bold">Bấm vào các từ bên dưới để ghép câu...</span>
                          ) : (
                            chosenWords.map((word, wIdx) => (
                              <button
                                key={`${q.id}_sel_${wIdx}`}
                                disabled={sentenceSubmitted}
                                onClick={() => {
                                  sounds.playClick();
                                  setSentenceOrderWordsMap(prev => {
                                    const current = prev[q.id] || [];
                                    return {
                                      ...prev,
                                      [q.id]: current.filter((_, i) => i !== wIdx)
                                    };
                                  });
                                }}
                                className="px-3 py-1.5 bg-emerald-600 text-white rounded-xl text-xs font-black shadow-xs hover:bg-emerald-700 cursor-pointer active:scale-95"
                              >
                                {word} ✕
                              </button>
                            ))
                          )}
                        </div>

                        {/* Available Bank */}
                        <div className="flex flex-wrap gap-2">
                          {q.wordsToOrder.map((word, wIdx) => {
                            const countInUsed = chosenWords.filter(w => w === word).length;
                            const countInBank = q.wordsToOrder!.filter(w => w === word).length;
                            const isAllUsed = countInUsed >= countInBank;

                            return (
                              <button
                                key={`${q.id}_avail_${wIdx}`}
                                disabled={isAllUsed || sentenceSubmitted}
                                onClick={() => {
                                  sounds.playClick();
                                  setSentenceOrderWordsMap(prev => ({
                                    ...prev,
                                    [q.id]: [...(prev[q.id] || []), word]
                                  }));
                                }}
                                className={`px-3 py-1.5 rounded-xl text-xs font-bold border-2 transition-all ${
                                  isAllUsed
                                    ? 'bg-slate-100 text-slate-300 border-slate-200 cursor-not-allowed'
                                    : 'bg-white text-slate-800 border-emerald-200 hover:bg-emerald-100 shadow-2xs cursor-pointer active:scale-95'
                                }`}
                              >
                                {word}
                              </button>
                            );
                          })}
                        </div>

                        {sentenceSubmitted && (
                          <div className={`p-3 rounded-xl text-xs font-semibold border ${
                            isCorrect
                              ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                              : 'bg-rose-50 text-rose-800 border-rose-200'
                          }`}>
                            💡 <strong>Đáp án chuẩn:</strong> {q.correctAnswer} {q.explanation ? `- ${q.explanation}` : ''}
                          </div>
                        )}
                      </div>
                    );
                  }

                  const selected = sentenceAnswers[q.id];
                  const isCorrect = selected === q.correctAnswer;

                  return (
                    <div key={q.id} className="bg-white rounded-2xl p-4 border-2 border-slate-100 shadow-xs space-y-3">
                      <p className="text-xs sm:text-sm font-black text-slate-800">
                        Câu {idx + 1}: {q.prompt}
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {q.options?.map((opt) => (
                          <button
                            key={opt}
                            disabled={sentenceSubmitted}
                            onClick={() => {
                              sounds.playClick();
                              setSentenceAnswers({ ...sentenceAnswers, [q.id]: opt });
                            }}
                            className={`p-3 rounded-xl text-xs font-bold text-left transition-all border-2 ${
                              selected === opt
                                ? sentenceSubmitted
                                  ? isCorrect
                                    ? 'bg-emerald-100 border-emerald-500 text-emerald-800 font-black'
                                    : 'bg-rose-100 border-rose-500 text-rose-800 font-black'
                                  : 'bg-emerald-100 border-emerald-500 text-emerald-900 font-black'
                                : sentenceSubmitted && opt === q.correctAnswer
                                ? 'bg-emerald-50 border-emerald-400 text-emerald-700 font-black'
                                : 'bg-slate-50 border-slate-200 hover:bg-emerald-50/50 text-slate-700'
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>

                      {sentenceSubmitted && (
                        <div className="p-3 bg-slate-50 rounded-xl text-xs text-slate-600 font-semibold border border-slate-200">
                          💡 <strong>Giải thích:</strong> {q.explanation}
                        </div>
                      )}
                    </div>
                  );
                })}

                {!sentenceSubmitted ? (
                  <button
                    onClick={handleSubmitSentence}
                    disabled={
                      !activeUnit.sentenceSection.questions.some((q) =>
                        q.type === 'SENTENCE_BUILDING'
                          ? (sentenceOrderWordsMap[q.id] || []).length > 0
                          : sentenceAnswers[q.id] !== undefined
                      )
                    }
                    className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-2xl font-black text-sm transition-all shadow-md cursor-pointer"
                  >
                    Nộp bài Hoàn thành câu & Nhận điểm
                  </button>
                ) : (
                  <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <Trophy className="w-8 h-8 text-emerald-600 shrink-0" />
                      <div>
                        <p className="text-sm font-black text-emerald-800">Hoàn thành phần Hoàn thành câu!</p>
                        <p className="text-xs text-emerald-600 font-bold">Điểm đạt được: {sentenceScore} / 100 điểm</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleRegenerateSentence}
                        className="px-3.5 py-2 bg-white hover:bg-emerald-50 text-emerald-700 border border-emerald-300 rounded-xl text-xs font-black flex items-center gap-1 shadow-2xs cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Làm lại</span>
                      </button>
                      <button
                        onClick={() => {
                          sounds.playClick();
                          setCurrentTab('writing');
                        }}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black flex items-center gap-1 shadow-sm cursor-pointer"
                      >
                        <span>Sang phần Luyện viết</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 6: WRITING (WITH AI TEACHER EVALUATION) */}
          {currentTab === 'writing' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                    <span>✍️</span> 6. Luyện viết: {activeUnit.writingSection.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-bold">AI Teacher chấm điểm trực tiếp, nhận xét ngữ pháp và góp ý bài viết (100 điểm)</p>
                </div>
                {activeUnit.writingSection.sampleEssay && <button
                  onClick={() => setShowSampleEssay(!showSampleEssay)}
                  className="px-3 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-800 rounded-xl text-xs font-black transition-all cursor-pointer"
                >
                  {showSampleEssay ? 'Ẩn bài mẫu ✨' : 'Xem bài mẫu ✨'}
                </button>}
              </div>

              {/* Prompt Card */}
              <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-3xl p-5 border-2 border-amber-200 space-y-3">
                <div className="space-y-1">
                  <p className="text-xs font-black uppercase tracking-wider text-amber-700">Đề bài:</p>
                  <p className="text-sm sm:text-base font-black text-slate-900">{activeUnit.writingSection.prompt}</p>
                  <p className="text-xs text-slate-600 font-semibold">{activeUnit.writingSection.promptVi}</p>
                </div>

                <p className="text-sm text-amber-900"><strong>Hướng dẫn:</strong> {activeUnit.writingSection.guide}</p>
                {/* Suggestions Pills */}
                <div className="border-t border-amber-200/80 pt-3 space-y-2">
                  <p className="text-xs font-bold text-amber-900">💡 Từ vựng & Cấu trúc gợi ý:</p>
                  <div className="flex flex-wrap gap-1.5">
                    {activeUnit.writingSection.suggestedKeywords.map((kw, i) => (
                      <span key={i} className="bg-white text-amber-800 text-[11px] font-bold px-2.5 py-1 rounded-lg border border-amber-200 shadow-2xs">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Sample Essay */}
                {showSampleEssay && activeUnit.writingSection.sampleEssay && (
                  <div className="bg-white rounded-2xl p-4 border border-amber-200 text-xs sm:text-sm text-slate-700 font-semibold leading-relaxed space-y-1">
                    <p className="font-black text-amber-800">📖 Bài viết mẫu tham khảo:</p>
                    <p>{activeUnit.writingSection.sampleEssay}</p>
                  </div>
                )}
              </div>

              {/* Writing Textarea */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                  <span>Nhập bài viết tiếng Anh của em:</span>
                  <span className={writingEssay.trim().split(/\s+/).filter(Boolean).length >= 50 ? 'text-emerald-600 font-black' : 'text-slate-400'}>
                    Số từ: {writingEssay.trim() ? writingEssay.trim().split(/\s+/).filter(Boolean).length : 0} / {activeUnit.writingSection.targetWords} từ
                  </span>
                </div>

                <p className="text-xs text-slate-500">Bài viết và kết quả nhận xét sẽ được lưu vào tài khoản học tập khi nộp. Không nhập thông tin cá nhân không cần thiết.</p>
                <textarea
                  rows={5}
                  maxLength={12000}
                  value={writingEssay}
                  onChange={(e) => setWritingEssay(e.target.value)}
                  placeholder="In my leisure time, I really enjoy..."
                  className="w-full p-4 rounded-2xl border-2 border-slate-200 focus:border-pink-500 focus:ring-4 focus:ring-pink-100 outline-none text-sm font-semibold text-slate-800 leading-relaxed transition-all resize-none shadow-inner"
                />

                <button
                  onClick={handleEvaluateWriting}
                  disabled={isEvaluatingWriting || !writingEssay.trim()}
                  className="w-full py-3.5 bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 disabled:opacity-50 text-white rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
                >
                  {isEvaluatingWriting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" />
                      <span>
                        {evaluatingStep === 0 && '🔍 AI đang đọc bài & kiểm tra số từ...'}
                        {evaluatingStep === 1 && '🧠 AI đang phân tích ngữ pháp & cấu trúc câu...'}
                        {evaluatingStep >= 2 && '✍️ AI đang soạn nhận xét & chấm điểm...'}
                      </span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>{writingScore !== null ? 'Gửi chấm lại với bài sửa mới' : 'Gửi bài cho AI Teacher chấm điểm (100đ)'}</span>
                    </>
                  )}
                </button>
              </div>

              {/* Real-time Thinking Step Indicator while processing */}
              {isEvaluatingWriting && (
                <div className="bg-pink-50/80 rounded-2xl p-4 border border-pink-200 animate-pulse flex items-center gap-3">
                  <span className="text-2xl animate-bounce">🤖</span>
                  <div className="space-y-1">
                    <p className="text-xs font-black text-pink-900">Giáo viên AI đang xem xét bài làm...</p>
                    <div className="flex items-center gap-2 text-[11px] font-bold text-pink-700">
                      <span className={evaluatingStep >= 0 ? 'text-pink-900 font-black' : 'opacity-40'}>1. Đọc bài 📖</span>
                      <span>→</span>
                      <span className={evaluatingStep >= 1 ? 'text-pink-900 font-black' : 'opacity-40'}>2. Check ngữ pháp 🔍</span>
                      <span>→</span>
                      <span className={evaluatingStep >= 2 ? 'text-pink-900 font-black' : 'opacity-40'}>3. Nhận xét & Cho điểm ✍️</span>
                    </div>
                  </div>
                </div>
              )}

              {/* AI Teacher Feedback Card */}
              {writingFeedback && (
                <div 
                  ref={writingFeedbackRef}
                  className={`rounded-3xl p-5 border-2 space-y-4 animate-fade-in shadow-md scroll-mt-6 ${
                    (writingScore || 0) >= 80 
                      ? 'bg-gradient-to-r from-emerald-50 via-teal-50 to-white border-emerald-400' 
                      : (writingScore || 0) >= 60
                      ? 'bg-gradient-to-r from-teal-50 via-cyan-50 to-white border-teal-400'
                      : (writingScore || 0) >= 40
                      ? 'bg-gradient-to-r from-amber-50 via-orange-50 to-white border-amber-400'
                      : 'bg-gradient-to-r from-rose-50 via-pink-50 to-white border-rose-400'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">
                        {(writingScore || 0) >= 80 ? '🌟' : (writingScore || 0) >= 60 ? '👍' : (writingScore || 0) >= 40 ? '💡' : '✍️'}
                      </span>
                      <div>
                        <h4 className={`text-sm font-black ${
                          (writingScore || 0) >= 80 
                            ? 'text-emerald-950' 
                            : (writingScore || 0) >= 60
                            ? 'text-teal-950'
                            : (writingScore || 0) >= 40
                            ? 'text-amber-950'
                            : 'text-rose-950'
                        }`}>
                          {(writingScore || 0) >= 80 
                            ? 'Xuất Sắc • Đạt Chuẩn Cao!' 
                            : (writingScore || 0) >= 60
                            ? 'Khá Tốt • Diễn Đạt Rõ Ràng!'
                            : (writingScore || 0) >= 40
                            ? 'Cần Cải Thiện • Đã Có Cố Gắng!'
                            : 'Cần Luyện Viết Thêm • Xem Gợi Ý Bên Dưới'}
                        </h4>
                        <p className={`text-[11px] font-bold ${
                          (writingScore || 0) >= 80 
                            ? 'text-emerald-700' 
                            : (writingScore || 0) >= 60
                            ? 'text-teal-700'
                            : (writingScore || 0) >= 40
                            ? 'text-amber-700'
                            : 'text-rose-700'
                        }`}>
                          {(writingScore || 0) >= 80 
                            ? '🎉 Nhận trọn vẹn +15 Xu thưởng & XP!' 
                            : (writingScore || 0) >= 60
                            ? '✨ Bài viết tốt! Em hãy xem thêm lưu ý để hoàn thiện tối đa nhé!'
                            : (writingScore || 0) >= 40
                            ? '💡 Em đã truyền tải được ý, hãy sửa theo các lưu ý để đạt điểm cao hơn nhé!'
                            : '📝 Em hãy viết thành câu tiếng Anh hoàn chỉnh có đầy đủ Chủ ngữ và Vị ngữ nhé!'}
                        </p>
                      </div>
                    </div>
                    <div className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-black shadow-xs text-white shrink-0 ${
                      (writingScore || 0) >= 80 
                        ? 'bg-emerald-600' 
                        : (writingScore || 0) >= 60
                        ? 'bg-teal-600'
                        : (writingScore || 0) >= 40
                        ? 'bg-amber-600'
                        : 'bg-rose-600'
                    }`}>
                      <Trophy className="w-4 h-4 text-yellow-300" />
                      <span>{writingScore} / 100 Điểm</span>
                    </div>
                  </div>

                  <div className="text-xs sm:text-sm text-slate-800 font-semibold leading-relaxed whitespace-pre-line bg-white/95 p-4 sm:p-5 rounded-2xl border border-slate-200/70 shadow-xs space-y-2.5">
                    <p className="leading-relaxed font-bold">{writingFeedback}</p>
                    
                    {writingDetails?.strengths && (
                      <div className="pt-2 border-t border-slate-100 flex items-start gap-2 text-emerald-800 bg-emerald-50/60 p-2.5 rounded-xl text-xs">
                        <span className="text-sm">🌟</span>
                        <div>
                          <span className="font-black text-emerald-950">Ưu điểm: </span>
                          <span>{writingDetails.strengths}</span>
                        </div>
                      </div>
                    )}

                    {writingDetails?.improvements && writingDetails.improvements !== "Bài viết chuẩn ngữ pháp và đúng yêu cầu." && (
                      <div className="flex items-start gap-2 text-rose-800 bg-rose-50/80 p-3 rounded-xl text-xs border border-rose-200">
                        <span className="text-sm">🎯</span>
                        <div>
                          <span className="font-black text-rose-950">Lưu ý lỗi sai cần sửa: </span>
                          <span className="whitespace-pre-line font-bold text-rose-900">{writingDetails.improvements}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {writingDetails?.correctedText && writingDetails.correctedText !== writingEssay && (
                    <div className="bg-amber-50/90 rounded-2xl p-4 border border-amber-300 text-xs sm:text-sm text-slate-800 font-semibold space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-black text-amber-900 flex items-center gap-1">
                          <span>✨</span> Đoạn văn gợi ý đã hoàn thiện đúng chính xác 100%:
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            sounds.playClick();
                            if (writingDetails.correctedText) {
                              setWritingEssay(writingDetails.correctedText);
                              const textarea = document.querySelector('textarea');
                              if (textarea) textarea.focus();
                            }
                          }}
                          className="px-2.5 py-1 bg-amber-200 hover:bg-amber-300 text-amber-900 rounded-lg text-[11px] font-black transition-all cursor-pointer shadow-2xs active:scale-95"
                          title="Điền đoạn văn đúng này vào ô nhập để xem lại và gửi chấm lại"
                        >
                          📋 Điền bài sửa vào ô nhập
                        </button>
                      </div>
                      <p className="italic text-slate-800 leading-relaxed font-bold bg-white/80 p-2.5 rounded-xl border border-amber-200">
                        "{writingDetails.correctedText}"
                      </p>
                    </div>
                  )}

                  {writingDetails?.suggestions && writingDetails.suggestions.length > 0 && (
                    <div className="bg-blue-50/80 rounded-2xl p-4 border border-blue-200 text-xs text-slate-800 font-semibold space-y-2">
                      <p className="font-black text-blue-900 flex items-center gap-1">
                        <Lightbulb className="w-4 h-4 text-blue-600" />
                        Gợi ý cải thiện tiếp theo:
                      </p>
                      <ul className="list-disc list-inside space-y-1 text-slate-700">
                        {writingDetails.suggestions.map((sug, i) => (
                          <li key={i}>{sug}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="flex items-center justify-between pt-1">
                    <button
                      onClick={() => {
                        sounds.playClick();
                        // Focus on textarea
                        const textarea = document.querySelector('textarea');
                        if (textarea) textarea.focus();
                      }}
                      className="px-3.5 py-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl text-xs font-black flex items-center gap-1.5 shadow-2xs transition-all cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Sửa bài & Chấm lại</span>
                    </button>

                    <button
                      onClick={() => {
                        sounds.playClick();
                        setCurrentTab('game');
                      }}
                      className="px-4 py-2.5 bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 text-white rounded-xl text-xs font-black flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
                    >
                      <span>Tiếp tục sang Mini-game</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 7: MINI-GAME */}
          {currentTab === 'game' && (
            <div className="space-y-6">
              {/* LOBBY STATE */}
              {gameState === 'lobby' && !gameSubmitted && (
                <div className="bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white border-2 border-purple-500/40 shadow-2xl space-y-6 relative overflow-hidden">
                  {/* Decorative background lights */}
                  <div className="absolute top-0 right-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl pointer-events-none" />
                  <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

                  <div className="text-center max-w-xl mx-auto space-y-3 relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-200 text-xs font-black uppercase tracking-wider">
                      <Zap className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                      <span>Đấu trường ôn tập Unit 1</span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white flex items-center justify-center gap-2">
                      <span>🎮</span>
                      <span className="bg-gradient-to-r from-pink-300 via-purple-200 to-indigo-200 bg-clip-text text-transparent">
                        {activeUnit.gameSection.title || 'Leisure Time Battle'}
                      </span>
                    </h3>

                    <p className="text-xs sm:text-sm text-purple-200 font-semibold leading-relaxed">
                      {activeUnit.gameSection.description || 'Thử thách 5 hiệp đấu trí: Ôn tập toàn diện từ vựng (DIY, Origami, Couch potato...) & ngữ pháp (Verbs of liking/disliking + V-ing)'}
                    </p>
                  </div>

                  {/* Game Rules / HUD Cards */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto relative z-10">
                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5 border border-white/10 text-center space-y-1">
                      <div className="text-xl">🎯</div>
                      <div className="text-xs font-black text-purple-200">5 Hiệp đấu</div>
                      <div className="text-[11px] text-slate-300 font-medium">Trắc nghiệm A/B/C/D</div>
                    </div>

                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5 border border-white/10 text-center space-y-1">
                      <div className="text-xl">💖</div>
                      <div className="text-xs font-black text-rose-300">3 Mạng sinh lực</div>
                      <div className="text-[11px] text-slate-300 font-medium">Cẩn thận khi chọn</div>
                    </div>

                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5 border border-white/10 text-center space-y-1">
                      <div className="text-xl">🔥</div>
                      <div className="text-xs font-black text-amber-300">Combo Streak</div>
                      <div className="text-[11px] text-slate-300 font-medium">Thưởng chuỗi đúng</div>
                    </div>

                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3.5 border border-white/10 text-center space-y-1">
                      <div className="text-xl">🏆</div>
                      <div className="text-xs font-black text-emerald-300">100 Điểm</div>
                      <div className="text-[11px] text-slate-300 font-medium">+XP & Xu vàng</div>
                    </div>
                  </div>

                  {/* Start Button */}
                  <div className="pt-2 text-center relative z-10">
                    <button
                      onClick={() => {
                        sounds.playClick();
                        setGameState('playing');
                      }}
                      className="px-8 py-4 bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 hover:from-pink-600 hover:to-indigo-700 text-white rounded-2xl font-black text-sm sm:text-base shadow-xl hover:shadow-purple-500/25 active:scale-95 transition-all inline-flex items-center gap-2 cursor-pointer ring-4 ring-purple-500/30"
                    >
                      <Play className="w-5 h-5 fill-white" />
                      <span>BẮT ĐẦU VÀO TRẬN ĐẤU</span>
                    </button>
                  </div>
                </div>
              )}

              {/* ARENA PLAYING STATE */}
              {gameState === 'playing' && (
                <div className="space-y-4">
                  {/* Game Top HUD */}
                  <div className="bg-gradient-to-r from-slate-900 via-purple-950 to-slate-900 rounded-2xl p-4 text-white border-2 border-purple-500/40 shadow-lg flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="px-3 py-1 rounded-xl bg-purple-600/60 border border-purple-400/40 text-xs font-black flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" />
                        <span>Hiệp {gameActiveIndex + 1} / {activeUnit.gameSection.gameQuestions?.length || 5}</span>
                      </div>

                      {/* Lives */}
                      <div className="flex items-center gap-1 text-xs font-bold text-slate-300">
                        <span>Sinh lực:</span>
                        <div className="flex items-center gap-0.5">
                          {[1, 2, 3].map((heart) => (
                            <Heart
                              key={heart}
                              className={`w-4 h-4 ${
                                heart <= gameLives
                                  ? 'text-rose-500 fill-rose-500 animate-pulse'
                                  : 'text-slate-600 fill-slate-700'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      {/* Streak */}
                      <div className={`px-3 py-1 rounded-xl text-xs font-black flex items-center gap-1 transition-all ${
                        gameStreak > 0 
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-400/50 animate-bounce' 
                          : 'bg-white/5 text-slate-400'
                      }`}>
                        <Flame className={`w-3.5 h-3.5 ${gameStreak > 0 ? 'text-amber-400 fill-amber-400' : 'text-slate-500'}`} />
                        <span>Combo x{gameStreak}</span>
                      </div>

                      <button
                        onClick={restartMiniGame}
                        className="p-1.5 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold text-slate-300 transition-all cursor-pointer"
                        title="Tạo trận đấu mới ngẫu nhiên"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-pink-500 to-purple-600 h-full transition-all duration-300"
                      style={{
                        width: `${((gameActiveIndex + 1) / (activeUnit.gameSection.gameQuestions?.length || 5)) * 100}%`
                      }}
                    />
                  </div>

                  {/* Active Question Box */}
                  {activeUnit.gameSection.gameQuestions && activeUnit.gameSection.gameQuestions[gameActiveIndex] && (() => {
                    const currentQ = activeUnit.gameSection.gameQuestions[gameActiveIndex];
                    const selected = gameAnswers[currentQ.id];
                    const hasAnswered = !!selected;
                    const isCorrect = selected === currentQ.correctAnswer;
                    const optionLetters = ['A', 'B', 'C', 'D'];

                    return (
                      <div className="bg-white rounded-3xl p-6 border-2 border-purple-200 shadow-md space-y-5">
                        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                          <span className="text-xs font-black text-purple-700 uppercase tracking-wider flex items-center gap-1.5">
                            <Gamepad2 className="w-4 h-4" />
                            <span>Câu hỏi {gameActiveIndex + 1} : Ôn tập Unit 1</span>
                          </span>

                          <button
                            onClick={() => speakText(currentQ.prompt.replace(/🚀/g, ''))}
                            className="p-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-700 text-xs font-bold flex items-center gap-1.5 transition-all"
                            title="Nghe câu hỏi"
                          >
                            <Volume2 className="w-4 h-4" />
                            <span className="text-[11px] hidden sm:inline">Phát âm</span>
                          </button>
                        </div>

                        {/* Question Prompt */}
                        <div className="p-4 bg-purple-50/50 rounded-2xl border border-purple-100">
                          <p className="text-sm sm:text-base font-black text-slate-800 leading-relaxed">
                            {currentQ.prompt}
                          </p>
                        </div>

                        {/* 4 Options */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          {currentQ.options?.map((opt, optIdx) => {
                            const letter = optionLetters[optIdx] || String.fromCharCode(65 + optIdx);
                            const isThisSelected = selected === opt;
                            const isThisCorrect = opt === currentQ.correctAnswer;

                            return (
                              <button
                                key={opt}
                                disabled={hasAnswered}
                                onClick={() => handleGameSelectOption(currentQ.id, opt, String(currentQ.correctAnswer))}
                                className={`p-4 rounded-2xl text-xs sm:text-sm font-bold text-left transition-all border-2 flex items-start gap-3 cursor-pointer ${
                                  isThisSelected
                                    ? isThisCorrect
                                      ? 'bg-emerald-100 border-emerald-500 text-emerald-900 font-black ring-2 ring-emerald-400'
                                      : 'bg-rose-100 border-rose-500 text-rose-900 font-black ring-2 ring-rose-400'
                                    : hasAnswered && isThisCorrect
                                    ? 'bg-emerald-50 border-emerald-400 text-emerald-800 font-black'
                                    : hasAnswered
                                    ? 'bg-slate-50 border-slate-200 opacity-60 text-slate-600'
                                    : 'bg-slate-50 border-slate-200 hover:bg-purple-50 hover:border-purple-300 text-slate-700'
                                }`}
                              >
                                <span
                                  className={`w-7 h-7 rounded-xl flex items-center justify-center font-black text-xs shrink-0 ${
                                    isThisSelected
                                      ? isThisCorrect
                                        ? 'bg-emerald-600 text-white'
                                        : 'bg-rose-600 text-white'
                                      : hasAnswered && isThisCorrect
                                      ? 'bg-emerald-500 text-white'
                                      : 'bg-slate-200 text-slate-700'
                                  }`}
                                >
                                  {letter}
                                </span>
                                <span className="pt-0.5 leading-relaxed">{opt}</span>
                              </button>
                            );
                          })}
                        </div>

                        {/* Instant Feedback after answering */}
                        {hasAnswered && (
                          <div
                            className={`p-4 rounded-2xl text-xs sm:text-sm font-semibold border-2 animate-fade-in ${
                              isCorrect
                                ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                                : 'bg-rose-50 text-rose-900 border-rose-300'
                            }`}
                          >
                            <div className="flex items-center gap-2 font-black mb-1">
                              {isCorrect ? (
                                <span className="text-emerald-700 flex items-center gap-1">
                                  <span>✅ Chính xác!</span>
                                  {gameStreak > 1 && <span className="text-amber-600">(🔥 Combo x{gameStreak})</span>}
                                </span>
                              ) : (
                                <span className="text-rose-700">❌ Chưa chính xác. Đáp án đúng: {currentQ.correctAnswer}</span>
                              )}
                            </div>
                            <p className="text-slate-600 text-xs">💡 <strong>Giải thích kiến thức:</strong> {currentQ.explanation}</p>
                          </div>
                        )}

                        {/* Next / Submit Control */}
                        {hasAnswered && (
                          <div className="flex items-center justify-between pt-2">
                            {gameActiveIndex > 0 && gameActiveIndex < (activeUnit.gameSection.gameQuestions.length - 1) ? (
                              <button
                                type="button"
                                onClick={() => handleSubmitGame()}
                                className="text-xs font-bold text-slate-500 hover:text-slate-700 underline cursor-pointer"
                              >
                                Nộp bài sớm ({Object.keys(gameAnswers).length}/10 câu)
                              </button>
                            ) : <div />}

                            {gameActiveIndex < (activeUnit.gameSection.gameQuestions.length - 1) ? (
                              <button
                                onClick={() => {
                                  sounds.playClick();
                                  setGameActiveIndex(gameActiveIndex + 1);
                                }}
                                className="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 shadow-md transition-all active:scale-95 cursor-pointer"
                              >
                                <span>Sang câu tiếp theo</span>
                                <ArrowRight className="w-4 h-4" />
                              </button>
                            ) : (
                              <button
                                onClick={() => handleSubmitGame()}
                                className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-2xl font-black text-xs sm:text-sm flex items-center gap-2 shadow-lg transition-all active:scale-95 cursor-pointer"
                              >
                                <Trophy className="w-4 h-4" />
                                <span>Hoàn thành & Nhận điểm thưởng!</span>
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })()}
                </div>
              )}

              {/* COMPLETED STATE / RESULT BOARD */}
              {(gameState === 'completed' || gameSubmitted) && (
                <div className="bg-gradient-to-br from-indigo-950 via-purple-900 to-slate-900 border-2 border-purple-400/50 rounded-3xl p-6 sm:p-8 text-white text-center space-y-6 shadow-2xl">
                  <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-yellow-400 to-amber-500 text-white flex items-center justify-center text-4xl mx-auto shadow-xl ring-4 ring-yellow-400/30">
                    🏆
                  </div>

                  <div className="space-y-2 max-w-md mx-auto">
                    <h3 className="text-2xl font-black text-white">Hoàn Thành Mini-game Unit 1!</h3>
                    <p className="text-xs sm:text-sm text-purple-200 font-semibold">
                      Bạn đã hoàn thành thử thách ôn tập từ vựng & ngữ pháp Leisure Time.
                    </p>
                  </div>

                  {/* Stats Badges */}
                  <div className="grid grid-cols-3 gap-3 max-w-md mx-auto">
                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
                      <div className="text-lg font-black text-emerald-400">{gameScore || 100} / 100</div>
                      <div className="text-[11px] text-slate-300 font-bold">Điểm số</div>
                    </div>

                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
                      <div className="text-lg font-black text-amber-400">x{gameMaxStreak || gameStreak}</div>
                      <div className="text-[11px] text-slate-300 font-bold">Combo cao nhất</div>
                    </div>

                    <div className="bg-white/10 backdrop-blur-md rounded-2xl p-3 border border-white/10">
                      <div className="text-lg font-black text-pink-400">+{Math.round((gameScore || 100) * 0.5) + 20} XP</div>
                      <div className="text-[11px] text-slate-300 font-bold">Thưởng kinh nghiệm</div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <button
                      onClick={restartMiniGame}
                      className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-black transition-all flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Chơi lại (Đề mới)</span>
                    </button>

                    <button
                      onClick={() => {
                        sounds.playClick();
                        setCurrentTab('overview');
                      }}
                      className="px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-xl text-xs font-black transition-all shadow-md cursor-pointer"
                    >
                      Xem bảng tổng kết Unit {unit.number}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

        </div>

      </div>

      {/* 10/10 Celebration Modal Overlay */}
      {tenQuestionsCelebration?.show && (
        <div 
          id="ten-questions-celebration-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-300"
        >
          <div className="relative w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-amber-300 text-center space-y-4 animate-in zoom-in-95 duration-300">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-tr from-amber-400 to-yellow-300 text-white flex items-center justify-center text-4xl shadow-lg ring-4 ring-amber-200 animate-bounce">
              ✨
            </div>

            <div className="space-y-2">
              <span className="inline-block px-3 py-1 bg-amber-100 text-amber-800 text-xs font-black rounded-full uppercase tracking-wider">
                Thành tích trọn vẹn
              </span>
              <h3 className="text-2xl font-black text-slate-900 leading-tight">
                🎉 Tuyệt vời! Em đã hoàn thành 10/10 câu!
              </h3>
              <p className="text-slate-600 text-sm font-medium">
                Em đã hoàn thành xuất sắc toàn bộ 10 câu hỏi của phần{' '}
                <strong className="text-indigo-600">{tenQuestionsCelebration.sectionTitle}</strong>. Hãy tiếp tục phát huy nhé!
              </p>
            </div>

            <div className="pt-2 flex justify-center">
              <button
                id="dismiss-ten-questions-celebration-btn"
                onClick={() => {
                  sounds.playClick();
                  setTenQuestionsCelebration(null);
                }}
                className="px-8 py-3 bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-600 hover:to-yellow-600 text-white font-black text-sm rounded-2xl shadow-lg hover:shadow-xl transition-all cursor-pointer active:scale-95 flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4" />
                <span>Tiếp tục học nào!</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
