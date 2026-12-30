import React, { useState, useRef, useEffect, useMemo } from 'react';
import { UserProfile } from '../../types';
import { OctarMascot } from '../common/OctarMascot';
import { Mic, Sparkles, Loader2, Volume2, Headphones, CheckCircle2, Square, Check, ArrowRight, ArrowLeft, Coins, Award, X, AlertTriangle, RefreshCw, Compass, BookOpen, Layers, Flame, Lock } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';
import { AIService } from '../../services/AIService';
import { UserService } from '../../services/UserService';
import { answerEvidence, elapsedSeconds } from '../../services/LearningAttempt';
import { SpeakingHistoryService } from '../../services/SpeakingHistoryService';
import { triggerConfetti } from '../../utils/confetti';
import { analyzeSpeechDiff } from '../../utils/phoneticGuide';
import {
  SpeakingSentenceItem,
  AI_TEACHER_CONVERSATION_TOPICS,
  SPEAKING_TOPIC_SENTENCES,
  SHADOWING_COMPLIMENTS,
  SHADOWING_TOPIC_COMPLIMENTS,
  generateAlgorithmicSpeakingSentence
} from '../../data/speakingTopicsData';

interface SpeakingScreenProps {
  user: UserProfile;
  onUserUpdate?: (user: UserProfile) => void;
}

export type ShadowingStep = 'listen' | 'record' | 'retry' | 'completed';

interface RewardToastInfo {
  id: string;
  coins: number;
  title: string;
  message: string;
  type: 'shadowing_sentence' | 'shadowing_topic';
}

