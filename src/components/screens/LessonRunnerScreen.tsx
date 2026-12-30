import React, { useState, useEffect, useRef } from 'react';
import { Lesson, Unit, Question, UserProfile } from '../../types';
import { UserService } from '../../services/UserService';
import { answerEvidence, elapsedSeconds, type AnswerEvidence } from '../../services/LearningAttempt';
import { analyzeSpeechDiff } from '../../utils/phoneticGuide';
import { sounds } from '../../utils/soundEffects';
import { triggerConfetti } from '../../utils/confetti';
import { OctarMascot } from '../common/OctarMascot';
import { X, Heart, Volume2, Mic, MicOff, CheckCircle2, AlertCircle, Sparkles, ArrowRight, RotateCcw, ShieldAlert, Award } from 'lucide-react';

interface LessonRunnerScreenProps {
  lesson: Lesson;
  unit: Unit;
  user: UserProfile;
  onClose: () => void;
  onComplete: (updatedUser: UserProfile) => void;
  onOpenHeartModal: () => void;
}

export const LessonRunnerScreen: React.FC<LessonRunnerScreenProps> = ({
  lesson,
  unit,
  user,
  onClose,
  onComplete,
  onOpenHeartModal
}) => {
  const [currentStep, setCurrentStep] = useState<'INTRO' | 'PRACTICE' | 'RESULT'>('INTRO');
  const [questionIdx, setQuestionIdx] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<any>(null);
  const [userOrderedWords, setUserOrderedWords] = useState<string[]>([]);
  const [availableWords, setAvailableWords] = useState<string[]>([]);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const startedAt = useRef(Date.now());
  const evidence = useRef<AnswerEvidence[]>([]);
  const submitted = useRef(false);
  const [bossHp, setBossHp] = useState(lesson.bossHp || 100);

  // Speech Recognition state
  const [isListening, setIsListening] = useState(false);
  const [spokenText, setSpokenText] = useState('');
  const [speechEvaluation, setSpeechEvaluation] = useState<any>(null);

  const questions = lesson.questions || [];
  const currentQuestion: Question | undefined = questions[questionIdx];

  useEffect(() => {
    if (currentQuestion && currentQuestion.type === 'SENTENCE_BUILDING' && currentQuestion.wordsToOrder) {
      setAvailableWords([...currentQuestion.wordsToOrder].sort(() => Math.random() - 0.5));
      setUserOrderedWords([]);
    }
  }, [questionIdx, currentQuestion]);

  // Text-to-speech for pronunciation
  const playTts = (text: string) => {
    sounds.playClick();
    const cleanText = text.replace(/[*#_~]/g, '').replace(/[\u{1F300}-\u{1F9FF}]/gu, '').trim();
    if (!cleanText) return;

    const playFallback = () => {
      try {
        const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=en&client=tw-ob&q=${encodeURIComponent(cleanText.slice(0, 200))}`;
        const audio = new Audio(url);
        audio.play().catch(() => {});
      } catch (e) {}
    };

    if ('speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined') {
      try {
        const synth = window.speechSynthesis;
        if (synth.speaking || synth.pending) {
          synth.cancel();
        }
        const utterance = new SpeechSynthesisUtterance(cleanText);
        utterance.lang = 'en-US';
        utterance.rate = 0.9;

        let started = false;
        utterance.onstart = () => { started = true; };
        utterance.onerror = () => playFallback();

        if (synth.paused) {
          synth.resume();
        }

        synth.speak(utterance);

        if (synth.paused) {
          synth.resume();
        }

        setTimeout(() => {
          if (synth.paused) {
            synth.resume();
          }
          if (!started && !synth.speaking) {
            playFallback();
          }
        }, 300);
      } catch (e) {
        playFallback();
      }
    } else {
      playFallback();
    }
  };

  // Check Multiple Choice / Sentence Order answer
  const handleCheckAnswer = async () => {
    if (!currentQuestion || isAnswered || evidence.current[questionIdx]) return;
    if (currentQuestion.type === 'SPEAKING' && !speechEvaluation) return;

    if (user.hearts <= 0) {
      onOpenHeartModal();
      return;
    }

    let correct = false;

    if (currentQuestion.type === 'MULTIPLE_CHOICE' || currentQuestion.type === 'TRUE_FALSE') {
      correct = selectedAnswer === currentQuestion.correctAnswer;
    } else if (currentQuestion.type === 'SENTENCE_BUILDING') {
      const builtSentence = userOrderedWords.join(' ').trim().toLowerCase();
      const targetSentence = (currentQuestion.correctAnswer as string).trim().toLowerCase();
      correct = builtSentence === targetSentence;
    } else if (currentQuestion.type === 'SPEAKING') {
      correct = (speechEvaluation?.score || 0) >= 70;
    }

    const actualAnswer = currentQuestion.type === 'SENTENCE_BUILDING' ? userOrderedWords.join(' ').trim()
      : currentQuestion.type === 'SPEAKING' ? spokenText : selectedAnswer;
    evidence.current[questionIdx] = answerEvidence(currentQuestion, actualAnswer, correct,
      currentQuestion.type === 'SPEAKING' ? speechEvaluation?.feedback : undefined);
    setIsAnswered(true);
    setIsCorrect(correct);

    if (correct) {
      sounds.playCorrect();
      setScore(prev => prev + Math.round(100 / Math.max(1, questions.length)));
      if (lesson.isBossLesson) {
        setBossHp(prev => Math.max(0, prev - Math.round(100 / Math.max(1, questions.length))));
      }
    } else {
      sounds.playWrong();
      UserService.deductHeart();
    }
  };

  const handleNextQuestion = () => {
    if (!evidence.current[questionIdx] || submitted.current) return;
    sounds.playClick();
    setSelectedAnswer(null);
    setUserOrderedWords([]);
    setIsAnswered(false);
    setIsCorrect(false);
    setSpokenText('');
    setSpeechEvaluation(null);

    if (questionIdx + 1 < questions.length) {
      setQuestionIdx(prev => prev + 1);
    } else {
      // Lesson Complete
      submitted.current = true;
      setCurrentStep('RESULT');
      sounds.playLevelUp();
      triggerConfetti();

      const finalScore = Math.round(evidence.current.filter(item => item.correct).length / Math.max(1, questions.length) * 100);
      setScore(finalScore);
      const { user: updatedUser } = UserService.recordLessonCompletion(
        lesson.id,
        lesson.titleVi,
        unit.titleVi,
        unit.id,
        finalScore,
        lesson.xpReward,
        lesson.coinReward,
        lesson.type,
        { durationSeconds: elapsedSeconds(startedAt.current), answers: evidence.current }
      );
      onComplete(updatedUser);
    }
  };

  // Speech Recognition Handler
  const toggleListening = () => {
    sounds.playClick();
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Trình duyệt chưa hỗ trợ nhận diện giọng nói. Hãy thử Chrome để nộp bài nói thực tế.');
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-US';
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setSpokenText(transcript);
      setIsListening(false);
      evaluateSpeech(transcript);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);

    recognition.start();
  };

  const evaluateSpeech = async (transcript: string) => {
    try {
      const response = await fetch('/api/ai/evaluate-speech', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          targetSentence: currentQuestion?.content || '',
          userSpokenText: transcript
        })
      });
      if (!response.ok) throw new Error('Speech evaluation failed');
      const data = await response.json();
      setSpeechEvaluation(data);
    } catch (e) {
      const diff = analyzeSpeechDiff(currentQuestion?.content || '', transcript);
      setSpeechEvaluation({ ...diff, feedback: '[Đánh giá dự phòng] ' + diff.feedback });
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-50 flex flex-col justify-between overflow-y-auto">
      
      {/* Top Bar */}
      <div className="bg-white border-b-2 border-slate-200 px-4 py-3 flex items-center justify-between max-w-4xl w-full mx-auto">
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-slate-600 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Progress Bar with percentage */}
        <div className="flex-1 mx-4 max-w-md flex items-center gap-2">
          <div className="flex-1 bg-slate-200 h-3.5 rounded-full overflow-hidden p-0.5">
            <div
              className="bg-emerald-500 h-full rounded-full transition-all duration-500"
              style={{
                width: `${currentStep === 'INTRO' ? 0 : currentStep === 'RESULT' ? 100 : Math.round(((questionIdx) / Math.max(1, questions.length)) * 100)}%`
              }}
            />
          </div>
          <span className="font-extrabold text-xs text-emerald-700 font-mono w-10 text-right">
            {currentStep === 'INTRO' ? '0%' : currentStep === 'RESULT' ? '100%' : `${Math.round(((questionIdx) / Math.max(1, questions.length)) * 100)}%`}
          </span>
        </div>

        {/* Hearts indicator */}
        <button
          onClick={onOpenHeartModal}
          className="flex items-center gap-1 font-extrabold text-sm text-rose-600 bg-rose-50 px-3 py-1.5 rounded-xl border border-rose-200"
        >
          <Heart className="w-5 h-5 fill-rose-500 text-rose-500" />
          <span>{user.hearts}</span>
        </button>
      </div>

      {/* Main Body */}
      <div className="flex-1 max-w-2xl w-full mx-auto p-4 flex flex-col justify-center my-auto">
        
        {/* Step 1: INTRO (Flashcards & Grammar Overview) */}
        {currentStep === 'INTRO' && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-slate-200 space-y-6 text-center animate-fade-in">
            <OctarMascot mood="happy" size="lg" className="mx-auto" speechBubble="Hãy cùng ôn từ vựng & lý thuyết nhé!" />

            <div className="space-y-2">
              <span className="text-xs font-extrabold uppercase tracking-wide text-indigo-600">Unit {unit.number}</span>
              <h2 className="text-2xl font-extrabold text-slate-900">{lesson.titleVi}</h2>
              <p className="text-xs text-slate-500">{lesson.description}</p>
            </div>

            {/* Vocabularies Flashcards */}
            {lesson.vocabularies && lesson.vocabularies.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
                {lesson.vocabularies.map((vocab) => (
                  <div key={vocab.id} className="bg-indigo-50/60 p-3.5 rounded-2xl border border-indigo-100 flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-indigo-950 text-sm">{vocab.word}</span>
                        <span className="text-[10px] text-indigo-600 font-mono">{vocab.phonetic}</span>
                      </div>
                      <p className="text-xs font-bold text-slate-700 mt-0.5">{vocab.meaning}</p>
                      <p className="text-[11px] text-slate-500 italic mt-1">"{vocab.exampleEn}"</p>
                    </div>
                    <button
                      onClick={() => playTts(vocab.word)}
                      className="p-2 bg-white rounded-xl shadow-xs text-indigo-600 hover:bg-indigo-100"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {/* Grammar Rules */}
            {lesson.grammarRules && lesson.grammarRules.length > 0 && (
              <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 text-left space-y-2">
                <h4 className="font-extrabold text-amber-950 text-xs uppercase tracking-wide">Quy tắc ngữ pháp trọng tâm</h4>
                {lesson.grammarRules.map((rule) => (
                  <div key={rule.id} className="space-y-1">
                    <p className="font-bold text-slate-900 text-sm">{rule.title}</p>
                    <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-line">{rule.explanation}</p>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={() => { sounds.playClick(); startedAt.current = Date.now(); setCurrentStep('PRACTICE'); }}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-base py-3.5 px-6 rounded-2xl shadow-lg border-b-4 border-indigo-800 active:translate-y-1 transition-all flex items-center justify-center gap-2"
            >
              <span>Bắt đầu Luyện Tập</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Step 2: PRACTICE (Questions) */}
        {currentStep === 'PRACTICE' && currentQuestion && (
          <div className="space-y-6 animate-fade-in">
            
            {/* Boss Hp Bar if Boss Lesson */}
            {lesson.isBossLesson && (
              <div className="bg-rose-900 text-white p-3 rounded-2xl border-2 border-rose-700 shadow-md flex items-center justify-between gap-3">
                <span className="font-extrabold text-xs text-rose-200">{lesson.bossName || 'Boss'}</span>
                <div className="flex-1 bg-slate-950 h-3 rounded-full overflow-hidden p-0.5">
                  <div className="bg-rose-500 h-full rounded-full transition-all" style={{ width: `${bossHp}%` }} />
                </div>
                <span className="font-mono text-xs font-bold text-yellow-300">{bossHp} HP</span>
              </div>
            )}

            {/* Question Prompt */}
            <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-slate-200 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-indigo-600 uppercase tracking-wide">
                  Câu hỏi {questionIdx + 1} / {questions.length}
                </span>
                {currentQuestion.content && (
                  <button
                    onClick={() => playTts(currentQuestion.content!)}
                    className="flex items-center gap-1 text-xs font-bold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-xl"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Nghe</span>
                  </button>
                )}
              </div>

              <h3 className="text-lg font-extrabold text-slate-900">{currentQuestion.prompt}</h3>
              {currentQuestion.content && (
                <p className="text-base font-semibold text-slate-800 bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                  {currentQuestion.content}
                </p>
              )}

              {/* Multiple Choice Options */}
              {currentQuestion.type === 'MULTIPLE_CHOICE' && currentQuestion.options && (
                <div className="grid grid-cols-1 gap-3 pt-2">
                  {currentQuestion.options.map((opt, idx) => {
                    const isSelected = selectedAnswer === opt;
                    return (
                      <button
                        key={idx}
                        disabled={isAnswered}
                        onClick={() => { sounds.playClick(); setSelectedAnswer(opt); }}
                        className={`w-full text-left px-4 py-3.5 rounded-2xl font-bold text-sm border-2 transition-all flex items-center justify-between ${
                          isSelected
                            ? 'bg-indigo-50 border-indigo-600 text-indigo-950 shadow-md'
                            : 'bg-white border-slate-200 hover:border-slate-300 text-slate-700'
                        }`}
                      >
                        <span>{opt}</span>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${isSelected ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-slate-300'}`}>
                          {isSelected && <div className="w-2 h-2 bg-white rounded-full" />}
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Sentence Building Word Tiles */}
              {currentQuestion.type === 'SENTENCE_BUILDING' && (
                <div className="space-y-4 pt-2">
                  {/* User Selected Tiles Box */}
                  <div className="min-h-[56px] p-3 bg-slate-100 rounded-2xl border-2 border-dashed border-slate-300 flex flex-wrap gap-2 items-center">
                    {userOrderedWords.map((word, idx) => (
                      <button
                        key={idx}
                        disabled={isAnswered}
                        onClick={() => {
                          sounds.playClick();
                          setUserOrderedWords(prev => prev.filter((_, i) => i !== idx));
                          setAvailableWords(prev => [...prev, word]);
                        }}
                        className="bg-indigo-600 text-white font-extrabold text-xs px-3 py-2 rounded-xl shadow-md active:scale-95"
                      >
                        {word}
                      </button>
                    ))}
                  </div>

                  {/* Available Words Pool */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {availableWords.map((word, idx) => (
                      <button
                        key={idx}
                        disabled={isAnswered}
                        onClick={() => {
                          sounds.playClick();
                          setUserOrderedWords(prev => [...prev, word]);
                          setAvailableWords(prev => prev.filter((_, i) => i !== idx));
                        }}
                        className="bg-white border-2 border-slate-300 text-slate-800 font-extrabold text-xs px-3.5 py-2 rounded-xl shadow-xs hover:border-indigo-500 active:scale-95 transition-all"
                      >
                        {word}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Speaking Practice */}
              {currentQuestion.type === 'SPEAKING' && (
                <div className="text-center space-y-4 pt-2">
                  <p className="text-xs text-slate-500">Đọc to câu mẫu dưới đây để Octar đánh giá phát âm:</p>
                  
                  <button
                    onClick={toggleListening}
                    className={`p-6 rounded-full mx-auto shadow-xl transition-transform active:scale-95 ${
                      isListening ? 'bg-rose-500 text-white animate-ping' : 'bg-indigo-600 text-white hover:bg-indigo-700'
                    }`}
                  >
                    {isListening ? <MicOff className="w-8 h-8" /> : <Mic className="w-8 h-8" />}
                  </button>

                  {spokenText && (
                    <div className="bg-slate-100 p-3 rounded-2xl text-xs font-semibold text-slate-800">
                      Bạn vừa nói: "{spokenText}"
                    </div>
                  )}

                  {speechEvaluation && (
                    <div className="bg-emerald-50 p-3 rounded-2xl border border-emerald-200 text-emerald-900 text-xs space-y-1">
                      <p className="font-extrabold">Điểm phát âm: {speechEvaluation.score} / 100</p>
                      <p>{speechEvaluation.feedback}</p>
                    </div>
                  )}
                </div>
              )}

            </div>

          </div>
        )}

      </div>

      {/* Bottom Answer Action Bar */}
      {currentStep === 'PRACTICE' && (
        <div className={`p-4 border-t-2 transition-colors ${
          !isAnswered
            ? 'bg-white border-slate-200'
            : isCorrect
            ? 'bg-emerald-100 border-emerald-300 text-emerald-950'
            : 'bg-rose-100 border-rose-300 text-rose-950'
        }`}>
          <div className="max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
            
            {/* Feedback Message */}
            {isAnswered && (
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className={`p-2.5 rounded-2xl ${isCorrect ? 'bg-emerald-500 text-white' : 'bg-rose-500 text-white'}`}>
                  {isCorrect ? <CheckCircle2 className="w-6 h-6" /> : <AlertCircle className="w-6 h-6" />}
                </div>
                <div>
                  <h4 className="font-extrabold text-sm">{isCorrect ? 'Chính xác! Xuất sắc!' : 'Chưa đúng rồi!'}</h4>
                  <p className="text-xs opacity-90">{currentQuestion?.explanation}</p>
                </div>
              </div>
            )}

            {/* Check or Next Button */}
            {!isAnswered ? (
              <button
                onClick={handleCheckAnswer}
                disabled={currentQuestion?.type === 'SPEAKING' ? !spokenText || !speechEvaluation : !selectedAnswer && userOrderedWords.length === 0}
                className="w-full sm:w-auto ml-auto bg-emerald-600 hover:bg-emerald-700 disabled:bg-slate-300 disabled:border-slate-400 text-white font-extrabold text-sm py-3.5 px-8 rounded-2xl shadow-lg border-b-4 border-emerald-800 active:translate-y-1 transition-all"
              >
                Kiểm Tra
              </button>
            ) : (
              <button
                onClick={handleNextQuestion}
                className="w-full sm:w-auto ml-auto bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm py-3.5 px-8 rounded-2xl shadow-lg border-b-4 border-indigo-800 active:translate-y-1 transition-all flex items-center justify-center gap-2"
              >
                <span>Tiếp Theo</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}

          </div>
        </div>
      )}

      {/* Step 3: RESULT */}
      {currentStep === 'RESULT' && (
        <div className="max-w-md w-full mx-auto my-auto p-6 bg-white rounded-3xl shadow-2xl border-2 border-slate-200 text-center space-y-6 animate-scale-up">
          <OctarMascot mood="celebrating" size="lg" className="mx-auto" speechBubble="Chúc mừng bạn đã hoàn thành bài học!" />

          <div>
            <h2 className="text-2xl font-extrabold text-slate-900">Hoàn Thành Bài Học! 🎉</h2>
            <p className="text-xs text-slate-500 mt-1">{lesson.titleVi}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 text-amber-900">
              <span className="text-xs font-bold text-amber-600 uppercase">Thưởng XP</span>
              <p className="text-2xl font-extrabold">+{lesson.xpReward}</p>
            </div>
            <div className="bg-yellow-50 p-4 rounded-2xl border border-yellow-200 text-yellow-900">
              <span className="text-xs font-bold text-yellow-600 uppercase">Thưởng Xu</span>
              <p className="text-2xl font-extrabold">+{lesson.coinReward}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base py-3.5 rounded-2xl shadow-lg border-b-4 border-emerald-800 active:translate-y-1 transition-all"
          >
            Quay Về Bản Đồ Bài Học
          </button>
        </div>
      )}

    </div>
  );
};
