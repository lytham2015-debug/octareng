import React, { useState } from 'react';
import { UserProfile } from '../../types';
import { UserService } from '../../services/UserService';
import { Mail, Lock, ArrowRight, ArrowLeft, KeyRound, Loader2, GraduationCap } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';
import octarengLogo from '../../assets/images/octareng_logo_1787738286706.jpg';

interface LoginScreenProps {
  onSuccess: (user: UserProfile) => void;
  onBack: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onSuccess,
  onBack
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = (emailStr: string) => {
    const clean = emailStr.trim().toLowerCase();
    return /^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(clean);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    sounds.playClick();
    setErrorMsg('');

    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();
    const cleanClass = studentClass.trim();

    if (!cleanEmail || !cleanPassword) {
      return setErrorMsg('Vui lòng nhập đầy đủ Gmail và Mật khẩu.');
    }

    if (!validateEmail(cleanEmail)) {
      return setErrorMsg('Vui lòng nhập đúng địa chỉ Gmail có dạng @gmail.com.');
    }

    setIsSubmitting(true);

    try {
      const result = await UserService.authenticateStudent(cleanEmail, cleanPassword, cleanClass);

      if (!result.success || !result.user) {
        sounds.playWrong();
        setErrorMsg(result.message || 'Mật khẩu không đúng, vui lòng nhập lại.');
        setIsSubmitting(false);
        return;
      }

      sounds.playCorrect();
      setIsSubmitting(false);
      onSuccess(result.user);
    } catch (err: any) {
      console.error('Login error:', err);
      sounds.playWrong();
      setErrorMsg('Mật khẩu không đúng, vui lòng nhập lại.');
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = () => {
    sounds.playClick();
    alert('Vui lòng nhập đúng mật khẩu đã dùng khi đăng nhập lần đầu tiên.');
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
          OctarEng Auth
        </span>
      </div>

      {/* App Logo & Title: Welcome Back */}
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
            Welcome Back
          </h2>
          <p className="text-xs text-slate-500 font-medium mt-1">
            Sign in to continue your Grade 8 English learning journey
          </p>
        </div>
      </div>

      {errorMsg && (
        <div className="mb-4 p-3.5 bg-rose-100 text-rose-900 rounded-2xl text-xs font-bold border border-rose-300 animate-shake flex flex-col gap-1.5 leading-relaxed">
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleLogin} className="space-y-4">
        {/* 1. Gmail */}
        <div>
          <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1">
            Gmail / Email Address
          </label>
          <div className="relative">
            <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="email"
              required
              disabled={isSubmitting}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@gmail.com"
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-2xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-60"
            />
          </div>
        </div>

        {/* 2. Mật khẩu */}
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className="block text-xs font-extrabold text-slate-700 uppercase">
              Password / Mật khẩu
            </label>
            <button
              type="button"
              disabled={isSubmitting}
              onClick={handleForgotPassword}
              className="text-[11px] font-extrabold text-indigo-600 hover:underline flex items-center gap-1 disabled:opacity-50"
            >
              <KeyRound className="w-3 h-3" />
              <span>Forgot Password</span>
            </button>
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="password"
              required
              disabled={isSubmitting}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-2xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-60"
            />
          </div>
        </div>

        {/* 3. Lớp */}
        <div>
          <label className="block text-xs font-extrabold text-slate-700 uppercase mb-1">
            Lớp
          </label>
          <div className="relative">
            <GraduationCap className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              disabled={isSubmitting}
              value={studentClass}
              onChange={(e) => setStudentClass(e.target.value)}
              placeholder="Nhập lớp của bạn"
              className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-300 rounded-2xl text-xs font-bold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-60"
            />
          </div>
        </div>

        {/* 4. Nút Đăng nhập */}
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
                <span>Signing in...</span>
              </>
            ) : (
              <>
                <span>Login</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