export const SpeakingScreen: React.FC<SpeakingScreenProps> = ({ user, onUserUpdate }) => {
  // Topic Selection State: When null, show 19 Topics list. When set, show Topic Speaking runner.
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);

  // Dynamic sentence stream for each topic
  const [topicStreams, setTopicStreams] = useState<Record<string, SpeakingSentenceItem[]>>({});
  const [currentSentenceIdx, setCurrentSentenceIdx] = useState<number>(0);
  const [usedSentencesSet, setUsedSentencesSet] = useState<Set<string>>(new Set());

  // UI interaction states
  const [shadowingStep, setShadowingStep] = useState<ShadowingStep>('listen');
  const [shadowingSpeed, setShadowingSpeed] = useState<number>(0.70);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [isEvaluating, setIsEvaluating] = useState<boolean>(false);
  const [isGeneratingSentence, setIsGeneratingSentence] = useState<boolean>(false);
  const [recordedText, setRecordedText] = useState<string>('');
  const [shadowingFeedback, setShadowingFeedback] = useState<string | null>(null);
  const [shadowingStatus, setShadowingStatus] = useState<string | null>(null);
  const [shadowingScore, setShadowingScore] = useState<number | null>(null);
  const [shadowingTargetPhrase, setShadowingTargetPhrase] = useState<string>('');
  const [shadowingProblemPhrases, setShadowingProblemPhrases] = useState<Array<{
    phrase: string;
    isPhrase: boolean;
    ipa?: string;
    viPhonetic?: string;
    viGuide?: string;
    explanation?: string;
    stepGuide?: string;
    words?: Array<{
      word: string;
      ipa: string;
      viPhonetic?: string;
      viGuide?: string;
      tip?: string;
      note?: string;
    }>;
  }>>([]);
  const [shadowingProblemWords, setShadowingProblemWords] = useState<Array<{
    word: string;
    ipa: string;
    viPhonetic?: string;
    viGuide?: string;
    tip?: string;
    note?: string;
  }>>([]);
  const [showTranslation, setShowTranslation] = useState<boolean>(true);

  // Rewards tracking
  const [rewardToast, setRewardToast] = useState<RewardToastInfo | null>(null);
  const toastTimerRef = useRef<any>(null);
  const [completedSentencesCount, setCompletedSentencesCount] = useState<number>(0);

  // Selected topic metadata
  const currentTopicMeta = useMemo(() => {
    return AI_TEACHER_CONVERSATION_TOPICS.find(t => t.id === selectedTopicId) || AI_TEACHER_CONVERSATION_TOPICS[0];
  }, [selectedTopicId]);

  // Current active sentence item
  const currentSentenceItem = useMemo((): SpeakingSentenceItem => {
    if (!selectedTopicId) {
      return { id: 'default', en: 'Hello! Welcome to English Speaking.', vi: 'Xin chào! Chào mừng đến với Luyện nói.', level: 'basic', topicId: 'self-family' };
    }
    const stream = topicStreams[selectedTopicId] || SPEAKING_TOPIC_SENTENCES[selectedTopicId] || [];
    if (stream.length === 0) {
      return { id: 'init', en: 'Hello! It is very nice to meet you today.', vi: 'Xin chào! Rất vui được gặp bạn hôm nay.', level: 'basic', topicId: selectedTopicId };
    }
    return stream[currentSentenceIdx % stream.length] || stream[0];
  }, [selectedTopicId, topicStreams, currentSentenceIdx]);

  // Initialize fresh stream for a topic guaranteeing no repeated sentences from past sessions
  const initializeTopicStream = (topicId: string) => {
    const studentId = SpeakingHistoryService.getStudentId(user);
    const pastUsed = SpeakingHistoryService.getUsedSentences(studentId, topicId);
    const bank = SPEAKING_TOPIC_SENTENCES[topicId] || SPEAKING_TOPIC_SENTENCES['self-family'] || [];

    // Filter out any sentence that this student has already practiced in previous sessions
    const unusedBank = bank.filter(item => !SpeakingHistoryService.isSentenceUsed(item.en, pastUsed));

    let initialStream: SpeakingSentenceItem[] = [];
    if (unusedBank.length > 0) {
      initialStream = [...unusedBank];
    } else {
      // If student has already practiced all bank sentences in previous sessions,
      // generate a fresh, unique Grade 8 sentence on the fly that has never been used
      const freshSentence = generateAlgorithmicSpeakingSentence(topicId, 'basic', pastUsed);
      initialStream = [freshSentence];
    }

    setTopicStreams(prev => ({
      ...prev,
      [topicId]: initialStream
    }));

    if (initialStream[0]) {
      SpeakingHistoryService.recordUsedSentence(studentId, topicId, initialStream[0].en);
      setUsedSentencesSet(new Set([...pastUsed, initialStream[0].en.toLowerCase().trim()]));
    }
  };

  // Determine difficulty level dynamically based on current index
  const getCurrentDifficultyLevel = (index: number): 'basic' | 'intermediate' | 'advanced' => {
    if (index < 3) return 'basic';
    if (index < 7) return 'intermediate';
    return 'advanced';
  };

  // Trigger reward toast
  const triggerRewardToast = (info: Omit<RewardToastInfo, 'id'>) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    const id = `reward_${Date.now()}_${Math.random()}`;
    setRewardToast({ ...info, id });
    toastTimerRef.current = setTimeout(() => {
      setRewardToast(null);
    }, 4000);
  };

  // Select Topic: builds a brand new, non-repeating sentence stream for this session
  const handleSelectTopic = (topicId: string) => {
    sounds.playCorrect();
    handleStopSpeaking();

    initializeTopicStream(topicId);
    setSelectedTopicId(topicId);
    setCurrentSentenceIdx(0);
    setShadowingStep('listen');
    setRecordedText('');
    setShadowingFeedback(null);
    setShadowingStatus(null);
    setShadowingScore(null);
    setShadowingTargetPhrase('');
    setShadowingProblemPhrases([]);
    setShadowingProblemWords([]);
  };

  // Fetch or advance to next unique sentence (No repetition in session or across sessions)
  const handleGenerateOrNextSentence = async () => {
    sounds.playClick();
    handleStopSpeaking();

    if (!selectedTopicId) return;

    const topicId = selectedTopicId;
    const studentId = SpeakingHistoryService.getStudentId(user);
    const pastUsed = SpeakingHistoryService.getUsedSentences(studentId, topicId);
    const currentStream = topicStreams[topicId] || [];
    const nextIdx = currentSentenceIdx + 1;
    const targetLevel = getCurrentDifficultyLevel(nextIdx);

    // If nextIdx exists in stream and has not been used previously, use it
    if (nextIdx < currentStream.length) {
      const candidate = currentStream[nextIdx];
      if (candidate && !SpeakingHistoryService.isSentenceUsed(candidate.en, pastUsed)) {
        SpeakingHistoryService.recordUsedSentence(studentId, topicId, candidate.en);
        setUsedSentencesSet(prev => new Set(prev).add(candidate.en.toLowerCase().trim()));
        setCurrentSentenceIdx(nextIdx);
        setShadowingStep('listen');
        setRecordedText('');
        setShadowingFeedback(null);
        setShadowingStatus(null);
        setShadowingScore(null);
        setShadowingTargetPhrase('');
        setShadowingProblemPhrases([]);
        setShadowingProblemWords([]);
        return;
      }
    }

    // Otherwise generate a brand new unique Grade 8 sentence via AI / Dynamic Engine
    setIsGeneratingSentence(true);
    setShadowingStatus('✨ AI đang sáng tạo câu luyện nói mới toanh cho bạn...');

    // Combine all history + current stream + active session
    const allExcluded = Array.from(new Set([
      ...pastUsed,
      ...currentStream.map(s => s.en),
      ...Array.from(usedSentencesSet)
    ]));

    try {
      const generated = await AIService.generateSpeakingSentence(
        topicId,
        currentTopicMeta.name,
        targetLevel,
        allExcluded
      );

      let finalEn = generated.en;
      let finalVi = generated.vi;
      let finalLevel = generated.level;

      // Ensure client-side verification
      if (SpeakingHistoryService.isSentenceUsed(finalEn, allExcluded)) {
        const fallbackItem = generateAlgorithmicSpeakingSentence(topicId, targetLevel, allExcluded);
        finalEn = fallbackItem.en;
        finalVi = fallbackItem.vi;
        finalLevel = fallbackItem.level;
      }

      const newItem: SpeakingSentenceItem = {
        id: `ai_gen_${topicId}_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
        en: finalEn,
        vi: finalVi,
        level: finalLevel,
        topicId
      };

      SpeakingHistoryService.recordUsedSentence(studentId, topicId, newItem.en);
      setUsedSentencesSet(prev => new Set(prev).add(newItem.en.toLowerCase().trim()));

      setTopicStreams(prev => {
        const list = prev[topicId] || [];
        return {
          ...prev,
          [topicId]: [...list, newItem]
        };
      });

      setCurrentSentenceIdx(nextIdx);
      setShadowingStep('listen');
      setRecordedText('');
      setShadowingFeedback(null);
      setShadowingStatus(null);
      setShadowingScore(null);
      setShadowingTargetPhrase('');
      setShadowingProblemPhrases([]);
      setShadowingProblemWords([]);
    } catch (e) {
      console.error('Error generating new sentence:', e);
      // Fallback dynamic generator guaranteed unique
      const fallbackItem = generateAlgorithmicSpeakingSentence(topicId, targetLevel, allExcluded);
      SpeakingHistoryService.recordUsedSentence(studentId, topicId, fallbackItem.en);
      setUsedSentencesSet(prev => new Set(prev).add(fallbackItem.en.toLowerCase().trim()));

      setTopicStreams(prev => ({
        ...prev,
        [topicId]: [...(prev[topicId] || []), fallbackItem]
      }));
      setCurrentSentenceIdx(nextIdx);
      setShadowingStep('listen');
      setRecordedText('');
      setShadowingFeedback(null);
      setShadowingStatus(null);
      setShadowingScore(null);
      setShadowingTargetPhrase('');
      setShadowingProblemPhrases([]);
      setShadowingProblemWords([]);
    } finally {
      setIsGeneratingSentence(false);
    }
  };

  // Record Success & Rewards when >= 70%
  const handleRecordShadowingSuccess = (sentenceText: string) => {
    const studentId = SpeakingHistoryService.getStudentId(user);
    if (selectedTopicId) {
      SpeakingHistoryService.recordUsedSentence(studentId, selectedTopicId, sentenceText);
    }
    setUsedSentencesSet(prev => new Set(prev).add(sentenceText.toLowerCase().trim()));
    setCompletedSentencesCount(prev => prev + 1);

    const sentenceCoins = 3;
    const sentenceXP = 5;
    const { user: updatedUser } = UserService.addRewards(sentenceXP, sentenceCoins);
    onUserUpdate?.(updatedUser);

    const compliments = [
      "🌟 Great job! Em phát âm rất tốt!",
      "🎉 Excellent! Em đã nói khá rõ và chính xác!",
      "🌟 Very good! Ngữ điệu tự nhiên và chuẩn xác!",
      "👏 Awesome! Phát âm đầy đủ và lưu loát!"
    ];
    const randomPraise = compliments[Math.floor(Math.random() * compliments.length)];

    triggerRewardToast({
      coins: sentenceCoins,
      title: `+${sentenceCoins} Xu: Phát âm đạt chuẩn (≥ 70%)!`,
      message: randomPraise,
      type: 'shadowing_sentence'
    });

    // Milestone bonus every 5 completed sentences
    if ((completedSentencesCount + 1) % 5 === 0) {
      const milestoneCoins = 10;
      const milestoneXP = 20;
      const { user: bonusUser } = UserService.addRewards(milestoneXP, milestoneCoins);
      onUserUpdate?.(bonusUser);
      sounds.playFanfare();
      triggerConfetti();

      setTimeout(() => {
        triggerRewardToast({
          coins: milestoneCoins,
          title: `🏆 Thưởng Mốc: Hoàn thành ${completedSentencesCount + 1} câu!`,
          message: "Tuyệt đỉnh nỗ lực phát âm! Thưởng thêm 10 Xu bứt phá!",
          type: 'shadowing_topic'
        });
      }, 1200);
    }
  };

  // Web Speech synthesis to read sentence
  const handleSpeakSentence = (text: string, customRate?: number) => {
    try {
      sounds.playClick();
      if (!('speechSynthesis' in window)) {
        alert('Trình duyệt của bạn chưa hỗ trợ phát âm (Web Speech API).');
        return;
      }
      window.speechSynthesis.cancel();

      const cleaned = text
        .replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F000}-\u{1F02F}\u{1F0A0}-\u{1F0FF}\u{1F100}-\u{1F64F}\u{1F680}-\u{1F6FF}]/gu, '')
        .replace(/[*_#`~[\]()]/g, ' ')
        .replace(/&/g, ' and ')
        .replace(/%/g, ' percent ')
        .replace(/\bGrade 8\b/gi, 'Grade eight')
        .replace(/\bUnit 1\b/gi, 'Unit one')
        .replace(/\bClass 8A\b/gi, 'Class eight A')
        .replace(/\b8th\b/gi, 'eighth')
        .replace(/\s+/g, ' ')
        .trim();
      if (!cleaned) return;

      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.lang = 'en-US';
      utterance.rate = customRate || shadowingSpeed || 0.70;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;

      const voices = window.speechSynthesis.getVoices();
      const enVoices = voices.filter(v => v.lang.startsWith('en') || v.lang.includes('US') || v.lang.includes('GB'));
      
      const scoredVoices = (enVoices.length > 0 ? enVoices : voices).map(v => {
        let score = 0;
        const lower = v.name.toLowerCase();
        const langLower = v.lang.toLowerCase();
        if (lower.includes('online (natural)') || lower.includes('neural') || lower.includes('natural')) score += 2000;
        if (lower.includes('enhanced') || lower.includes('premium')) score += 1500;
        if (lower.includes('google') || lower.includes('siri') || lower.includes('apple')) score += 1200;
        if (langLower === 'en-us' || langLower === 'en_us') score += 300;
        if (lower.includes('jenny') || lower.includes('guy') || lower.includes('samantha') || lower.includes('daniel')) score += 200;
        return { voice: v, score };
      });
      scoredVoices.sort((a, b) => b.score - a.score);
      const bestVoice = scoredVoices[0]?.voice;

      if (bestVoice) {
        utterance.voice = bestVoice;
      }
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.error('Speech synthesis error:', e);
    }
  };

  const handleStopSpeaking = () => {
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch (e) {}
  };

  // Record with Speech Recognition
  const handleStartRecording = () => {
    if (isListening || isEvaluating) return;
    const recordingStarted = Date.now();
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Trình duyệt chưa hỗ trợ ghi âm Speech Recognition. Hãy dùng Chrome trên máy tính hoặc Android!');
      return;
    }

    try {
      sounds.playClick();
      handleStopSpeaking();
      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      setIsListening(true);
      setShadowingStep('record');
      setShadowingStatus('🎙️ Đang nghe... Hãy đọc to, rõ ràng câu mẫu!');
      setShadowingFeedback(null);
      setShadowingProblemWords([]);

      recognition.onresult = async (event: any) => {
        // Ignore stale results if the student changed account while the microphone was working.
        if (!UserService.isSessionActive() || UserService.getUser().id !== user.id) return;
        const transcript = (event.results?.[0]?.[0]?.transcript || '').trim();
        setIsListening(false);
        setRecordedText(transcript);

        if (!transcript) {
          setIsEvaluating(false);
          setShadowingStep('retry');
          setShadowingScore(0);
          setShadowingTargetPhrase('');
          setShadowingProblemPhrases([]);
          setShadowingProblemWords([]);
          setShadowingStatus('⚠️ Micro chưa thu được giọng đọc rõ ràng. Vui lòng bấm "🔄 3. Bấm để Đọc lại câu này" và đọc to rõ hơn nhé!');
          setShadowingFeedback(`[KẾT QUẢ]: ⚠️ CHƯA ĐẠT (0/100) — CHƯA THU ĐƯỢC GIỌNG NÓI

📢 THÔNG BÁO TỪ AI:
Hệ thống không nghe rõ hoặc chưa thu đủ dữ liệu âm thanh từ microphone để xác định lỗi phát âm.

👉 HƯỚNG DẪN:
1. Nút "CÂU TIẾP THEO" chưa mở (cần đạt từ 70% trở lên).
2. Em hãy kiểm tra lại microphone và đọc to rõ ràng hơn.
3. Bấm "🔊 1. Nghe mẫu" (tốc độ 0.75x) để nghe lại câu, sau đó bấm "🔄 3. Bấm để Đọc lại câu này" để thử lại nhé!`);
          return;
        }

        const durationSeconds = elapsedSeconds(recordingStarted);
        const saveSpeakingResult = (score: number, passed: boolean, feedback: string) => {
          if (UserService.getUser().id !== user.id) return;
          UserService.recordSpeakingAttempt(currentSentenceItem.id, currentTopicMeta.name, score, {
            durationSeconds,
            answers: [answerEvidence({
              id: currentSentenceItem.id, type: 'SPEAKING', prompt: 'Đọc câu mẫu',
              content: currentSentenceItem.en, correctAnswer: currentSentenceItem.en, explanation: ''
            }, transcript, passed, feedback)]
          });
        };
        setIsEvaluating(true);
        setShadowingStatus('🤖 AI đang phân tích kết quả nhận diện giọng nói...');

        try {
          const evalResult = await AIService.evaluateShadowingSpeech(
            currentSentenceItem.en,
            transcript,
            currentTopicMeta.name
          );

          saveSpeakingResult(evalResult.score, evalResult.score >= 70 || evalResult.isPassed, evalResult.feedback);
          setShadowingFeedback(evalResult.feedback);
          setShadowingScore(evalResult.score);
          setShadowingTargetPhrase(evalResult.targetPhrase || '');
          setShadowingProblemPhrases(evalResult.problemPhrases || []);
          setShadowingProblemWords(evalResult.problemWords || []);

          // STRICT 70% THRESHOLD TO UNLOCK NEXT SENTENCE
          if (evalResult.score >= 70 || evalResult.isPassed) {
            setShadowingStep('completed');
            setShadowingStatus('🎉 Đạt yêu cầu (≥ 70%)! Nút "➡️ CÂU TIẾP THEO" đã mở. Em hãy tự bấm nút khi sẵn sàng.');
            sounds.playSuccess();
            sounds.playCoin();
            handleRecordShadowingSuccess(currentSentenceItem.en);
            // System never auto-advances. Awaits student to explicitly click Next.
          } else {
            setShadowingStep('retry');
            setShadowingStatus('⚠️ Phát âm dưới 70%. Nút "CÂU TIẾP THEO" chưa mở. Em hãy xem từ cần sửa và bấm "🔄 3. Bấm để Đọc lại câu này" nhé!');
            sounds.playClick();
          }
        } catch (err) {
          console.error(err);
          // Grounded fallback scoring based on exact phonetic word comparison
          const diff = analyzeSpeechDiff(currentSentenceItem.en, transcript);
          saveSpeakingResult(diff.score, diff.score >= 70 || diff.isPassed, '[Đánh giá dự phòng] ' + diff.feedback);
          setShadowingScore(diff.score);
          setShadowingFeedback(diff.feedback);
          setShadowingTargetPhrase(diff.targetPhrase || '');
          setShadowingProblemPhrases(diff.problemPhrases || []);
          setShadowingProblemWords(diff.problemWords || []);

          if (diff.score >= 70 || diff.isPassed) {
            setShadowingStep('completed');
            setShadowingStatus('🎉 Đạt yêu cầu (≥ 70%)! Nút "➡️ CÂU TIẾP THEO" đã mở. Em hãy tự bấm nút khi sẵn sàng.');
            sounds.playSuccess();
            sounds.playCoin();
            handleRecordShadowingSuccess(currentSentenceItem.en);
          } else {
            setShadowingStep('retry');
            setShadowingStatus('⚠️ Phát âm dưới 70%. Nút "CÂU TIẾP THEO" chưa mở. Em hãy xem từ cần sửa và bấm "🔄 3. Bấm để Đọc lại câu này" nhé!');
            sounds.playClick();
          }
        } finally {
          setIsEvaluating(false);
        }
      };

      recognition.onerror = (event: any) => {
        console.error('Speech recognition error:', event.error);
        setIsListening(false);
        setShadowingStep('retry');
        setShadowingTargetPhrase('');
        setShadowingProblemPhrases([]);
        setShadowingProblemWords([]);
        if (event.error === 'not-allowed') {
          setShadowingStatus('⚠️ Đã từ chối quyền truy cập Microphone. Vui lòng cấp quyền micro cho trình duyệt!');
        } else if (event.error === 'no-speech') {
          setShadowingScore(0);
          setShadowingStatus('⚠️ Không nghe thấy giọng nói. Vui lòng bấm "🔄 3. Bấm để Đọc lại câu này" và đọc to rõ hơn nhé!');
          setShadowingFeedback(`[KẾT QUẢ]: ⚠️ CHƯA ĐẠT — KHÔNG NGHE THẤY GIỌNG NÓI

📢 THÔNG BÁO TỪ AI:
Hệ thống không phát hiện âm thanh giọng nói (không đủ dữ liệu âm thanh để xác định lỗi).

👉 HƯỚNG DẪN:
1. Em hãy kiểm tra micro và đọc to rõ ràng hơn.
2. Bấm "🔊 1. Nghe mẫu" (tốc độ 0.75x) rồi bấm "🔄 3. Bấm để Đọc lại câu này" nhé!`);
        } else {
          setShadowingStatus(`⚠️ Lỗi thu âm (${event.error}). Vui lòng bấm "🔄 3. Bấm để Đọc lại câu này" để thử lại!`);
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
    } catch (err) {
      console.error(err);
      setIsListening(false);
      alert('Không thể kết nối Microphone trên thiết bị này.');
    }
  };

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
      handleStopSpeaking();
    };
  }, []);

  // VIEW 1: 19 Topics List Screen
  if (!selectedTopicId) {
    return (
      <div className="max-w-5xl mx-auto space-y-6 pb-16 animate-fade-in relative">
        {/* Floating Reward Toast Notification */}
        {rewardToast && (
          <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-11/12 max-w-md animate-bounce-in shadow-2xl">
            <div className="bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 rounded-3xl p-4 text-white border-2 border-yellow-200 shadow-2xl flex items-center gap-3.5 backdrop-blur-md">
              <div className="w-12 h-12 rounded-2xl bg-white/25 flex items-center justify-center text-2xl shrink-0 border border-white/40 shadow-inner animate-pulse">
                🪙
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-200 shrink-0" />
                  <h4 className="text-sm sm:text-base font-black text-white truncate drop-shadow-xs">
                    {rewardToast.title}
                  </h4>
                </div>
                <p className="text-xs text-yellow-100 font-bold mt-0.5 leading-snug">
                  {rewardToast.message}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setRewardToast(null)}
                className="w-8 h-8 rounded-xl bg-black/20 hover:bg-black/30 flex items-center justify-center text-white/90 hover:text-white transition-colors shrink-0 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Top Header Banner for Speaking */}
        <div className="bg-gradient-to-r from-pink-500 via-rose-500 to-rose-600 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-pink-200/60 flex flex-col sm:flex-row items-center justify-between gap-6 border-2 border-pink-300">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="p-3.5 bg-white/20 backdrop-blur-md rounded-2xl shrink-0 border border-white/30 text-3xl">
              🎤
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-full text-xs font-extrabold text-amber-200 uppercase tracking-wide mb-1.5 border border-white/20">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ngân hàng câu luyện nói vô tận • AI phân tích tức thì</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white">🎤 Luyện Nói (Speaking & Shadowing)</h2>
              <p className="text-xs sm:text-sm text-pink-100 mt-1 max-w-lg font-bold leading-relaxed">
                Chọn 1 trong 19 chủ đề → Luyện nói câu tiếng Anh không giới hạn → AI chấm điểm chuẩn xác (≥ 70% tự động sang câu mới)!
              </p>
            </div>
          </div>

          <div className="shrink-0 flex flex-col items-center">
            <OctarMascot
              mood="happy"
              size="md"
              speechBubble="Chọn 1 chủ đề để luyện nói câu mới toanh nhé! 🎙️"
            />
          </div>
        </div>

        {/* Features & Reward Rules */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-white p-3.5 rounded-2xl border border-rose-200 shadow-xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center text-xl shrink-0">
              ♾️
            </div>
            <div>
              <h4 className="text-xs font-black text-slate-800">Câu hỏi không giới hạn</h4>
              <p className="text-[11px] text-slate-500 font-medium">AI tạo câu mới liên tục, không lặp lại</p>
            </div>
          </div>

          <div className="bg-white p-3.5 rounded-2xl border border-amber-200 shadow-xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center text-xl shrink-0">
              🪙
            </div>
            <div>
              <h4 className="text-xs font-black text-slate-800">+3 Xu mỗi câu đạt</h4>
              <p className="text-[11px] text-slate-500 font-medium">Đạt ≥ 70% nhận thưởng & sang câu mới</p>
            </div>
          </div>

          <div className="bg-white p-3.5 rounded-2xl border border-indigo-200 shadow-xs flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center text-xl shrink-0">
              📈
            </div>
            <div>
              <h4 className="text-xs font-black text-slate-800">Độ khó thích ứng</h4>
              <p className="text-[11px] text-slate-500 font-medium">Cơ bản ➔ Trung bình ➔ Nâng cao</p>
            </div>
          </div>
        </div>

        {/* 19 Topics Grid List */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2 text-slate-800 font-extrabold text-sm sm:text-base">
              <Compass className="w-5 h-5 text-rose-600" />
              <span>Danh sách 19 Chủ đề Luyện nói (Bấm chủ đề để vào học ngay)</span>
            </div>
            <span className="text-xs text-rose-600 font-extrabold bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">
              Đủ 19 Chủ đề chuẩn SGK
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {AI_TEACHER_CONVERSATION_TOPICS.map((topic, index) => {
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => handleSelectTopic(topic.id)}
                  className={`p-4 rounded-3xl text-left transition-all duration-200 relative group cursor-pointer border-2 bg-white hover:bg-rose-50/50 hover:border-rose-300 hover:shadow-lg active:scale-95 shadow-sm flex flex-col justify-between gap-3`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl p-2.5 bg-slate-50 rounded-2xl border border-slate-100 group-hover:scale-110 transition-transform">
                        {topic.emoji}
                      </div>
                      <div>
                        <div className="text-[10px] font-extrabold text-slate-500 uppercase tracking-wider">
                          Chủ đề #{index + 1}
                        </div>
                        <h4 className="text-sm sm:text-base font-black text-slate-900 group-hover:text-rose-600 transition-colors">
                          {topic.name}
                        </h4>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 font-medium line-clamp-2 leading-relaxed">
                    {topic.desc}
                  </p>

                  <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs">
                    <span className="font-bold text-slate-500 text-[11px] flex items-center gap-1">
                      <Flame className="w-3 h-3 text-amber-500" />
                      <span>Câu hỏi vô hạn</span>
                    </span>
                    <span className="inline-flex items-center gap-1 font-black text-rose-600 group-hover:translate-x-1 transition-transform text-xs">
                      <span>Vào luyện nói</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // VIEW 2: Topic Speaking Runner
  const difficultyBadge = (() => {
    const level = currentSentenceItem.level || getCurrentDifficultyLevel(currentSentenceIdx);
    if (level === 'basic') {
      return { label: '🟢 Cơ bản (5-8 từ)', bg: 'bg-emerald-100 text-emerald-800 border-emerald-300' };
    }
    if (level === 'intermediate') {
      return { label: '🟡 Trung bình (8-12 từ)', bg: 'bg-amber-100 text-amber-800 border-amber-300' };
    }
    return { label: '🔴 Nâng cao (12+ từ)', bg: 'bg-rose-100 text-rose-800 border-rose-300' };
  })();

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-16 animate-fade-in relative">
      {/* Floating Reward Toast Notification */}
      {rewardToast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-11/12 max-w-md animate-bounce-in shadow-2xl">
          <div className="bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 rounded-3xl p-4 text-white border-2 border-yellow-200 shadow-2xl flex items-center gap-3.5 backdrop-blur-md">
            <div className="w-12 h-12 rounded-2xl bg-white/25 flex items-center justify-center text-2xl shrink-0 border border-white/40 shadow-inner animate-pulse">
              🪙
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-200 shrink-0" />
                <h4 className="text-sm sm:text-base font-black text-white truncate drop-shadow-xs">
                  {rewardToast.title}
                </h4>
              </div>
              <p className="text-xs text-yellow-100 font-bold mt-0.5 leading-snug">
                {rewardToast.message}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setRewardToast(null)}
              className="w-8 h-8 rounded-xl bg-black/20 hover:bg-black/30 flex items-center justify-center text-white/90 hover:text-white transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Top Banner with Back Button */}
      <div className="bg-gradient-to-r from-pink-500 via-rose-500 to-rose-600 rounded-3xl p-5 sm:p-6 text-white shadow-xl shadow-pink-200/60 flex flex-col sm:flex-row items-center justify-between gap-4 border-2 border-pink-300">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <button
            type="button"
            onClick={() => {
              sounds.playClick();
              handleStopSpeaking();
              setSelectedTopicId(null);
            }}
            className="flex items-center gap-1.5 px-3.5 py-2.5 bg-white/20 hover:bg-white/30 text-white rounded-2xl text-xs font-black border border-white/30 transition-all active:scale-95 cursor-pointer shrink-0"
            title="Quay lại danh mục 19 chủ đề luyện nói"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>← Quay lại 19 chủ đề</span>
          </button>

          <div>
            <div className="inline-flex items-center gap-1 bg-white/20 px-2.5 py-0.5 rounded-full text-[11px] font-extrabold text-amber-200 uppercase">
              <span>🎤 Chủ đề đang luyện: {currentTopicMeta.name}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white flex items-center gap-2">
              <span>{currentTopicMeta.emoji} {currentTopicMeta.name}</span>
            </h2>
          </div>
        </div>

        <div className="shrink-0 flex items-center gap-3">
          <div className="bg-white/20 px-3 py-1.5 rounded-2xl border border-white/30 text-right">
            <div className="text-[10px] uppercase font-bold text-pink-100">Đã hoàn thành</div>
            <div className="text-sm font-black text-amber-300">✨ {completedSentencesCount} câu (+{completedSentencesCount * 3} Xu)</div>
          </div>
          <OctarMascot mood="happy" size="sm" speechBubble="Đọc to, chuẩn ngữ điệu nhé! 🎙️" />
        </div>
      </div>

      {/* Shadowing Runner Main Card */}
      <div className="bg-gradient-to-br from-amber-50 via-orange-50 to-amber-100 rounded-3xl p-5 sm:p-6 shadow-lg border-2 border-amber-200 space-y-4">
        {/* Header & Flow Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-amber-200/80 pb-3">
          <div className="flex items-center gap-2.5 text-amber-900">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-sm">
              <Headphones className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-lg text-amber-950">Luyện Phát Âm & Đọc Câu (Shadowing)</h3>
              <p className="text-xs text-amber-800 font-medium">
                Nghe giọng chuẩn → Đọc qua Mic → AI chấm điểm & nhận xét → Đạt ≥ 70% mở nút “➡️ CÂU TIẾP THEO”
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 self-start sm:self-auto">
            {shadowingStep === 'completed' ? (
              <button
                type="button"
                id="btn-next-sentence-top"
                onClick={handleGenerateOrNextSentence}
                disabled={isGeneratingSentence}
                className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black shadow-md border-b-2 border-emerald-800 transition-all active:scale-95 cursor-pointer animate-pulse"
                title="Bấm để chuyển sang câu luyện nói tiếp theo"
              >
                {isGeneratingSentence ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>AI đang tạo câu...</span>
                  </>
                ) : (
                  <>
                    <span>➡️ CÂU TIẾP THEO</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            ) : (
              <div
                className="flex items-center gap-1.5 px-3 py-2 bg-amber-100/90 text-amber-900 rounded-xl text-xs font-bold border border-amber-300 select-none shadow-xs"
                title="Học sinh cần phát âm đạt từ 70% trở lên để mở nút CÂU TIẾP THEO"
              >
                <Lock className="w-3.5 h-3.5 text-amber-700" />
                <span>Cần ≥ 70% để mở “CÂU TIẾP THEO”</span>
              </div>
            )}
          </div>
        </div>

        {/* Step Flow Tracker */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-white/90 p-2.5 rounded-2xl border border-amber-200 shadow-xs">
          <div className={`flex items-center gap-2 p-2 rounded-xl text-xs font-black transition-all ${
            shadowingStep === 'listen'
              ? 'bg-indigo-100 text-indigo-900 border border-indigo-300 ring-2 ring-indigo-400 shadow-xs'
              : 'text-slate-600 bg-slate-50'
          }`}>
            <span className="text-base">🎧</span>
            <div className="leading-tight">
              <div>1. Nghe mẫu</div>
              <div className="text-[10px] font-normal text-slate-500">Chậm & chuẩn</div>
            </div>
          </div>

          <div className={`flex items-center gap-2 p-2 rounded-xl text-xs font-black transition-all ${
            shadowingStep === 'record' || isListening
              ? 'bg-rose-100 text-rose-900 border border-rose-300 ring-2 ring-rose-400 shadow-xs animate-pulse'
              : 'text-slate-600 bg-slate-50'
          }`}>
            <span className="text-base">🎙️</span>
            <div className="leading-tight">
              <div>2. Bạn đọc</div>
              <div className="text-[10px] font-normal text-slate-500">Thu âm qua mic</div>
            </div>
          </div>

          <div className={`flex items-center gap-2 p-2 rounded-xl text-xs font-black transition-all ${
            shadowingStep === 'retry'
              ? 'bg-amber-100 text-amber-950 border border-amber-400 ring-2 ring-amber-400 shadow-xs'
              : 'text-slate-600 bg-slate-50'
          }`}>
            <span className="text-base">🔄</span>
            <div className="leading-tight">
              <div>3. Đọc lại</div>
              <div className="text-[10px] font-normal text-slate-500">Khi chưa đạt 70%</div>
            </div>
          </div>

          <div className={`flex items-center gap-2 p-2 rounded-xl text-xs font-black transition-all ${
            shadowingStep === 'completed'
              ? 'bg-emerald-100 text-emerald-950 border border-emerald-400 ring-2 ring-emerald-400 shadow-xs'
              : 'text-slate-600 bg-slate-50'
          }`}>
            <span className="text-base">✅</span>
            <div className="leading-tight">
              <div>4. Mở chuyển câu</div>
              <div className="text-[10px] font-normal text-slate-500">Đạt ≥ 70% (+3 Xu)</div>
            </div>
          </div>
        </div>

        {/* Sentence Counter & Difficulty Tracker */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 bg-gradient-to-r from-amber-100 via-yellow-100 to-amber-100 p-3 rounded-2xl border border-amber-300 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-black text-amber-950">
            <span className="text-base">📍</span>
            <span>Đang luyện: <strong className="text-rose-700 font-black">Câu số {currentSentenceIdx + 1}</strong> (Ngân hàng câu hỏi vô tận)</span>
          </div>

          <div className="flex items-center gap-2">
            <span className={`text-xs font-black px-2.5 py-1 rounded-xl border ${difficultyBadge.bg}`}>
              {difficultyBadge.label}
            </span>
            <span className="text-xs font-black text-amber-900 bg-white/95 px-3 py-1 rounded-xl border border-amber-300 shadow-xs">
              Thưởng: <strong className="text-amber-700">+3 Xu/câu</strong>
            </span>
          </div>
        </div>

        {/* Main Sentence Display & Action Controls */}
        <div className="bg-white rounded-3xl p-5 border-2 border-amber-200 shadow-md flex flex-col gap-4">
          <div className="space-y-2 text-center sm:text-left">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-amber-100 pb-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-black text-amber-800 bg-amber-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  {currentTopicMeta.name} • Câu #{currentSentenceIdx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => setShowTranslation(!showTranslation)}
                  className="text-[11px] font-bold text-indigo-700 hover:text-indigo-900 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-0.5 rounded-full border border-indigo-200 transition-colors cursor-pointer"
                >
                  {showTranslation ? 'Ẩn nghĩa tiếng Việt' : 'Hiện nghĩa tiếng Việt'}
                </button>
              </div>

              {/* Speech Speed Selectors */}
              <div className="flex items-center gap-1 bg-amber-50 p-1 rounded-xl border border-amber-200">
                <span className="text-[10px] font-bold text-amber-800 px-1">Tốc độ nghe:</span>
                {[
                  { label: '0.75x (Chậm, rõ)', val: 0.75 },
                  { label: '0.85x (Chuẩn Lớp 8)', val: 0.85 },
                  { label: '1.0x (Tự nhiên)', val: 1.0 }
                ].map((s) => (
                  <button
                    key={s.val}
                    type="button"
                    onClick={() => { sounds.playClick(); setShadowingSpeed(s.val); }}
                    className={`px-2 py-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                      shadowingSpeed === s.val
                        ? 'bg-amber-500 text-white font-black shadow-xs'
                        : 'text-amber-900 hover:bg-amber-100'
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Big Sentence Text */}
            <p className="text-base sm:text-2xl font-black text-slate-800 leading-relaxed py-2">
              "{currentSentenceItem.en}"
            </p>

            {/* Vietnamese Translation */}
            {showTranslation && currentSentenceItem.vi && (
              <p className="text-xs sm:text-sm font-medium text-slate-500 italic pb-1">
                👉 Dịch nghĩa: {currentSentenceItem.vi}
              </p>
            )}
          </div>

          {/* Interactive Buttons */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-1">
            {/* Step 1: Listen button */}
            <button
              type="button"
              onClick={() => handleSpeakSentence(currentSentenceItem.en)}
              className="flex items-center gap-2 px-5 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl text-xs sm:text-sm font-extrabold shadow-md border-b-4 border-indigo-800 active:translate-y-0.5 transition-all cursor-pointer"
            >
              <Volume2 className="w-4 h-4" />
              <span>🔊 1. Nghe mẫu ({shadowingSpeed}x)</span>
            </button>

            {/* Step 2 & 3: Record / Retry Button */}
            <button
              type="button"
              onClick={handleStartRecording}
              disabled={isListening}
              className={`flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-extrabold shadow-md border-b-4 transition-all active:translate-y-0.5 cursor-pointer ${
                isListening
                  ? 'bg-rose-500 text-white border-rose-700 animate-pulse'
                  : shadowingStep === 'retry'
                  ? 'bg-amber-600 hover:bg-amber-700 text-white border-amber-800 animate-bounce'
                  : shadowingStep === 'completed'
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-800'
                  : 'bg-emerald-600 hover:bg-emerald-700 text-white border-emerald-800'
              }`}
            >
              {isListening ? (
                <>
                  <Mic className="w-4 h-4 animate-spin" />
                  <span>🔴 Đang lắng nghe bạn đọc...</span>
                </>
              ) : shadowingStep === 'retry' ? (
                <>
                  <RefreshCw className="w-4 h-4" />
                  <span>🔄 3. Bấm để Đọc lại câu này</span>
                </>
              ) : shadowingStep === 'completed' ? (
                <>
                  <CheckCircle2 className="w-4 h-4" />
                  <span>✅ Đạt chuẩn • Đọc lại câu này</span>
                </>
              ) : (
                <>
                  <Mic className="w-4 h-4" />
                  <span>🎙️ 2. Bấm Microphone để Đọc</span>
                </>
              )}
            </button>

            {/* When >= 70%: open the Next Question button right in the action controls */}
            {shadowingStep === 'completed' && (
              <button
                type="button"
                id="btn-next-sentence-inline"
                onClick={handleGenerateOrNextSentence}
                disabled={isGeneratingSentence}
                className="flex items-center gap-2 px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl text-xs sm:text-sm font-black shadow-md border-b-4 border-emerald-800 active:translate-y-0.5 transition-all cursor-pointer animate-pulse"
                title="Bấm để chuyển sang câu luyện nói tiếp theo"
              >
                {isGeneratingSentence ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-white" />
                    <span>AI đang tạo câu...</span>
                  </>
                ) : (
                  <>
                    <span>➡️ CÂU TIẾP THEO</span>
                    <ArrowRight className="w-4 h-4 text-white" />
                  </>
                )}
              </button>
            )}

            {/* Stop Voice button if audio is playing */}
            <button
              type="button"
              onClick={handleStopSpeaking}
              className="flex items-center gap-1.5 px-3.5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl text-xs font-bold transition-all border border-slate-300 cursor-pointer"
            >
              <Square className="w-3.5 h-3.5" />
              <span>Dừng âm</span>
            </button>
          </div>
        </div>

        {/* Completion Success Banner with Manual Next Button (>= 70%) */}
        {shadowingStep === 'completed' && (
          <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-white p-4 sm:p-5 rounded-3xl shadow-lg border-2 border-emerald-300 flex flex-col sm:flex-row items-center justify-between gap-4 animate-fade-in">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <div className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center text-2xl shrink-0 border border-white/30 shadow-inner">
                🎉
              </div>
              <div>
                <h4 className="font-black text-sm sm:text-base">
                  Xuất sắc! Em đã phát âm đạt yêu cầu câu này (≥ 70%)! (+3 Xu)
                </h4>
                <p className="text-xs text-emerald-100 font-medium mt-0.5">
                  Nút <strong>“➡️ CÂU TIẾP THEO”</strong> đã mở. Em hãy tự bấm nút khi sẵn sàng chuyển sang câu mới!
                </p>
              </div>
            </div>

            <button
              type="button"
              id="btn-next-sentence-banner"
              onClick={handleGenerateOrNextSentence}
              disabled={isGeneratingSentence}
              className="flex items-center gap-2 px-6 py-3 bg-white hover:bg-emerald-50 text-emerald-800 rounded-2xl text-xs sm:text-sm font-black shadow-md border-b-4 border-emerald-200 active:translate-y-0.5 transition-all shrink-0 cursor-pointer"
            >
              {isGeneratingSentence ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-emerald-700" />
                  <span>AI đang tạo câu...</span>
                </>
              ) : (
                <>
                  <span>➡️ CÂU TIẾP THEO</span>
                  <ArrowRight className="w-4 h-4 text-emerald-700" />
                </>
              )}
            </button>
          </div>
        )}

        {/* Retry Warning Banner (< 70%): Next button is NOT opened, student must retry the same question */}
        {shadowingStep === 'retry' && (
          <div className="bg-amber-100 text-amber-950 p-4 sm:p-5 rounded-3xl border-2 border-amber-300 shadow-sm flex items-start gap-3.5 animate-fade-in">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs text-xl">
              ⚠️
            </div>
            <div className="space-y-1.5 text-xs sm:text-sm flex-1">
              <h4 className="font-extrabold text-amber-950 text-sm sm:text-base">
                Phát âm chưa đạt 70% — Nút “CÂU TIẾP THEO” chưa mở!
              </h4>
              <p className="text-amber-900 font-medium leading-relaxed">
                Hệ thống không tự động chuyển câu để em tập trung sửa phát âm. Hãy xem chi tiết các từ/âm phát âm chưa đúng và hướng dẫn phiên âm ở phần nhận xét bên dưới. Em có thể bấm nghe phát âm mẫu chậm từng từ và bấm "🔄 3. Bấm để Đọc lại câu này" để nói lại chính câu này nhé!
              </p>
            </div>
          </div>
        )}

        {/* Phonetic & Articulation Guidance for Mispronounced Phrases/Words (< 70%) */}
        {shadowingStep === 'retry' && (shadowingProblemPhrases.length > 0 || shadowingProblemWords.length > 0) && (
          <div className="bg-gradient-to-br from-rose-50 via-amber-50 to-orange-50 rounded-3xl p-5 border-2 border-rose-300 shadow-md space-y-4 animate-fade-in">
            <div className="flex items-center justify-between gap-2 border-b border-rose-200 pb-2.5">
              <div className="flex items-center gap-2 text-rose-950 font-black text-sm sm:text-base">
                <span>🎯 Cụm từ/Từ cần cải thiện & hướng dẫn phát âm từng bước:</span>
              </div>
              <span className="text-[11px] font-extrabold text-rose-700 bg-rose-100 px-3 py-1 rounded-full border border-rose-200">
                {shadowingProblemPhrases.length > 0
                  ? `${shadowingProblemPhrases.length} cụm/từ cần chỉnh`
                  : `${shadowingProblemWords.length} từ cần chỉnh`}
              </span>
            </div>

            {/* If problem phrases are detected */}
            {shadowingProblemPhrases.length > 0 ? (
              <div className="space-y-3.5">
                {shadowingProblemPhrases.map((phraseItem, pIdx) => (
                  <div
                    key={`phrase_${pIdx}_${phraseItem.phrase}`}
                    className="bg-white/95 rounded-2xl p-4 border-2 border-rose-200 shadow-xs space-y-3"
                  >
                    {/* Header with Phrase & IPA */}
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rose-100 pb-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-lg text-xs font-black bg-rose-600 text-white">
                          {phraseItem.isPhrase ? 'CỤM TỪ' : 'TỪ'}
                        </span>
                        <h4 className="text-lg font-black text-rose-700">"{phraseItem.phrase}"</h4>
                      </div>
                      {phraseItem.ipa && (
                        <span className="text-xs font-mono font-bold text-purple-800 bg-purple-100 px-2.5 py-1 rounded-lg border border-purple-200">
                          {phraseItem.ipa}
                        </span>
                      )}
                    </div>

                    {/* Explanation */}
                    {phraseItem.explanation && (
                      <div className="text-xs font-bold text-amber-950 bg-amber-50 p-2.5 rounded-xl border border-amber-200 flex items-start gap-2">
                        <span className="text-base">💡</span>
                        <span className="leading-relaxed">{phraseItem.explanation}</span>
                      </div>
                    )}

                    {/* Step-by-Step Breakdown for Grade 8 Students */}
                    {phraseItem.words && phraseItem.words.length > 0 && (
                      <div className="space-y-2">
                        <div className="text-xs font-extrabold text-slate-700">
                          👉 {phraseItem.isPhrase ? 'Bước 1: Luyện đọc chậm từng từ trong cụm:' : 'Hướng dẫn phát âm chi tiết:'}
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {phraseItem.words.map((w, wIdx) => (
                            <div
                              key={`w_${wIdx}_${w.word}`}
                              className="bg-slate-50 p-2.5 rounded-xl border border-slate-200 flex flex-col justify-between gap-2"
                            >
                              <div>
                                <div className="flex items-center justify-between gap-1.5">
                                  <strong className="text-sm font-black text-slate-800">{w.word}</strong>
                                  <span className="text-[11px] font-mono text-purple-700 font-bold bg-purple-50 px-1.5 py-0.5 rounded border border-purple-100">
                                    {w.ipa}
                                  </span>
                                </div>
                                {(w.viPhonetic || w.viGuide) && (
                                  <div className="text-[11px] text-slate-600 mt-1 font-semibold">
                                    Đọc: <strong className="text-rose-700 bg-amber-100 px-1 rounded">{w.viPhonetic || w.viGuide}</strong>
                                  </div>
                                )}
                                {(w.tip || w.note) && (
                                  <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                                    {w.tip || w.note}
                                  </div>
                                )}
                              </div>

                              <button
                                type="button"
                                onClick={() => handleSpeakSentence(w.word, 0.65)}
                                className="flex items-center justify-center gap-1 py-1 px-2 bg-white hover:bg-rose-50 text-rose-700 rounded-lg text-[11px] font-bold border border-rose-200 transition-colors active:scale-95 cursor-pointer"
                              >
                                <Volume2 className="w-3 h-3 text-rose-600" />
                                <span>Nghe từ "{w.word}" (0.65x)</span>
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Step 2: Speak whole phrase */}
                    {phraseItem.isPhrase && (
                      <div className="bg-rose-50/70 p-2.5 rounded-xl border border-rose-200 flex flex-col sm:flex-row items-center justify-between gap-2">
                        <div className="text-xs text-rose-900 font-bold">
                          👉 <strong>Bước 2:</strong> Ghép lại và đọc cả cụm <strong className="text-rose-700 font-black">"{phraseItem.phrase}"</strong>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleSpeakSentence(phraseItem.phrase, 0.70)}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-black shadow-xs border-b-2 border-rose-800 active:scale-95 transition-all cursor-pointer shrink-0"
                        >
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>🔊 Nghe mẫu cả cụm "{phraseItem.phrase}"</span>
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              /* Fallback flat word cards */
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {shadowingProblemWords.map((item, idx) => (
                  <div
                    key={`${item.word}_${idx}`}
                    className="bg-white/95 rounded-2xl p-3.5 border border-rose-200 shadow-xs flex flex-col justify-between gap-2"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-base font-black text-rose-700">{item.word}</span>
                        <span className="text-xs font-mono font-bold text-purple-700 bg-purple-100 px-2 py-0.5 rounded-md border border-purple-200">
                          {item.ipa}
                        </span>
                      </div>

                      {(item.viPhonetic || item.viGuide) && (
                        <div className="text-xs text-slate-700 font-semibold">
                          <span className="text-slate-500">Đọc tiếng Việt:</span>{' '}
                          <strong className="text-rose-950 bg-amber-100 px-1.5 py-0.5 rounded text-[11px]">
                            {item.viPhonetic || item.viGuide}
                          </strong>
                        </div>
                      )}

                      {(item.note || item.tip) && (
                        <div className="text-[11px] text-slate-600 font-medium leading-snug">
                          💡 {item.note || item.tip}
                        </div>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleSpeakSentence(item.word, 0.65)}
                      className="flex items-center justify-center gap-1.5 w-full py-1.5 bg-rose-50 hover:bg-rose-100 text-rose-800 rounded-xl text-xs font-black border border-rose-300 transition-all cursor-pointer active:scale-95"
                      title={`Nghe phát âm mẫu chậm từ "${item.word}"`}
                    >
                      <Volume2 className="w-3.5 h-3.5 text-rose-600" />
                      <span>🔊 Nghe mẫu chậm (0.65x)</span>
                    </button>
                  </div>
                ))}
              </div>
            )}

            <p className="text-[11px] text-slate-600 font-medium text-center pt-1">
              👉 Em hãy bấm nghe mẫu chậm ở trên, sau đó bấm <strong>"🔄 3. Bấm để Đọc lại câu này"</strong> để nói lại chính câu này nhé!
            </p>
          </div>
        )}

        {/* Recording Status & Transcript Box */}
        {shadowingStatus && (
          <div className="text-xs font-bold text-amber-900 bg-amber-200/70 p-3 rounded-2xl border border-amber-300 flex items-center gap-2">
            <span>{shadowingStatus}</span>
          </div>
        )}

        {recordedText && (
          <div className="bg-white/90 backdrop-blur-xs rounded-2xl p-4 border-2 border-emerald-300 shadow-xs space-y-1 animate-fade-in">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 text-xs font-extrabold text-emerald-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Giọng đọc của bạn ghi nhận được qua Microphone:</span>
              </div>
              {shadowingScore !== null && (
                <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-black ${
                  shadowingScore >= 70
                    ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                    : 'bg-rose-100 text-rose-900 border border-rose-300'
                }`}>
                  Độ chính xác: {shadowingScore}% {shadowingScore >= 70 ? '• ĐẠT YÊU CẦU (≥ 70%)' : '• DƯỚI 70%'}
                </span>
              )}
            </div>
            <p className="text-sm font-bold text-slate-800 italic pl-5">
              "{recordedText}"
            </p>
          </div>
        )}

        {isEvaluating && (
          <div className="bg-white/95 rounded-2xl p-5 border-2 border-indigo-400 flex items-center gap-3.5 text-xs sm:text-sm font-bold text-indigo-900 animate-pulse shadow-md">
            <Loader2 className="w-6 h-6 animate-spin text-indigo-600 shrink-0" />
            <div>
              <div className="font-black text-indigo-950 text-sm">🤖 AI đang nghe và phân tích câu vừa nói...</div>
              <div className="text-[11px] font-medium text-indigo-700 mt-0.5">Hệ thống đang đối chiếu âm vị giọng đọc thực tế với câu mẫu để nhận xét chi tiết.</div>
            </div>
          </div>
        )}

        {shadowingFeedback && (
          <div className="bg-white rounded-3xl p-5 border-2 border-indigo-200 shadow-md space-y-3 animate-fade-in">
            <div className="flex items-center justify-between gap-2 border-b border-indigo-100 pb-2.5">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-black text-indigo-900">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span>Nhận xét chi tiết từ AI Teacher:</span>
              </div>
              <span className={`text-[10px] px-2.5 py-0.5 rounded-full font-black ${
                shadowingStep === 'completed' || (shadowingScore !== null && shadowingScore >= 70)
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  : 'bg-amber-100 text-amber-900 border border-amber-300'
              }`}>
                {shadowingStep === 'completed' || (shadowingScore !== null && shadowingScore >= 70) ? '🎉 ĐẠT CHUẨN (≥ 70%)' : '⚠️ CẦN LUYỆN LẠI (< 70%)'}
              </span>
            </div>
            <div className="text-xs sm:text-sm text-slate-800 whitespace-pre-line leading-relaxed font-medium bg-indigo-50/50 p-4 rounded-2xl border border-indigo-100">
              {shadowingFeedback}
            </div>
          </div>
        )}

        {/* Quick Topic Switcher Bar */}
        <div className="bg-white/90 backdrop-blur-xs p-3 rounded-2xl border border-amber-200 shadow-xs space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-extrabold text-amber-900">
              📌 Chuyển nhanh sang chủ đề khác (Đủ 19 chủ đề):
            </span>
            <button
              type="button"
              onClick={() => setSelectedTopicId(null)}
              className="text-[11px] text-rose-600 hover:text-rose-800 font-bold underline cursor-pointer"
            >
              Xem tất cả 19 chủ đề →
            </button>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-1.5">
            {AI_TEACHER_CONVERSATION_TOPICS.map((topic) => {
              const isActive = topic.id === selectedTopicId;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => handleSelectTopic(topic.id)}
                  className={`px-2 py-1.5 rounded-xl text-xs font-bold transition-all text-left truncate active:scale-95 cursor-pointer ${
                    isActive
                      ? 'bg-amber-500 text-white shadow-sm ring-2 ring-amber-400 font-extrabold'
                      : 'bg-amber-50/80 hover:bg-amber-100 text-amber-950 border border-amber-200/80'
                  }`}
                  title={topic.name}
                >
                  {topic.emoji} {topic.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
