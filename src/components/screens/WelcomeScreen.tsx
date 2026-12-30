import React from 'react';
import { OctarMascot } from '../common/OctarMascot';
import { UserPlus, LogIn, Sparkles, ShieldCheck } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

interface WelcomeScreenProps {
  onGoToRegister: () => void;
  onGoToLogin: () => void;
  onClose?: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  onGoToRegister,
  onGoToLogin,
  onClose
}) => {
  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-slate-100 max-w-md w-full mx-auto animate-fade-in text-center space-y-6 relative">
      
      {/* Mascot Hero */}
      <div className="space-y-3 pt-2">
        <OctarMascot mood="happy" size="lg" className="mx-auto" />
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          Chào Mừng Đến Với <span className="text-indigo-600">OctarEng</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-xs mx-auto leading-relaxed">
          Tạm biệt nỗi sợ Tiếng Anh: Tự tin luyện nói và hành trình chinh phục Tiếng Anh lớp 8 cùng chú Bạch Tuộc Octar!
        </p>
      </div>

      {/* Feature Badges */}
      <div className="flex items-center justify-center gap-2 text-[11px] font-bold text-slate-500">
        <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-xl flex items-center gap-1 border border-indigo-100">
          <Sparkles className="w-3.5 h-3.5 text-indigo-500" /> Tự Tin Luyện Nói
        </span>
        <span className="bg-emerald-50 text-emerald-700 px-3 py-1 rounded-xl flex items-center gap-1 border border-emerald-100">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" /> Local Storage
        </span>
      </div>

      {/* Main Buttons */}
      <div className="space-y-3 pt-2">
        <button
          onClick={() => { sounds.playClick(); onGoToRegister(); }}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm py-3.5 rounded-2xl shadow-lg border-b-4 border-indigo-800 active:translate-y-1 transition-all flex items-center justify-center gap-2.5"
        >
          <UserPlus className="w-5 h-5" />
          <span>Register</span>
        </button>

        <button
          onClick={() => { sounds.playClick(); onGoToLogin(); }}
          className="w-full bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-sm py-3.5 rounded-2xl border-2 border-slate-200 active:translate-y-1 transition-all flex items-center justify-center gap-2.5"
        >
          <LogIn className="w-5 h-5 text-indigo-600" />
          <span>Login</span>
        </button>
      </div>

      {onClose && (
        <button
          type="button"
          onClick={() => { sounds.playClick(); onClose(); }}
          className="text-xs font-bold text-slate-400 hover:text-slate-600 underline pt-1"
        >
          Bỏ qua, tiếp tục học với tài khoản Khách
        </button>
      )}

    </div>
  );
};
