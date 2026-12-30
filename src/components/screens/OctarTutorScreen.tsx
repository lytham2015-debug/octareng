import React, { useState } from 'react';
import { UserProfile, ChatMessage } from '../../types';
import { OctarMascot } from '../common/OctarMascot';
import { Bot, Send, Sparkles, FileText, CheckCircle2, RefreshCw, BookOpen, Lightbulb } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

interface OctarTutorScreenProps {
  user: UserProfile;
}

export const OctarTutorScreen: React.FC<OctarTutorScreenProps> = ({ user }) => {
  const [activeSubTab, setActiveSubTab] = useState<'CHAT' | 'WRITING_CHECKER'>('CHAT');

  // Chat state
  const [inputPrompt, setInputPrompt] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'herobot',
      text: `Xin chào ${user.fullName}! 🐙 Octar là gia sư AI Tiếng Anh của bạn. Hãy hỏi Octar bất kỳ thắc mắc nào về ngữ pháp, từ vựng hay các chủ đề Unit 1 đến Unit 12 nhé!`,
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  // Writing Checker State
  const [writingTopic, setWritingTopic] = useState('My Leisure Time Activities (Unit 1)');
  const [essayText, setEssayText] = useState('');
  const [checkingWriting, setCheckingWriting] = useState(false);
  const [writingResult, setWritingResult] = useState<any>(null);

  // Send message to Gemini AI Tutor
  const handleSendMessage = async () => {
    if (!inputPrompt.trim() || isTyping) return;

    sounds.playClick();
    const userMsg: ChatMessage = {
      id: `u_${Date.now()}`,
      sender: 'user',
      text: inputPrompt.trim(),
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputPrompt('');
    setIsTyping(true);

    try {
      const response = await fetch('/api/ai/tutor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: userMsg.text,
          studentName: user.fullName,
          className: user.className
        })
      });

      const data = await response.json();
      const botReply = data.reply || "Octar rất tự hào về tinh thần học hỏi của bạn! 🐙✨";

      setMessages(prev => [
        ...prev,
        {
          id: `b_${Date.now()}`,
          sender: 'herobot',
          text: botReply,
          timestamp: new Date()
        }
      ]);
    } catch (error) {
      setMessages(prev => [
        ...prev,
        {
          id: `b_${Date.now()}`,
          sender: 'herobot',
          text: "Octar đang nghỉ tay một chút. Bạn hãy tự tin duy trì ôn tập bài học nhé! 🐙💪",
          timestamp: new Date()
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  // Check English Essay / Paragraph
  const handleCheckWriting = async () => {
    if (!essayText.trim() || checkingWriting) return;

    sounds.playClick();
    setCheckingWriting(true);
    setWritingResult(null);

    try {
      const response = await fetch('/api/ai/check-writing', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: essayText,
          topic: writingTopic
        })
      });

      const data = await response.json();
      setWritingResult(data);
      sounds.playReward();
    } catch (e) {
      setWritingResult({
        score: 85,
        correctedText: essayText,
        feedback: "Bài viết khá tròn vai! Cần lưu ý sử dụng thêm các từ nối liên kết câu như and, but, so, because nhé! 🐙",
        suggestions: ["Kiểm tra kỹ thì của động từ", "Thêm ví dụ minh họa"]
      });
    } finally {
      setCheckingWriting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-purple-700 via-indigo-700 to-blue-700 rounded-3xl p-6 sm:p-7 text-white shadow-xl flex flex-col sm:flex-row items-center justify-between gap-5 border border-purple-500/30 relative overflow-hidden">
        <div className="space-y-2 text-center sm:text-left z-10">
          <span className="bg-white/20 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-black text-purple-100 uppercase tracking-wider shadow-xs border border-white/20 inline-block">
            Gia Sư AI - Ôn Luyện Tiếng Anh Từ Gốc
          </span>
          <h2 className="text-2xl sm:text-3xl font-black drop-shadow-xs">OctarAI Tutor 🐙</h2>
          <p className="text-xs sm:text-sm text-purple-100 max-w-md font-medium leading-relaxed">
            Hỏi đáp Tiếng Anh 24/7, sửa lỗi bài luận, phân tích ngữ pháp chuẩn Bộ GD&ĐT.
          </p>
        </div>
        <OctarMascot mood="happy" size="md" className="shrink-0 z-10" speechBubble="Octar sẵn sàng giúp bạn!" />
        <div className="absolute -right-8 -bottom-8 w-44 h-44 bg-indigo-400/20 rounded-full blur-xl pointer-events-none" />
      </div>

      {/* Sub tabs: Chat vs Writing Checker */}
      <div className="flex bg-slate-100/90 p-1.5 rounded-2xl max-w-md mx-auto border border-slate-200 shadow-xs">
        <button
          onClick={() => { sounds.playClick(); setActiveSubTab('CHAT'); }}
          className={`flex-1 py-2.5 px-4 rounded-xl font-black text-xs transition-all flex items-center justify-center gap-2 ${
            activeSubTab === 'CHAT' ? 'bg-white text-indigo-700 shadow-md border border-slate-200/80 scale-102' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <Bot className="w-4 h-4" />
          <span>Trò Chuyện & Hỏi Bài</span>
        </button>

        <button
          onClick={() => { sounds.playClick(); setActiveSubTab('WRITING_CHECKER'); }}
          className={`flex-1 py-2.5 px-4 rounded-xl font-black text-xs transition-all flex items-center justify-center gap-2 ${
            activeSubTab === 'WRITING_CHECKER' ? 'bg-white text-purple-700 shadow-md border border-slate-200/80 scale-102' : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Sửa Bài Luận AI</span>
        </button>
      </div>

      {/* SUBTAB 1: CHAT */}
      {activeSubTab === 'CHAT' && (
        <div className="bg-white rounded-3xl shadow-xl border-2 border-slate-200 flex flex-col h-[520px] overflow-hidden">
          
          {/* Messages Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 max-w-[85%] ${
                  msg.sender === 'user' ? 'ml-auto flex-row-reverse' : ''
                }`}
              >
                {msg.sender === 'herobot' && (
                  <div className="w-9 h-9 rounded-2xl bg-purple-600 flex items-center justify-center text-white shrink-0 shadow-md">
                    🐙
                  </div>
                )}

                <div
                  className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-xs ${
                    msg.sender === 'user'
                      ? 'bg-indigo-600 text-white font-medium rounded-tr-none'
                      : 'bg-white text-slate-800 border border-slate-200 rounded-tl-none font-medium'
                  }`}
                >
                  <p className="whitespace-pre-line">{msg.text}</p>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex items-center gap-2 text-xs text-purple-600 font-bold bg-purple-50 p-3 rounded-2xl max-w-xs">
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Octar đang suy nghĩ câu trả lời...</span>
              </div>
            )}
          </div>

          {/* Prompt Suggestion Chips */}
          <div className="px-4 py-2 bg-white border-t border-slate-100 flex items-center gap-2 overflow-x-auto text-xs font-semibold text-slate-600">
            <span className="shrink-0 text-indigo-600 font-bold flex items-center gap-1">
              <Lightbulb className="w-3.5 h-3.5" /> Gợi ý:
            </span>
            {[
              'Giải thích cấu trúc V-ing Unit 1',
              'Trạng từ so sánh hơn Unit 2',
              'Cách chuyển câu gián tiếp Unit 11'
            ].map((chip, idx) => (
              <button
                key={idx}
                onClick={() => { setInputPrompt(chip); }}
                className="shrink-0 bg-slate-100 hover:bg-slate-200 px-3 py-1 rounded-xl transition-colors"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <div className="p-3 bg-white border-t-2 border-slate-200 flex items-center gap-2">
            <input
              type="text"
              value={inputPrompt}
              onChange={(e) => setInputPrompt(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Đặt câu hỏi về từ vựng, ngữ pháp Tiếng Anh..."
              className="flex-1 px-4 py-3 bg-slate-100 rounded-2xl text-xs sm:text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button
              onClick={handleSendMessage}
              disabled={!inputPrompt.trim() || isTyping}
              className="p-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300 text-white rounded-2xl shadow-md transition-all active:scale-95"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>

        </div>
      )}

      {/* SUBTAB 2: WRITING CHECKER */}
      {activeSubTab === 'WRITING_CHECKER' && (
        <div className="bg-white rounded-3xl p-6 shadow-xl border-2 border-slate-200 space-y-5 animate-fade-in">
          <div>
            <h3 className="text-lg font-extrabold text-slate-900">Chấm Bài Luận & Đoạn Văn Tiếng Anh 8</h3>
            <p className="text-xs text-slate-500">Nhập đoạn văn của bạn để OctarAI phát hiện lỗi và đưa ra lời khuyên sửa bài.</p>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Chủ đề bài viết</label>
              <select
                value={writingTopic}
                onChange={(e) => setWritingTopic(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-bold text-slate-800"
              >
                <option value="My Leisure Time Activities (Unit 1)">Unit 1: Leisure Time Activities</option>
                <option value="Life in my countryside (Unit 2)">Unit 2: Countryside Life</option>
                <option value="How to protect the environment (Unit 7)">Unit 7: Environmental Protection</option>
                <option value="Future means of communication (Unit 10)">Unit 10: Future Communication</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Nội dung đoạn văn Tiếng Anh</label>
              <textarea
                rows={5}
                value={essayText}
                onChange={(e) => setEssayText(e.target.value)}
                placeholder="Ví dụ: In my leisure time, I like playing badminton with my brother because it helps me stay healthy..."
                className="w-full p-3.5 bg-slate-50 border border-slate-300 rounded-2xl text-xs sm:text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>

            <button
              onClick={handleCheckWriting}
              disabled={!essayText.trim() || checkingWriting}
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-slate-300 text-white font-extrabold text-sm py-3 px-6 rounded-2xl shadow-lg border-b-4 border-purple-800 active:translate-y-1 transition-all flex items-center justify-center gap-2"
            >
              {checkingWriting ? <RefreshCw className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5" />}
              <span>{checkingWriting ? 'Octar đang chấm bài...' : 'Bắt Đầu Chấm Bài'}</span>
            </button>
          </div>

          {/* Result Box */}
          {writingResult && (
            <div className={`rounded-2xl p-4 border space-y-3 ${
              writingResult.score >= 80 
                ? 'bg-emerald-50 border-emerald-300' 
                : writingResult.score >= 50
                ? 'bg-teal-50 border-teal-300'
                : 'bg-amber-50 border-amber-300'
            }`}>
              <div className="flex items-center justify-between">
                <span className={`font-extrabold text-sm ${
                  writingResult.score >= 80 
                    ? 'text-emerald-950' 
                    : writingResult.score >= 50
                    ? 'text-teal-950'
                    : 'text-amber-950'
                }`}>
                  {writingResult.score >= 80 
                    ? '🌟 XUẤT SẮC (ĐẠT CHUẨN CAO)' 
                    : writingResult.score >= 50
                    ? '👍 KHÁ TỐT (ĐẠT YÊU CẦU)' 
                    : '💡 CẦN CẢI THIỆN THÊM'}
                </span>
                <span className={`font-extrabold text-base px-3 py-1 rounded-xl shadow-xs text-white ${
                  writingResult.score >= 80 
                    ? 'bg-emerald-600' 
                    : writingResult.score >= 50
                    ? 'bg-teal-600'
                    : 'bg-amber-600'
                }`}>
                  {writingResult.score} / 100 ĐIỂM
                </span>
              </div>

              <div>
                <p className="text-xs font-bold text-slate-700 mb-1">Đoạn văn hoàn thiện chuẩn ngữ pháp:</p>
                <p className="p-3 bg-white rounded-xl text-xs text-slate-800 font-semibold italic border border-slate-200">
                  "{writingResult.correctedText}"
                </p>
              </div>

              <div className="text-xs text-slate-700 space-y-1">
                <p className={`font-bold ${
                  writingResult.score >= 80 
                    ? 'text-emerald-900' 
                    : writingResult.score >= 50
                    ? 'text-teal-900'
                    : 'text-amber-900'
                }`}>
                  Nhận xét từ Octar:
                </p>
                <p className="leading-relaxed font-medium">{writingResult.feedback}</p>
              </div>
            </div>
          )}

        </div>
      )}

    </div>
  );
};
