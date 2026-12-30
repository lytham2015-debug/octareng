import React, { useState, useRef, useEffect } from 'react';
import { UserProfile, ChatMessage } from '../../types';
import { OctarMascot } from '../common/OctarMascot';
import { Bot, Send, Mic, Sparkles, MessageSquare, Loader2, Volume2, RotateCw, CheckCircle2, Square, ArrowLeft, Compass, Coins, X, Check, ArrowRight } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';
import { AIService } from '../../services/AIService';
import { UserService } from '../../services/UserService';
import { fireCoinsBurst } from '../../utils/confetti';
import { AI_TEACHER_CONVERSATION_TOPICS, AI_TEACHER_COMPLIMENTS, getAITeacherTopicStarter, ConversationTopic, SPEAKING_TOPIC_SENTENCES } from '../../data/speakingTopicsData';

interface AITeacherScreenProps {
  user: UserProfile;
  onUserUpdate?: (user: UserProfile) => void;
}

interface RewardToastInfo {
  id: string;
  coins: number;
  title: string;
  message: string;
  type: 'ai_teacher';
}

export const AITeacherScreen: React.FC<AITeacherScreenProps> = ({ user, onUserUpdate }) => {
  // Topic Selection State: When null, show 19 Topics list. When set, active 1-1 conversation is shown.
  const [selectedConversationTopicId, setSelectedConversationTopicId] = useState<string | null>(null);

  // Rewards & Notification Toast state
  const [rewardToast, setRewardToast] = useState<RewardToastInfo | null>(null);
  const toastTimerRef = useRef<any>(null);

  // Interactive turn counts per conversation session
  const [dialogueTurns, setDialogueTurns] = useState<number>(0);
  const rewardedTurnsRef = useRef<Set<string>>(new Set());

  // 1-1 Voice conversation messages
  const [voiceMessages, setVoiceMessages] = useState<ChatMessage[]>([]);
  const [isVoiceListening, setIsVoiceListening] = useState<boolean>(false);
  const [isVoiceProcessing, setIsVoiceProcessing] = useState<boolean>(false);
  const [voiceStatus, setVoiceStatus] = useState<string | null>(null);
  // Default speed set to 0.68 for slow, crystal clear pedagogical pronunciation
  const [voiceSpeed, setVoiceSpeed] = useState<number>(0.68);
  const [voiceGender, setVoiceGender] = useState<'auto' | 'female' | 'male'>('auto');
  const [voiceAccent, setVoiceAccent] = useState<'auto' | 'us' | 'uk'>('auto');
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [lastSpokenTranscript, setLastSpokenTranscript] = useState<string>('');
  const [translatedMessages, setTranslatedMessages] = useState<Record<string, string>>({});
  const [isTranslatingId, setIsTranslatingId] = useState<string | null>(null);

  // Load and cache browser voices
  useEffect(() => {
    const loadVoices = () => {
      if ('speechSynthesis' in window) {
        const voices = window.speechSynthesis.getVoices();
        if (voices.length > 0) {
          setAvailableVoices(voices);
        }
      }
    };

    loadVoices();
    if ('speechSynthesis' in window && window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  // Text input in addition to voice
  const [textInput, setTextInput] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Live speech recognition state
  const [liveInterimTranscript, setLiveInterimTranscript] = useState<string>('');
  const [showTopicSuggestions, setShowTopicSuggestions] = useState<boolean>(false);
  const recognitionRef = useRef<any>(null);

  // Teacher Help State (Vietnamese explanation and hints)
  const [showTeacherHelpPanel, setShowTeacherHelpPanel] = useState<boolean>(false);
  const [isRequestingTeacherHelp, setIsRequestingTeacherHelp] = useState<boolean>(false);
  const [teacherHelpContent, setTeacherHelpContent] = useState<string | null>(null);
  const [lastTeacherSpokenSentence, setLastTeacherSpokenSentence] = useState<string>('');
  const [lastStudentSpokenSentence, setLastStudentSpokenSentence] = useState<string>('');

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [voiceMessages, isVoiceProcessing]);

  // Show cute reward toast helper
  const triggerRewardToast = (info: Omit<RewardToastInfo, 'id'>) => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    const id = `reward_${Date.now()}_${Math.random()}`;
    setRewardToast({ ...info, id });
    toastTimerRef.current = setTimeout(() => {
      setRewardToast(null);
    }, 4800);
  };

  // Helper to handle AI Teacher dialogue reward (+10 Xu for every 3 completed exchanges)
  const handleRecordAITeacherExchange = () => {
    setDialogueTurns(prev => {
      const nextTurns = prev + 1;
      const milestone = Math.floor(nextTurns / 3);
      const milestoneKey = `ai_teacher_${selectedConversationTopicId || 'default'}_milestone_${milestone}`;

      if (nextTurns % 3 === 0 && !rewardedTurnsRef.current.has(milestoneKey)) {
        rewardedTurnsRef.current.add(milestoneKey);
        const coinsReward = 10;
        const xpReward = 15;
        const { user: updatedUser } = UserService.addRewards(xpReward, coinsReward);
        onUserUpdate?.(updatedUser);
        sounds.playCoin();
        fireCoinsBurst();

        const randomPraise = AI_TEACHER_COMPLIMENTS[Math.floor(Math.random() * AI_TEACHER_COMPLIMENTS.length)];
        triggerRewardToast({
          coins: coinsReward,
          title: `+${coinsReward} Xu: Giao tiếp xuất sắc!`,
          message: randomPraise,
          type: 'ai_teacher'
        });
      }
      return nextTurns;
    });
  };

  const cleanSpeechText = (rawText: string): string => {
    return rawText
      // Remove all emojis and symbols
      .replace(/[\u{1F300}-\u{1F9FF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F000}-\u{1F02F}\u{1F0A0}-\u{1F0FF}\u{1F100}-\u{1F64F}\u{1F680}-\u{1F6FF}]/gu, '')
      // Remove markdown bold, italic, code ticks
      .replace(/[*_#`~[\]()]/g, ' ')
      // Standardize numbers & common symbols for clean native speech
      .replace(/&/g, ' and ')
      .replace(/%/g, ' percent ')
      .replace(/\bGrade 8\b/gi, 'Grade eight')
      .replace(/\bUnit 1\b/gi, 'Unit one')
      .replace(/\bClass 8A\b/gi, 'Class eight A')
      .replace(/\b8th\b/gi, 'eighth')
      // Clean excessive spaces
      .replace(/\s+/g, ' ')
      .trim();
  };

  const getTargetVoice = (
    voices: SpeechSynthesisVoice[],
    genderPref: 'auto' | 'female' | 'male',
    accentPref: 'auto' | 'us' | 'uk' = 'auto'
  ): SpeechSynthesisVoice | undefined => {
    if (!voices || voices.length === 0) return undefined;
    
    // Filter English voices
    let enVoices = voices.filter(v => v.lang.startsWith('en') || v.lang.includes('US') || v.lang.includes('GB') || v.lang.includes('AU'));
    if (enVoices.length === 0) enVoices = voices;

    // Filter by accent if specifically chosen
    if (accentPref === 'us') {
      const usVoices = enVoices.filter(v => v.lang === 'en-US' || v.lang === 'en_US' || v.name.includes('United States') || v.name.includes('US'));
      if (usVoices.length > 0) enVoices = usVoices;
    } else if (accentPref === 'uk') {
      const ukVoices = enVoices.filter(v => v.lang === 'en-GB' || v.lang === 'en_GB' || v.name.includes('United Kingdom') || v.name.includes('UK') || v.name.includes('British'));
      if (ukVoices.length > 0) enVoices = ukVoices;
    }

    const femaleKeywords = ['jenny', 'aria', 'samantha', 'karen', 'victoria', 'zira', 'female', 'ava', 'allison', 'cora', 'joanna', 'salli', 'sonia', 'libby', 'natasha'];
    const maleKeywords = ['guy', 'alex', 'daniel', 'david', 'george', 'male', 'tom', 'oliver', 'ryan', 'matthew', 'joey', 'steffan', 'christopher'];

    // Score and rank each voice to always select the highest-fidelity natural voice
    const scoredVoices = enVoices.map(v => {
      let score = 0;
      const lower = v.name.toLowerCase();
      const langLower = v.lang.toLowerCase();

      // Highest quality natural / neural speech
      if (lower.includes('online (natural)') || lower.includes('neural') || lower.includes('natural')) score += 2000;
      if (lower.includes('enhanced') || lower.includes('premium')) score += 1500;
      if (lower.includes('google') || lower.includes('siri') || lower.includes('apple')) score += 1200;

      // Prioritize standard US or UK standard locales
      if (langLower === 'en-us' || langLower === 'en_us') score += 300;
      if (langLower === 'en-gb' || langLower === 'en_gb') score += 250;

      // Gender preference matching
      if (genderPref === 'female') {
        if (femaleKeywords.some(k => lower.includes(k))) score += 800;
        if (maleKeywords.some(k => lower.includes(k))) score -= 800;
      } else if (genderPref === 'male') {
        if (maleKeywords.some(k => lower.includes(k))) score += 800;
        if (femaleKeywords.some(k => lower.includes(k))) score -= 800;
      }

      return { voice: v, score };
    });

    scoredVoices.sort((a, b) => b.score - a.score);
    return scoredVoices[0]?.voice || enVoices[0];
  };

  const handleSpeakSentence = (text: string, customRate?: number) => {
    try {
      sounds.playClick();
      if (!('speechSynthesis' in window)) {
        alert('Trình duyệt của bạn chưa hỗ trợ phát âm (Web Speech API).');
        return;
      }
      window.speechSynthesis.cancel();
      
      const cleaned = cleanSpeechText(text);
      if (!cleaned) return;

      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.lang = voiceAccent === 'uk' ? 'en-GB' : 'en-US';
      // Default to 0.68 for slow and clear articulation
      utterance.rate = customRate || voiceSpeed || 0.68;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;

      const voices = availableVoices.length > 0 ? availableVoices : window.speechSynthesis.getVoices();
      const chosenVoice = getTargetVoice(voices, voiceGender, voiceAccent);
      if (chosenVoice) {
        utterance.voice = chosenVoice;
      }
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      console.error('Speech error:', e);
    }
  };

  const handleTestVoice = () => {
    sounds.playClick();
    const sampleText = "Hello! I am your AI English Teacher. Let's practice speaking English clearly and naturally!";
    setVoiceStatus('🎙️ Đang phát thử giọng mẫu chuẩn bản xứ...');
    handleSpeakSentence(sampleText, voiceSpeed);
  };

  const handleToggleTranslation = async (msgId: string, text: string) => {
    sounds.playClick();
    if (translatedMessages[msgId]) {
      setTranslatedMessages(prev => {
        const next = { ...prev };
        delete next[msgId];
        return next;
      });
      return;
    }

    setIsTranslatingId(msgId);
    try {
      const prompt = `Hãy dịch câu tiếng Anh này sang tiếng Việt thật chuẩn xác, tự nhiên, dễ hiểu cho học sinh lớp 8 (chỉ trả về 1 câu dịch ngắn gọn, không giải thích thêm): "${text}"`;
      const res = await AIService.getTutorResponse(prompt);
      const viTranslation = res?.reply?.replace(/[*#_~]/g, '').trim() || 'Rất vui được luyện tập tiếng Anh cùng bạn!';
      setTranslatedMessages(prev => ({ ...prev, [msgId]: viTranslation }));
    } catch (err) {
      setTranslatedMessages(prev => ({ ...prev, [msgId]: 'Đang tải bản dịch...' }));
    } finally {
      setIsTranslatingId(null);
    }
  };

  const handleStopSpeaking = () => {
    try {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    } catch (e) {}
  };

  // Direct selection of a topic -> enters 1-1 conversation directly!
  const handleSelectTopicDirectly = (topicId: string) => {
    sounds.playCorrect();
    setSelectedConversationTopicId(topicId);
    setDialogueTurns(0);
    setLastSpokenTranscript('');
    setShowTeacherHelpPanel(false);
    setTeacherHelpContent(null);

    const starterText = getAITeacherTopicStarter(topicId, user.fullName || 'there');
    setLastTeacherSpokenSentence(starterText);

    const initialMsg: ChatMessage = {
      id: `v_msg_${Date.now()}`,
      sender: 'herobot',
      text: starterText,
      timestamp: new Date()
    };

    setVoiceMessages([initialMsg]);
    setVoiceStatus('💬 Hãy bấm nút Microphone hoặc nhập câu để trò chuyện cùng thầy nhé!');
    
    // Auto speak the greeting
    setTimeout(() => {
      handleSpeakSentence(starterText, voiceSpeed);
    }, 400);
  };

  const handleResetVoiceConversation = () => {
    if (!selectedConversationTopicId) return;
    sounds.playClick();
    handleStopSpeaking();
    const starterText = getAITeacherTopicStarter(selectedConversationTopicId, user.fullName || 'there');
    setLastTeacherSpokenSentence(starterText);
    setVoiceMessages([
      {
        id: `v_msg_${Date.now()}`,
        sender: 'herobot',
        text: starterText,
        timestamp: new Date()
      }
    ]);
    setVoiceStatus('🔄 Đã làm mới cuộc hội thoại. Hãy bấm Microphone để nói tiếp nhé!');
    setLastSpokenTranscript('');
    setShowTeacherHelpPanel(false);
    setTeacherHelpContent(null);
  };

  // Process a student utterance (either from voice recognition or text box)
  const processStudentMessage = async (rawStudentText: string) => {
    const studentText = rawStudentText.trim();
    if (!studentText || isVoiceProcessing || !selectedConversationTopicId) return;

    sounds.playClick();
    setErrorMsg(null);
    setLastStudentSpokenSentence(studentText);
    setLastSpokenTranscript(studentText);

    const currentTopicObj = AI_TEACHER_CONVERSATION_TOPICS.find(t => t.id === selectedConversationTopicId) || AI_TEACHER_CONVERSATION_TOPICS[0];

    const studentMessage: ChatMessage = {
      id: `user_${Date.now()}`,
      sender: 'user',
      text: studentText,
      timestamp: new Date()
    };

    setVoiceMessages(prev => [...prev, studentMessage]);
    setTextInput('');
    setIsVoiceProcessing(true);
    setVoiceStatus('🤔 Thầy đang nghe, nhận xét và chuẩn bị câu hỏi tiếp theo cho bạn...');

    try {
      const history = voiceMessages.map(m => ({ sender: m.sender, text: m.text }));
      const response = await AIService.getTeacherResponse(
        studentText,
        history,
        selectedConversationTopicId,
        currentTopicObj.name
      );

      const teacherMsg: ChatMessage = {
        id: `bot_${Date.now()}`,
        sender: 'herobot',
        text: response.reply,
        timestamp: new Date()
      };

      setVoiceMessages(prev => [...prev, teacherMsg]);
      setLastTeacherSpokenSentence(response.reply);
      handleRecordAITeacherExchange();
      setVoiceStatus('📢 Thầy đã trả lời. Hãy bấm Microphone hoặc nhập câu tiếp theo!');
      handleSpeakSentence(response.reply, voiceSpeed);

      if (response.isFallback) {
        setErrorMsg('Lưu ý: Kết nối internet chậm hoặc không có API Key, phản hồi đang dùng bộ mẫu Grade 8.');
      }
    } catch (err: any) {
      console.error('Error contacting AI Teacher:', err);
      const fallbackMsg: ChatMessage = {
        id: `bot_err_${Date.now()}`,
        sender: 'herobot',
        text: "That's a very good point! Can you tell me more about that? 💬",
        timestamp: new Date()
      };
      setVoiceMessages(prev => [...prev, fallbackMsg]);
      setLastTeacherSpokenSentence(fallbackMsg.text);
      handleSpeakSentence(fallbackMsg.text, voiceSpeed);
      setErrorMsg('Đang dùng chế độ hội thoại dự phòng.');
    } finally {
      setIsVoiceProcessing(false);
    }
  };

  const handleStartVoiceConversation = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert('Trình duyệt chưa hỗ trợ ghi âm Speech Recognition. Hãy dùng Chrome trên máy tính hoặc Android!');
      return;
    }

    try {
      sounds.playClick();
      handleStopSpeaking();

      // Stop any existing instance
      if (recognitionRef.current) {
        try { recognitionRef.current.abort(); } catch (e) {}
      }

      const recognition = new SpeechRecognition();
      recognition.lang = 'en-US';
      recognition.interimResults = true;
      recognition.maxAlternatives = 1;
      recognition.continuous = false;
      recognitionRef.current = recognition;

      setIsVoiceListening(true);
      setLiveInterimTranscript('');
      setVoiceStatus('🎙️ Thầy đang chăm chú lắng nghe... Hãy nói to và rõ ràng bằng tiếng Anh!');

      let finalCaptured = '';

      recognition.onresult = (event: any) => {
        let interimStr = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          const trans = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalCaptured += trans;
          } else {
            interimStr += trans;
          }
        }
        const currentSpoken = (finalCaptured + ' ' + interimStr).trim();
        setLiveInterimTranscript(currentSpoken);
      };

      recognition.onerror = (event: any) => {
        console.error('Voice recognition error:', event.error);
        setIsVoiceListening(false);
        setLiveInterimTranscript('');
        if (event.error === 'not-allowed') {
          setVoiceStatus('⚠️ Quyền Micro bị từ chối. Vui lòng cấp quyền Microphone cho trình duyệt!');
        } else if (event.error === 'no-speech') {
          setVoiceStatus('⚠️ Thầy chưa nghe rõ câu nói. Hãy bấm Microphone và nói lại nhé!');
        } else {
          setVoiceStatus(`⚠️ Lỗi thu âm (${event.error}). Vui lòng thử lại!`);
        }
      };

      recognition.onend = async () => {
        setIsVoiceListening(false);
        const textToProcess = (finalCaptured || liveInterimTranscript).trim();
        setLiveInterimTranscript('');
        if (textToProcess) {
          await processStudentMessage(textToProcess);
        }
      };

      recognition.start();
    } catch (err) {
      console.error(err);
      setIsVoiceListening(false);
      setLiveInterimTranscript('');
      alert('Không thể khởi tạo Microphone trên thiết bị này.');
    }
  };

  const handleStopVoiceListeningAndSend = () => {
    sounds.playClick();
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        console.error('Error stopping recognition:', e);
      }
    }
  };

  const handleCancelVoiceListening = () => {
    sounds.playClick();
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch (e) {}
    }
    setIsVoiceListening(false);
    setLiveInterimTranscript('');
    setVoiceStatus('Đã hủy thu âm. Hãy bấm Microphone khi sẵn sàng nói!');
  };

  const handleRequestTeacherHelp = async () => {
    if (!selectedConversationTopicId) return;
    sounds.playClick();
    setShowTeacherHelpPanel(true);
    setIsRequestingTeacherHelp(true);
    setTeacherHelpContent(null);

    const currentTopicObj = AI_TEACHER_CONVERSATION_TOPICS.find(t => t.id === selectedConversationTopicId) || AI_TEACHER_CONVERSATION_TOPICS[0];

    try {
      const prompt = `Bạn là Giáo viên tiếng Anh Lớp 8 OctarEng tận tâm và chu đáo.
Học sinh đang trong chủ đề: "${currentTopicObj.name}".
Câu hỏi gần nhất của thầy là: "${lastTeacherSpokenSentence}".
Câu học sinh vừa nói (nếu có): "${lastStudentSpokenSentence}".

Hãy tạo nội dung trợ giúp học sinh bằng TIẾNG VIỆT rõ ràng, dễ hiểu:
1. 💡 Dịch nghĩa & Giải thích: Dịch câu của thầy sang tiếng Việt và giải thích thầy đang hỏi về điều gì.
2. 🎯 Gợi ý cách trả lời tiếng Anh (Kèm bản dịch tiếng Việt):
   - Mẫu 1 (Đơn giản, dễ nói): [Câu tiếng Anh] -> [Dịch nghĩa]
   - Mẫu 2 (Chi tiết hơn, hay hơn): [Câu tiếng Anh] -> [Dịch nghĩa]
3. 📝 Từ vựng quan trọng cần nhớ: (2-3 từ vựng liên quan kèm phiên âm/nghĩa).

Hãy viết súc tích, định dạng gạch đầu dòng rõ ràng, font chữ đẹp, không dài dòng.`;

      const result = await AIService.explainLesson(prompt, 'AI Teacher 1-1 Assistance');
      setTeacherHelpContent(result);
    } catch (e) {
      setTeacherHelpContent(`💡 Dịch nghĩa câu của thầy:
Thầy đang hỏi bạn về chủ đề "${currentTopicObj.name}".

🎯 Gợi ý trả lời mẫu:
- "I really like ${currentTopicObj.name} because it is very fun." (Em rất thích vì nó rất vui.)
- "In my opinion, it is very important for our daily life." (Theo em, nó rất quan trọng đối với đời sống.)

📝 Bạn hãy bấm Microphone và nói một câu đơn giản theo gợi ý trên nhé!`);
    } finally {
      setIsRequestingTeacherHelp(false);
    }
  };

  const currentConversationTopic = AI_TEACHER_CONVERSATION_TOPICS.find(t => t.id === selectedConversationTopicId) || AI_TEACHER_CONVERSATION_TOPICS[0];

  // VIEW 1: 19 Topics List Screen
  if (!selectedConversationTopicId) {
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

        {/* Top Header Banner for AI Teacher */}
        <div className="bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-700 rounded-3xl p-6 sm:p-8 text-white shadow-xl shadow-indigo-200/60 flex flex-col sm:flex-row items-center justify-between gap-6 border-2 border-indigo-300">
          <div className="flex items-center gap-4 text-center sm:text-left">
            <div className="p-3.5 bg-white/20 backdrop-blur-md rounded-2xl shrink-0 border border-white/30 text-3xl">
              🤖
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 bg-white/20 px-3 py-1 rounded-full text-xs font-extrabold text-amber-200 uppercase tracking-wide mb-1.5 border border-white/20">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Hội thoại 1-1 tương tác phản xạ</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-white">🤖 Trò Chuyện Với AI (AI Teacher 1-1)</h2>
              <p className="text-xs sm:text-sm text-indigo-100 mt-1 max-w-lg font-bold leading-relaxed">
                Đàm thoại 2 chiều cùng Giáo viên AI thông minh: Đặt câu hỏi, phản hồi câu trả lời của bạn, hướng dẫn sửa lỗi và tặng Xu thưởng giao tiếp!
              </p>
            </div>
          </div>

          <div className="shrink-0 flex flex-col items-center">
            <OctarMascot
              mood="happy"
              size="md"
              speechBubble="Chọn 1 chủ đề để vào trò chuyện 1-1 ngay nhé! 💬"
            />
          </div>
        </div>

        {/* Reward Rules summary */}
        <div className="bg-gradient-to-r from-indigo-100 via-purple-100 to-indigo-100 p-4 rounded-3xl border-2 border-indigo-300 shadow-sm flex flex-wrap items-center justify-between gap-3 text-indigo-950">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-600 text-white flex items-center justify-center text-xl shadow-xs">
              🪙
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-black">Cơ chế Tích lũy Xu Giao Tiếp</h4>
              <p className="text-xs text-indigo-800 font-medium">
                Mỗi 3 lượt đàm thoại qua lại với AI Teacher: Thưởng nóng <strong className="text-indigo-950 font-black">+10 Xu & +15 XP</strong>!
              </p>
            </div>
          </div>
          <div className="text-xs font-black bg-white/90 px-3.5 py-1.5 rounded-xl border border-indigo-300 text-indigo-900 shadow-xs">
            19 Chủ Đề Giao Tiếp Lớp 8
          </div>
        </div>

        {/* 19 Topics Grid List - Clicking immediately enters 1-1! */}
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <div className="flex items-center gap-2 text-slate-800 font-extrabold text-sm sm:text-base">
              <Compass className="w-5 h-5 text-indigo-600" />
              <span>Danh sách 19 Chủ đề Giao tiếp (Chọn chủ đề để vào đàm thoại ngay)</span>
            </div>
            <span className="text-xs text-slate-500 font-bold">
              Bấm để vào phòng 1-1
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {AI_TEACHER_CONVERSATION_TOPICS.map((topic, index) => {
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => handleSelectTopicDirectly(topic.id)}
                  className={`p-4 rounded-3xl text-left transition-all duration-200 relative group cursor-pointer border-2 bg-white hover:bg-indigo-50/50 hover:border-indigo-300 hover:shadow-lg active:scale-95 shadow-sm flex flex-col justify-between gap-3`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <div className="text-3xl p-2 bg-slate-50 rounded-2xl border border-slate-100 group-hover:scale-110 transition-transform">
                        {topic.emoji}
                      </div>
                      <div>
                        <div className="text-[10px] font-extrabold text-slate-600 uppercase tracking-wider">
                          Chủ đề #{index + 1}
                        </div>
                        <h4 className="text-sm sm:text-base font-black text-slate-900 group-hover:text-indigo-600 transition-colors">
                          {topic.name}
                        </h4>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-slate-500 font-medium line-clamp-2">
                    {topic.desc}
                  </p>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-100 text-xs">
                    <span className="font-bold text-slate-500 text-[11px]">
                      Giao tiếp 1-1
                    </span>
                    <span className="inline-flex items-center gap-1 font-black text-indigo-600 group-hover:translate-x-1 transition-transform text-xs">
                      <span>Vào trò chuyện</span>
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

  // VIEW 2: AI Teacher 1-1 Active Conversation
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
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-800 to-purple-900 rounded-3xl p-5 sm:p-6 text-white shadow-xl border-2 border-indigo-700 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 border-b border-indigo-700/80 pb-3.5">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                sounds.playClick();
                handleStopSpeaking();
                setSelectedConversationTopicId(null);
              }}
              className="flex items-center gap-1.5 px-3.5 py-2 bg-white/15 hover:bg-white/25 text-white rounded-xl text-xs font-extrabold border border-white/30 transition-all active:scale-95 shrink-0 cursor-pointer shadow-xs"
              title="Quay lại danh mục 19 chủ đề"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-amber-300" />
              <span>← Quay lại danh mục chủ đề</span>
            </button>

            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-black text-base sm:text-lg text-white flex items-center gap-2">
                  <span>{currentConversationTopic.emoji}</span>
                  <span>{currentConversationTopic.name}</span>
                </h3>
                <span className="text-[10px] bg-emerald-500 text-white px-2 py-0.5 rounded-full uppercase font-black tracking-wider">Live 1-1</span>
              </div>
              <p className="text-xs text-indigo-200 mt-0.5 font-medium">
                {currentConversationTopic.desc}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap justify-end">
            {/* Voice Accent Selector */}
            <div className="flex items-center bg-indigo-950/90 p-1 rounded-xl border border-indigo-600/70 gap-1 text-[11px] font-bold">
              <span className="text-indigo-300 px-1 text-[10px]">Chất giọng:</span>
              <button
                type="button"
                onClick={() => { sounds.playClick(); setVoiceAccent('us'); setVoiceStatus('🇺🇸 Đã chọn Giọng Mỹ (US Accent) - Chuẩn phát âm Quốc tế.'); }}
                className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${voiceAccent === 'us' ? 'bg-amber-400 text-slate-950 font-black shadow-xs' : 'text-indigo-200 hover:text-white'}`}
                title="Giọng chuẩn Mỹ (US English)"
              >
                🇺🇸 Giọng Mỹ
              </button>
              <button
                type="button"
                onClick={() => { sounds.playClick(); setVoiceAccent('uk'); setVoiceStatus('🇬🇧 Đã chọn Giọng Anh (UK Accent) - Chuẩn phát âm Hoàng gia.'); }}
                className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${voiceAccent === 'uk' ? 'bg-sky-400 text-slate-950 font-black shadow-xs' : 'text-indigo-200 hover:text-white'}`}
                title="Giọng chuẩn Anh (UK English)"
              >
                🇬🇧 Giọng Anh
              </button>
              <button
                type="button"
                onClick={() => { sounds.playClick(); setVoiceAccent('auto'); setVoiceStatus('💎 Đã chọn chất giọng Studio chất lượng cao nhất.'); }}
                className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${voiceAccent === 'auto' ? 'bg-emerald-400 text-slate-950 font-black shadow-xs' : 'text-indigo-200 hover:text-white'}`}
                title="Tự động chọn giọng chuẩn nhất trên máy"
              >
                💎 Tự động
              </button>
            </div>

            {/* Voice Gender / Persona Selector */}
            <div className="flex items-center bg-indigo-950/90 p-1 rounded-xl border border-indigo-600/70 gap-1 text-[11px] font-bold">
              <span className="text-indigo-300 px-1 text-[10px]">Giáo viên:</span>
              <button
                type="button"
                onClick={() => { sounds.playClick(); setVoiceGender('female'); setVoiceStatus('👩 Đã chọn giọng Cô giáo (Nhẹ nhàng, ấm áp & chuẩn âm).'); }}
                className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${voiceGender === 'female' ? 'bg-pink-400 text-slate-950 font-black shadow-xs' : 'text-indigo-200 hover:text-white'}`}
                title="Giọng Cô giáo phát âm chuẩn, nhẹ nhàng và rõ ràng"
              >
                👩 Cô giáo
              </button>
              <button
                type="button"
                onClick={() => { sounds.playClick(); setVoiceGender('male'); setVoiceStatus('👨 Đã chọn giọng Thầy giáo (Trầm ấm, to rõ & dứt khoát).'); }}
                className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${voiceGender === 'male' ? 'bg-blue-400 text-slate-950 font-black shadow-xs' : 'text-indigo-200 hover:text-white'}`}
                title="Giọng Thầy giáo phát âm to rõ, trầm ấm"
              >
                👨 Thầy giáo
              </button>
              <button
                type="button"
                onClick={() => { sounds.playClick(); setVoiceGender('auto'); setVoiceStatus('🤖 Đã chọn giọng chuẩn tự nhiên cao cấp.'); }}
                className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${voiceGender === 'auto' ? 'bg-purple-400 text-slate-950 font-black shadow-xs' : 'text-indigo-200 hover:text-white'}`}
                title="Giọng chuẩn tự nhiên US/UK chất lượng cao"
              >
                🤖 Tự động
              </button>
            </div>

            {/* Speech Rate Controls - Tuned for slow and clear pronunciation */}
            <div className="flex items-center bg-indigo-950/90 p-1 rounded-xl border border-indigo-600/70 gap-1 text-[11px] font-bold">
              <span className="text-indigo-300 px-1 text-[10px]">Tốc độ:</span>
              <button
                type="button"
                onClick={() => { sounds.playClick(); setVoiceSpeed(0.55); setVoiceStatus('🐢 Đã chọn tốc độ Rất Chậm (0.55x) - Nghe rõ từng âm tiết.'); }}
                className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${voiceSpeed <= 0.6 ? 'bg-amber-400 text-slate-950 font-black shadow-xs' : 'text-indigo-200 hover:text-white'}`}
                title="Tốc độ rất chậm (0.55x) - Từng từ ngắt quãng rõ ràng"
              >
                🐢 Rất Chậm
              </button>
              <button
                type="button"
                onClick={() => { sounds.playClick(); setVoiceSpeed(0.68); setVoiceStatus('🎯 Đã chọn tốc độ Chậm Rõ (0.68x) - Khuyên dùng cho Lớp 8.'); }}
                className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${voiceSpeed > 0.6 && voiceSpeed <= 0.74 ? 'bg-emerald-400 text-slate-950 font-black shadow-xs' : 'text-indigo-200 hover:text-white'}`}
                title="Tốc độ Chậm Rõ (0.68x) - Chuẩn mực sư phạm, dễ nghe"
              >
                🎯 Chậm Rõ
              </button>
              <button
                type="button"
                onClick={() => { sounds.playClick(); setVoiceSpeed(0.80); setVoiceStatus('🗣️ Đã chọn tốc độ Vừa Phải (0.80x).'); }}
                className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${voiceSpeed > 0.74 && voiceSpeed < 0.9 ? 'bg-teal-400 text-slate-950 font-black shadow-xs' : 'text-indigo-200 hover:text-white'}`}
                title="Tốc độ vừa phải (0.80x)"
              >
                🗣️ Vừa Phải
              </button>
              <button
                type="button"
                onClick={() => { sounds.playClick(); setVoiceSpeed(0.95); setVoiceStatus('⚡ Đã chọn tốc độ Tự Nhiên (0.95x).'); }}
                className={`px-2 py-0.5 rounded-lg transition-all cursor-pointer ${voiceSpeed >= 0.9 ? 'bg-sky-400 text-slate-950 font-black shadow-xs' : 'text-indigo-200 hover:text-white'}`}
                title="Tốc độ tự nhiên bản xứ (0.95x)"
              >
                ⚡ Tự Nhiên
              </button>
            </div>

            {/* Test Voice Button */}
            <button
              type="button"
              onClick={handleTestVoice}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white rounded-xl text-xs font-black transition-all active:scale-95 shrink-0 cursor-pointer shadow-sm"
              title="Nghe thử âm thanh giọng đọc chuẩn mẫu"
            >
              <Volume2 className="w-3.5 h-3.5" />
              <span>🔊 Thử giọng</span>
            </button>

            <button
              type="button"
              onClick={handleResetVoiceConversation}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-indigo-100 rounded-xl text-xs font-bold border border-indigo-500/40 transition-all active:scale-95 shrink-0 cursor-pointer"
            >
              <RotateCw className="w-3.5 h-3.5" />
              <span>Làm mới</span>
            </button>
          </div>
        </div>

        {/* Xu Reward Indicator for 1-1 Conversation */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 bg-indigo-950/80 p-3 rounded-2xl border border-indigo-700/60 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
            <span className="text-base">🪙</span>
            <span>Thưởng Xu: Mỗi 3 lượt hội thoại nhận <strong className="text-amber-300">+10 Xu</strong> (Tiến trình: {dialogueTurns % 3}/3 lượt)</span>
          </div>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3].map((step) => {
              const currentStep = dialogueTurns % 3;
              const isFilled = (currentStep === 0 && dialogueTurns > 0) || currentStep >= step;
              return (
                <div
                  key={step}
                  className={`w-6 h-6 rounded-xl text-xs font-black flex items-center justify-center transition-all ${
                    isFilled
                      ? 'bg-gradient-to-br from-amber-400 to-yellow-500 text-slate-950 shadow-xs scale-105'
                      : 'bg-indigo-900/60 text-indigo-300 border border-indigo-700'
                  }`}
                  title={`Lượt ${step}/3`}
                >
                  {isFilled ? '✓' : step}
                </div>
              );
            })}
          </div>
        </div>

        {/* Topic Suggestion & Key Phrases Banner */}
        <div className="bg-indigo-900/70 rounded-2xl p-3 border border-indigo-600/60 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                sounds.playClick();
                setShowTopicSuggestions(prev => !prev);
              }}
              className="flex items-center gap-1.5 text-xs font-black text-amber-300 hover:text-amber-200 cursor-pointer"
            >
              <span>💡 Gợi ý câu nói & Từ vựng chủ đề: {currentConversationTopic.name}</span>
              <span className="text-[11px] text-indigo-300 underline font-semibold">
                {showTopicSuggestions ? '(Ẩn bớt ▲)' : '(Xem gợi ý ▼)'}
              </span>
            </button>
          </div>

          {showTopicSuggestions && (
            <div className="pt-2 border-t border-indigo-700/60 flex flex-wrap gap-2 animate-fade-in">
              {(SPEAKING_TOPIC_SENTENCES[currentConversationTopic.id] || []).slice(0, 4).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    sounds.playClick();
                    setTextInput(item.en);
                  }}
                  className="px-3 py-1.5 bg-indigo-950/90 hover:bg-indigo-800 text-indigo-100 hover:text-white rounded-xl text-xs font-semibold border border-indigo-600/70 transition-all text-left active:scale-95 cursor-pointer shadow-xs"
                  title="Nhấn để điền câu này vào ô nhập"
                >
                  <span className="text-amber-300 mr-1">💬</span>
                  <span className="font-bold">{item.en}</span>
                  <span className="text-[11px] text-indigo-300 block italic font-normal mt-0.5">{item.vi}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* 1-1 Conversation Messages List */}
        <div className="h-[340px] overflow-y-auto p-4 bg-indigo-950/60 backdrop-blur-sm rounded-2xl border border-indigo-800/80 space-y-3.5">
          {voiceMessages.map((msg) => (
            <div
              key={msg.id}
              className={`flex gap-3 max-w-[90%] ${
                msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
              }`}
            >
              {msg.sender === 'herobot' && (
                <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white shrink-0 shadow-sm font-bold text-sm">
                  {voiceGender === 'female' ? '👩‍🏫' : voiceGender === 'male' ? '👨‍🏫' : '🤖'}
                </div>
              )}

              <div
                className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-emerald-600 text-white font-medium rounded-tr-none'
                    : 'bg-white/95 text-slate-900 rounded-tl-none font-medium shadow-sm'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className={`text-[10px] font-bold ${msg.sender === 'user' ? 'text-emerald-100' : 'text-indigo-700'}`}>
                    {msg.sender === 'user' ? (user.fullName || 'Bạn (Học sinh)') : voiceGender === 'female' ? 'Cô giáo AI' : voiceGender === 'male' ? 'Thầy giáo AI' : 'AI Teacher'}
                  </span>
                  {msg.sender === 'herobot' && (
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <button
                        type="button"
                        onClick={() => handleSpeakSentence(msg.text, voiceSpeed)}
                        className="flex items-center gap-1 text-[10px] text-indigo-700 hover:text-indigo-900 font-extrabold bg-indigo-50 hover:bg-indigo-100 px-2 py-0.5 rounded-md border border-indigo-200 transition-all shadow-xs cursor-pointer"
                        title="Nghe lại câu này với tốc độ chuẩn đã chọn"
                      >
                        <Volume2 className="w-3 h-3 text-indigo-600" />
                        <span>🔊 Nghe</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSpeakSentence(msg.text, 0.55)}
                        className="flex items-center gap-1 text-[10px] text-amber-800 hover:text-amber-950 font-extrabold bg-amber-50 hover:bg-amber-100 px-2 py-0.5 rounded-md border border-amber-200 transition-all shadow-xs cursor-pointer"
                        title="Nghe thật chậm rãi từng từ (0.55x)"
                      >
                        <span>🐢 Nghe chậm</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleToggleTranslation(msg.id, msg.text)}
                        className="flex items-center gap-1 text-[10px] text-teal-800 hover:text-teal-950 font-extrabold bg-teal-50 hover:bg-teal-100 px-2 py-0.5 rounded-md border border-teal-200 transition-all shadow-xs cursor-pointer"
                        title="Xem dịch nghĩa tiếng Việt của câu này"
                      >
                        {isTranslatingId === msg.id ? (
                          <Loader2 className="w-2.5 h-2.5 animate-spin text-teal-600" />
                        ) : (
                          <span>👁️ {translatedMessages[msg.id] ? 'Ẩn dịch' : 'Dịch nghĩa'}</span>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={handleStopSpeaking}
                        className="flex items-center gap-1 text-[10px] text-rose-700 hover:text-rose-900 font-extrabold bg-rose-50 hover:bg-rose-100 px-2 py-0.5 rounded-md border border-rose-200 transition-all shadow-xs cursor-pointer"
                        title="Dừng giọng đọc"
                      >
                        <Square className="w-2.5 h-2.5 text-rose-600 fill-rose-600" />
                        <span>⏹ Dừng</span>
                      </button>
                    </div>
                  )}
                </div>
                <p className="whitespace-pre-line">{msg.text}</p>
                {translatedMessages[msg.id] && (
                  <div className="mt-2.5 pt-2 border-t border-indigo-100 text-xs text-indigo-900 bg-indigo-50/80 p-2 rounded-xl border border-indigo-200/70 font-medium">
                    <span className="font-bold text-indigo-800 mr-1.5">🇻🇳 Nghĩa tiếng Việt:</span>
                    <span>{translatedMessages[msg.id]}</span>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isVoiceProcessing && (
            <div className="flex gap-3 max-w-[90%] animate-pulse">
              <div className="w-8 h-8 rounded-xl bg-indigo-600 flex items-center justify-center text-white shrink-0 font-bold text-sm">
                🤖
              </div>
              <div className="p-3.5 rounded-2xl bg-white/90 text-indigo-900 text-xs font-bold flex items-center gap-2 rounded-tl-none">
                <Loader2 className="w-4 h-4 animate-spin text-indigo-600" />
                <span>🤔 Thầy đang nghe và suy nghĩ câu hỏi tiếp theo...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Status Indicator & Last Spoken Transcript */}
        {voiceStatus && (
          <div className="text-xs font-bold text-indigo-200 bg-indigo-950/80 px-3 py-2 rounded-xl border border-indigo-700/60 flex items-center gap-2">
            <span>{voiceStatus}</span>
          </div>
        )}

        {lastSpokenTranscript && (
          <div className="bg-emerald-950/80 rounded-xl p-3 border border-emerald-600/60 text-xs text-emerald-200 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Ghi nhận bạn vừa nói: <strong className="text-white">"{lastSpokenTranscript}"</strong></span>
          </div>
        )}

        {errorMsg && (
          <div className="p-2.5 bg-amber-950/80 border border-amber-500/50 rounded-xl text-xs font-semibold text-amber-200 flex items-center justify-between">
            <span>⚠️ {errorMsg}</span>
            <button onClick={() => setErrorMsg(null)} className="text-amber-400 underline font-bold cursor-pointer">Đóng</button>
          </div>
        )}

        {/* Live Active Voice Recording Display */}
        {isVoiceListening && (
          <div className="bg-rose-950/90 rounded-2xl p-4 border-2 border-rose-500 shadow-xl space-y-3 animate-fade-in">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
                </span>
                <span className="text-xs font-black text-rose-200 uppercase tracking-wider">
                  🎙️ Thầy đang lắng nghe trực tiếp:
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleStopVoiceListeningAndSend}
                  className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-xs font-black shadow-md transition-all active:scale-95 cursor-pointer flex items-center gap-1"
                  title="Kết thúc nói và gửi câu này cho thầy"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Xong & Gửi</span>
                </button>
                <button
                  type="button"
                  onClick={handleCancelVoiceListening}
                  className="px-3 py-1.5 bg-white/15 hover:bg-white/25 text-rose-200 hover:text-white rounded-xl text-xs font-bold transition-all active:scale-95 cursor-pointer"
                  title="Hủy thu âm và nói lại"
                >
                  <span>Hủy</span>
                </button>
              </div>
            </div>

            <div className="bg-rose-900/60 p-3 rounded-xl border border-rose-600/60 min-h-[44px] flex items-center">
              <p className="text-sm text-white font-bold italic">
                {liveInterimTranscript ? (
                  <span>"{liveInterimTranscript}"</span>
                ) : (
                  <span className="text-rose-300 font-normal">Hãy nói câu trả lời tiếng Anh vào microphone...</span>
                )}
              </p>
            </div>
          </div>
        )}

        {/* Action Controls: Teacher Assist + Mic Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              type="button"
              onClick={handleRequestTeacherHelp}
              disabled={isRequestingTeacherHelp || isVoiceProcessing || isVoiceListening}
              className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white rounded-2xl font-black text-xs sm:text-sm shadow-md border-b-2 border-amber-800 transition-all active:scale-95 cursor-pointer"
              title="Xem giải thích nghĩa tiếng Việt và câu trả lời mẫu cho câu hỏi của thầy"
            >
              <span>👨‍🏫 Cần giáo viên hỗ trợ</span>
            </button>
            <span className="text-[11px] text-indigo-200">
              (Dịch nghĩa tiếng Việt & gợi ý trả lời)
            </span>
          </div>

          {!isVoiceListening ? (
            <button
              type="button"
              onClick={handleStartVoiceConversation}
              disabled={isVoiceProcessing}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl font-black text-xs sm:text-sm shadow-lg border-b-4 transition-all active:translate-y-0.5 shrink-0 cursor-pointer bg-emerald-500 hover:bg-emerald-600 text-white border-emerald-700"
            >
              <Mic className="w-4 h-4" />
              <span>🎙️ Bấm Microphone để Trả lời</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={handleStopVoiceListeningAndSend}
              className="flex items-center gap-2 px-6 py-3 rounded-2xl font-black text-xs sm:text-sm shadow-lg border-b-4 transition-all active:translate-y-0.5 shrink-0 cursor-pointer bg-rose-500 hover:bg-rose-600 text-white border-rose-700 animate-pulse"
            >
              <Square className="w-4 h-4 fill-white" />
              <span>⏹ Dừng nói & Gửi câu</span>
            </button>
          )}
        </div>

        {/* Text Input Option for Student */}
        <div className="flex items-center gap-2 pt-2 border-t border-indigo-700/60">
          <input
            type="text"
            value={textInput}
            disabled={isVoiceProcessing || isVoiceListening}
            onChange={(e) => setTextInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && processStudentMessage(textInput)}
            placeholder={isVoiceProcessing ? 'AI Teacher đang trả lời...' : 'Hoặc gõ câu trả lời tiếng Anh vào đây và ấn Gửi...'}
            className="flex-1 px-4 py-3 bg-indigo-950/80 border-2 border-indigo-600/70 rounded-2xl text-xs sm:text-sm text-white placeholder:text-indigo-300 font-medium focus:outline-none focus:ring-2 focus:ring-amber-400 focus:bg-indigo-950 transition-all disabled:opacity-50"
          />

          <button
            type="button"
            onClick={() => processStudentMessage(textInput)}
            disabled={!textInput.trim() || isVoiceProcessing || isVoiceListening}
            className="bg-indigo-500 hover:bg-indigo-600 disabled:bg-slate-700 text-white font-extrabold text-xs sm:text-sm px-5 py-3 rounded-2xl shadow-md border-b-2 border-indigo-700 active:translate-y-0.5 transition-all flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
          >
            {isVoiceProcessing ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            <span>Gửi</span>
          </button>
        </div>

        {/* Teacher Help / Explanation Panel (On-demand in Vietnamese) */}
        {showTeacherHelpPanel && (
          <div className="bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 rounded-2xl p-4 sm:p-5 border-2 border-amber-300 shadow-lg space-y-4 animate-fade-in text-slate-900">
            <div className="flex items-center justify-between gap-2 border-b border-amber-200/80 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">👨‍🏫</span>
                <div>
                  <h4 className="font-black text-sm sm:text-base text-amber-950">
                    Khu Vực Giáo Viên Hỗ Trợ (Tiếng Việt)
                  </h4>
                  <p className="text-[11px] text-amber-800 font-medium">
                    Giải thích ý nghĩa câu nói vừa rồi của thầy & hướng dẫn cách tự trả lời bằng tiếng Anh
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  setShowTeacherHelpPanel(false);
                }}
                className="text-amber-800 hover:text-amber-950 font-bold text-xs bg-amber-200/80 hover:bg-amber-300 px-3 py-1.5 rounded-xl transition-all cursor-pointer"
              >
                ✕ Đóng
              </button>
            </div>

            {/* Context cards for student and teacher sentences */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {lastTeacherSpokenSentence && (
                <div className="bg-amber-100/90 rounded-xl p-3 border border-amber-300/80 text-xs sm:text-sm text-amber-950">
                  <span className="font-black text-amber-900 text-xs block mb-1">
                    🗣️ Câu AI Teacher vừa hỏi:
                  </span>
                  <p className="font-bold italic text-slate-900">"{lastTeacherSpokenSentence}"</p>
                </div>
              )}

              {lastStudentSpokenSentence && (
                <div className="bg-emerald-100/90 rounded-xl p-3 border border-emerald-300/80 text-xs sm:text-sm text-emerald-950">
                  <span className="font-black text-emerald-900 text-xs block mb-1">
                    🎙️ Câu em vừa nói:
                  </span>
                  <p className="font-bold italic text-slate-900">"{lastStudentSpokenSentence}"</p>
                </div>
              )}
            </div>

            {isRequestingTeacherHelp ? (
              <div className="flex items-center gap-2.5 text-xs sm:text-sm text-amber-900 font-bold py-4 justify-center bg-white/70 rounded-xl border border-amber-200">
                <Loader2 className="w-5 h-5 animate-spin text-amber-600" />
                <span>Thầy đang chuẩn bị giải thích và gợi ý câu trả lời cho bạn...</span>
              </div>
            ) : (
              teacherHelpContent && (
                <div className="space-y-3">
                  <div className="bg-white/95 p-4 rounded-xl border border-amber-200 text-xs sm:text-sm leading-relaxed whitespace-pre-line font-medium text-slate-800 shadow-xs">
                    {teacherHelpContent}
                  </div>

                  {/* Continue Button */}
                  <div className="flex justify-end pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        sounds.playSuccess();
                        setShowTeacherHelpPanel(false);
                      }}
                      className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-xl font-black text-xs sm:text-sm shadow-md border-b-2 border-emerald-800 transition-all active:scale-95 cursor-pointer"
                    >
                      <span>👉 Em hiểu rồi – Tiếp tục</span>
                    </button>
                  </div>
                </div>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
};
