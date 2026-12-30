import React, { useEffect, useMemo } from 'react';
import { Bell, Flame, Sparkles, X, ArrowRight } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';
import { getDailyReminderMessage } from '../../utils/reminderHelper';

interface StudyReminderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onStartStudy: () => void;
  streakCount?: number;
}

export const StudyReminderModal: React.FC<StudyReminderModalProps> = ({
  isOpen,
  onClose,
  onStartStudy,
  streakCount = 1
}) => {
  const dailyReminder = useMemo(() => getDailyReminderMessage(), [isOpen]);

  useEffect(() => {
    if (isOpen) {
      sounds.playReminder();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white w-full max-w-md rounded-3xl p-6 shadow-2xl border-4 border-amber-400 relative overflow-hidden transform transition-all scale-100">
        
        {/* Background decorative glow */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-200 rounded-full blur-2xl opacity-50 pointer-events-none" />
        <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-indigo-200 rounded-full blur-2xl opacity-50 pointer-events-none" />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Mascot / Icon Badge */}
        <div className="flex flex-col items-center text-center space-y-4 pt-2">
          <div className="relative">
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-amber-100 to-amber-200 border-4 border-amber-400 flex items-center justify-center shadow-lg transform -rotate-3 animate-bounce">
              <span className="text-4xl select-none">{dailyReminder.emoji || '🔔'}</span>
            </div>
            <div className="absolute -bottom-1 -right-1 bg-rose-500 text-white rounded-full p-1.5 shadow-md border-2 border-white">
              <Sparkles className="w-4 h-4" />
            </div>
          </div>

          <div>
            <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-100 text-amber-800 text-xs font-black rounded-full mb-2">
              <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span>Chuỗi 🔥 {streakCount} ngày</span>
            </span>
            <h3 className="text-xl font-extrabold text-slate-900 leading-snug">
              {dailyReminder.title}
            </h3>
            <p className="text-sm font-bold text-amber-700 bg-amber-50 border border-amber-200/80 rounded-2xl p-3 mt-3 px-4 shadow-xs leading-relaxed">
              "{dailyReminder.quote}"
            </p>
            <p className="text-xs font-semibold text-slate-500 mt-2">
              Chỉ 3–5 phút hoàn thành 1 bài học để giữ vững chuỗi Streak và nạp thêm điểm thưởng! ✨
            </p>
          </div>

          {/* Action Buttons */}
          <div className="w-full pt-2 space-y-2.5">
            <button
              type="button"
              onClick={() => {
                sounds.playClick();
                onStartStudy();
              }}
              className="w-full py-3.5 px-6 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-amber-500/25 border-b-4 border-orange-700 active:translate-y-0.5 transition-all flex items-center justify-center gap-2"
            >
              <span>Vào học ngay 🚀</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                sounds.playClick();
                onClose();
              }}
              className="w-full py-2.5 px-4 text-xs font-bold text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors"
            >
              Để sau
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
