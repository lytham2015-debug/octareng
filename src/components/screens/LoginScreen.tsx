import React, { useState } from 'react';
import { UserProfile } from '../../types';
import { UserService } from '../../services/UserService';
import { authError } from '../../services/FirebaseService';
import { Mail, Lock, ArrowRight, ArrowLeft, KeyRound, Loader2, GraduationCap, ShieldCheck } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';
import octarengLogo from '../../assets/images/octareng_logo_1787738286706.jpg';

interface LoginScreenProps {
  onSuccess: (user: UserProfile) => void;
  onBack: () => void;
  onRegister?: () => void;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({
  onSuccess,
  onBack, onRegister
}) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [studentClass, setStudentClass] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [notice, setNotice] = useState('');
  const [pendingAction, setPendingAction] = useState<'email' | 'google' | 'reset' | null>(null);
  const isSubmitting = pendingAction !== null;

  const validateEmail = (emailStr: string) => {
    const clean = emailStr.trim().toLowerCase();
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    sounds.playClick();
    setErrorMsg('');
    setNotice('');

    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password;
    const cleanClass = studentClass.trim();

    if (!cleanEmail || !cleanPassword) {
      return setErrorMsg('Vui lòng nhập đầy đủ Gmail và Mật khẩu.');
    }

    if (!validateEmail(cleanEmail)) {
      return setErrorMsg('Vui lòng nhập đúng địa chỉ email.');
    }

    setPendingAction('email');

    try {
      const result = await UserService.authenticateStudent(cleanEmail, cleanPassword, cleanClass);

      if (!result.success || !result.user) {
        sounds.playWrong();
        setErrorMsg(result.message || 'Mật khẩu không đúng, vui lòng nhập lại.');
        setPendingAction(null);
        return;
      }

      sounds.playCorrect();
      setPendingAction(null);
      onSuccess(result.user);
    } catch (err: any) {
      console.error('Login error:', err);
      sounds.playWrong();
      setErrorMsg(authError(err));
      setPendingAction(null);
    }
  };

  const handleForgotPassword = async () => {
    if (isSubmitting) return;
    setErrorMsg(''); setNotice('');
    if (!validateEmail(email)) { setErrorMsg('Nhập địa chỉ email để nhận liên kết đặt lại mật khẩu.'); return; }
    setPendingAction('reset');
    try {
      await UserService.resetPassword(email);
      setNotice('Nếu email này có tài khoản, liên kết đặt lại mật khẩu sẽ được gửi đến email.');
    } catch (error) {
      if ((error as {code?: string})?.code === 'auth/user-not-found') setNotice('Nếu email này có tài khoản, liên kết đặt lại mật khẩu sẽ được gửi đến email.');
      else setErrorMsg(authError(error));
    } finally { setPendingAction(null); }
  };

  const handleGoogle = async () => {
    if (isSubmitting) return;
    sounds.playClick();
    setErrorMsg(''); setNotice(''); setPendingAction('google');
    try {
      const result = await UserService.authenticateGoogle(studentClass.trim());
      if (result.success && result.user) {
        sounds.playCorrect();
        onSuccess(result.user);
      }
      else setErrorMsg(result.message);
    } catch (error) { setErrorMsg(authError(error)); }
    finally { setPendingAction(null); }
  };

