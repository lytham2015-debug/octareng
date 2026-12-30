import React, { useState } from 'react';
import { UserProfile } from '../../types';
import { UserService } from '../../services/UserService';
import { User, GraduationCap, Mail, Lock, ArrowRight, ArrowLeft, Loader2 } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';
import octarengLogo from '../../assets/images/octareng_logo_1787738286706.jpg';

interface RegisterScreenProps {
  onSuccess: (user: UserProfile) => void;
  onBack: () => void;
}

export const RegisterScreen: React.FC<RegisterScreenProps> = ({
  onSuccess,
  onBack
}) => {
  const [fullName, setFullName] = useState('');
  const [className, setClassName] = useState('Lớp 8A1');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [avatar, setAvatar] = useState('🚀');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const AVATARS = ['🚀', '🐙', '🦁', '🦊', '🐼', '🦉', '🐯', '🦄'];

  const validateEmail = (emailStr: string) => {
    const clean = emailStr.trim().toLowerCase();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    sounds.playClick();
    setErrorMsg('');

    const trimmedFullName = fullName.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (!trimmedFullName) {
      return setErrorMsg('Vui lòng nhập Họ và Tên học sinh.');
    }

    if (!cleanEmail || !validateEmail(cleanEmail)) {
      return setErrorMsg('Vui lòng nhập đúng địa chỉ email.');
    }

    if (password.length < 6) {
      return setErrorMsg('Mật khẩu phải có ít nhất 6 ký tự.');
    }

    if (password !== confirmPassword) {
      return setErrorMsg('Mật khẩu xác nhận không khớp.');
    }

    setIsSubmitting(true);

    try {
      const result = await UserService.registerNewStudent({
        fullName: trimmedFullName,
        className: className.trim() || 'Lớp 8A1',
        email: cleanEmail,
        avatar: avatar || '🚀',
        password
      });

      if (!result.success || !result.user) {
        sounds.playWrong();
        setErrorMsg(result.message || 'Không thể đăng ký. Hãy kiểm tra thông tin và thử lại.');
        setIsSubmitting(false);
        return;
      }

      sounds.playReward();
      setIsSubmitting(false);
      onSuccess(result.user);
    } catch (err: any) {
      console.error('Registration error:', err);
      sounds.playWrong();
      setErrorMsg('Không thể đăng ký. Hãy kiểm tra thông tin và thử lại.');
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border-2 border-slate-100 max-w-md w-full mx-auto animate-fade-in relative">
      
      {/* Top Header Row with Back Button */}
      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          disabled={isSubmitting}
          onClick={() => { sounds.playClick(); onBack(); }}
          className="flex items-center gap-1.5 text-xs font-extrabold text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3.5 py-2 rounded-xl transition-colors disabled:opacity-50"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>
        <span className="text-xs font-extrabold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-xl">
          Register
        </span>
      </div>

      {/* App Logo & Title */}
      <div className="text-center space-y-2 mb-6">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl overflow-hidden shadow-lg border-2 border-pink-300 mx-auto bg-pink-100">
          <img 
            src={octarengLogo} 
            alt="OctarEng Mascot Logo" 
            className="w-full h-full object-cover" 
            referrerPolicy="no-referrer"
          />
        </div>
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Create Student Account
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Register to save your Grade 8 English progress
          </p>
        </div>
      </div>

      {errorMsg && (
        <div className="mb-4 p-3.5 bg-rose-100 text-rose-900 rounded-2xl text-xs font-bold border border-rose-300 animate-shake flex flex-col gap-1.5 leading-relaxed">
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleRegister} className="space-y-3.5">
        <div>
          <label className="block text-[11px] font-extrabold text-slate-700 uppercase mb-1">
            Full Name
          </label>
          <div className="relative">
            <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              required
              disabled={isSubmitting}
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Nguyen Van A"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-2xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-60"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-extrabold text-slate-700 uppercase mb-1">
            Class
          </label>
          <div className="relative">
            <GraduationCap className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              disabled={isSubmitting}
              value={className}
              onChange={(e) => setClassName(e.target.value)}
              placeholder="Lớp 8A1"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-2xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-60"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-extrabold text-slate-700 uppercase mb-1">
            Gmail / Email
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="email"
              autoComplete="email"
              required
              disabled={isSubmitting}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@gmail.com"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-2xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-60"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-extrabold text-slate-700 uppercase mb-1">
            Password (Min 6 chars)
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="password"
              autoComplete="new-password"
              required
              disabled={isSubmitting}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-2xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-60"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-extrabold text-slate-700 uppercase mb-1">
            Confirm Password
          </label>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="password"
              autoComplete="new-password"
              required
              disabled={isSubmitting}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 rounded-2xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-60"
            />
          </div>
        </div>

        <div>
          <label className="block text-[11px] font-extrabold text-slate-700 uppercase mb-1">
            Select Avatar (Default: 🚀)
          </label>
          <div className="flex items-center gap-2 overflow-x-auto py-1">
            {AVATARS.map((av) => (
              <button
                type="button"
                key={av}
                disabled={isSubmitting}
                onClick={() => setAvatar(av)}
                className={`w-9 h-9 rounded-2xl text-lg flex items-center justify-center shrink-0 transition-all ${
                  avatar === av ? 'bg-indigo-600 border-2 border-indigo-800 scale-105 shadow-md' : 'bg-slate-100 hover:bg-slate-200'
                } disabled:opacity-60`}
              >
                {av}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-2 flex items-center gap-3">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={() => { sounds.playClick(); onBack(); }}
            className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs py-3.5 rounded-2xl border border-slate-300 transition-all text-center flex items-center justify-center gap-1.5 disabled:opacity-50"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-xs py-3.5 rounded-2xl shadow-lg border-b-4 border-indigo-800 active:translate-y-1 transition-all flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Checking...</span>
              </>
            ) : (
              <>
                <span>Register</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};