  return (
    <section aria-labelledby="octar-login-title" className="w-full max-w-[460px] mx-auto rounded-[28px] border-2 border-pink-200/80 bg-white shadow-xl shadow-pink-200/60 overflow-hidden animate-fade-in">
      {/* A compact hero in the same pink and purple palette as the learning screens. */}
      <div className="relative overflow-hidden bg-gradient-to-br from-pink-50 via-rose-50 to-violet-100 px-5 sm:px-7 pt-4 pb-5 border-b border-pink-100">
        <div className="absolute -right-10 -top-12 w-48 h-48 rounded-full bg-pink-200/40 pointer-events-none" aria-hidden="true" />
        <div className="absolute -left-10 -bottom-14 w-44 h-44 rounded-full bg-violet-200/30 pointer-events-none" aria-hidden="true" />
        <button
          type="button"
          disabled={isSubmitting}
          onClick={() => { sounds.playClick(); onBack(); }}
          className="relative inline-flex items-center gap-1.5 rounded-xl bg-white/80 border border-pink-200 px-3 py-2 text-xs font-extrabold text-pink-800 hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 disabled:opacity-50"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>
        <div className="relative flex flex-col items-center gap-2 text-center pt-1">
          <div className="w-[76px] h-[76px] rounded-[24px] border-2 border-pink-300 p-0.5 overflow-hidden bg-white shadow-md shadow-pink-200">
            <img src={octarengLogo} alt="OctarEng" className="w-full h-full object-cover rounded-[20px]" />
          </div>
          <h2 id="octar-login-title" className="text-2xl sm:text-[28px] leading-tight font-extrabold tracking-tight text-violet-950">Welcome Back</h2>
          <p className="text-sm font-medium text-slate-600">Học tiếng Anh cùng OctarEng mỗi ngày!</p>
        </div>
      </div>

      <div className="px-5 sm:px-7 pt-5 pb-6 space-y-4">
        {notice && <div role="status" className="p-3 bg-emerald-50 text-emerald-800 rounded-xl text-xs font-bold">{notice}</div>}
        {errorMsg && <div role="alert" className="p-3.5 bg-rose-50 text-rose-900 rounded-2xl text-xs font-bold border border-rose-200 leading-relaxed">{errorMsg}</div>}

        {/* Google signs in directly using the existing Firebase provider; no imitation credential form. */}
        <div className="rounded-2xl border border-pink-200 bg-gradient-to-br from-[#fff4f8] to-violet-50 p-4 space-y-3">
          <div>
            <label htmlFor="octar-google-class" className="block text-xs font-extrabold text-violet-950 mb-1.5">Lớp <span className="font-medium text-slate-500">(không bắt buộc)</span></label>
            <div className="relative">
              <GraduationCap aria-hidden="true" className="w-4 h-4 text-pink-600 absolute left-3.5 top-3.5" />
              <input id="octar-google-class" type="text" autoComplete="off" disabled={isSubmitting} value={studentClass}
                onChange={(e) => setStudentClass(e.target.value)} placeholder="Ví dụ: 8A1"
                className="w-full pl-10 pr-3 py-3 bg-white border border-pink-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500 disabled:opacity-60" />
            </div>
          </div>
          <button type="button" onClick={handleGoogle} disabled={isSubmitting}
            aria-busy={pendingAction === 'google'}
            className="group w-full min-h-[52px] px-3 py-3 bg-white border-2 border-pink-200 rounded-[16px] text-violet-950 font-extrabold text-sm flex items-center justify-center gap-2.5 shadow-sm shadow-pink-100 hover:bg-pink-50 hover:border-pink-400 active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 transition-all disabled:opacity-60 disabled:cursor-not-allowed">
            {pendingAction === 'google' ? <Loader2 aria-hidden="true" className="w-5 h-5 animate-spin text-violet-600" /> : <span aria-hidden="true" className="text-blue-600 text-[21px] font-bold leading-none">G</span>}
            <span>{pendingAction === 'google' ? 'Đang kết nối Google…' : 'Tiếp tục với Google'}</span>
            {pendingAction !== 'google' && <ArrowRight aria-hidden="true" className="w-4 h-4 text-pink-500 transition-transform group-hover:translate-x-0.5" />}
          </button>
          <p className="flex items-center justify-center gap-1.5 text-[11px] leading-snug font-medium text-slate-600 text-center">
            <ShieldCheck aria-hidden="true" className="w-4 h-4 text-violet-600 shrink-0" />
            Xác thực qua Google, không nhập mật khẩu tại OctarEng.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="h-px bg-pink-100 flex-1" />
          <span className="text-xs font-medium text-slate-500">hoặc đăng nhập bằng email</span>
          <div className="h-px bg-pink-100 flex-1" />
        </div>

        <form onSubmit={handleLogin} className="space-y-3">
          <div>
            <label htmlFor="octar-login-email" className="block text-xs font-extrabold text-violet-950 mb-1.5">Gmail / Email Address</label>
            <div className="relative">
              <Mail aria-hidden="true" className="w-4 h-4 text-pink-600 absolute left-3.5 top-3.5" />
              <input id="octar-login-email" type="email" autoComplete="email" required disabled={isSubmitting} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="student@example.com"
                className="w-full pl-10 pr-4 py-3 bg-[#fffafd] border border-pink-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500 disabled:opacity-60" />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <label htmlFor="octar-login-password" className="text-xs font-extrabold text-violet-950">Password / Mật khẩu</label>
              <button type="button" disabled={isSubmitting} onClick={handleForgotPassword}
                className="text-[11px] font-extrabold text-violet-700 hover:underline inline-flex items-center gap-1 disabled:opacity-50">
                {pendingAction === 'reset' ? <Loader2 className="w-3 h-3 animate-spin" /> : <KeyRound className="w-3 h-3" />}
                <span>Forgot Password</span>
              </button>
            </div>
            <div className="relative">
              <Lock aria-hidden="true" className="w-4 h-4 text-pink-600 absolute left-3.5 top-3.5" />
              <input id="octar-login-password" type="password" autoComplete="current-password" required disabled={isSubmitting} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-[#fffafd] border border-pink-200 rounded-xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-violet-500 disabled:opacity-60" />
            </div>
          </div>

          <button type="submit" disabled={isSubmitting} aria-busy={pendingAction === 'email'}
            className="w-full bg-gradient-to-r from-pink-600 to-violet-700 hover:from-pink-700 hover:to-violet-800 text-white font-extrabold text-sm py-3.5 rounded-2xl shadow-md shadow-pink-200 border-b-4 border-violet-900/50 active:translate-y-0.5 transition-all flex items-center justify-center gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 disabled:opacity-60 disabled:cursor-not-allowed">
            {pendingAction === 'email' ? <><Loader2 className="w-4 h-4 animate-spin" /><span>Signing in...</span></> : <><span>Login</span><ArrowRight className="w-4 h-4" /></>}
          </button>
        </form>

        {onRegister && <p className="text-center text-xs text-slate-600">Chưa có tài khoản? <button type="button" disabled={isSubmitting} onClick={onRegister} className="font-extrabold text-violet-700 hover:underline disabled:opacity-50">Đăng ký ngay</button></p>}
      </div>
    </section>
  );
};
