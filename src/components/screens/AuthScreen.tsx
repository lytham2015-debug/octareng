import React, { useState } from 'react';
import { UserProfile } from '../../types';
import { WelcomeScreen } from './WelcomeScreen';
import { RegisterScreen } from './RegisterScreen';
import { LoginScreen } from './LoginScreen';
import { X } from 'lucide-react';

interface AuthScreenProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: UserProfile) => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({
  isOpen,
  onClose,
  onLoginSuccess
}) => {
  const [view, setView] = useState<'WELCOME' | 'REGISTER' | 'LOGIN'>('WELCOME');

  if (!isOpen) return null;

  const handleSuccess = (user: UserProfile) => {
    onLoginSuccess(user);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative max-w-md w-full max-h-[90vh] overflow-y-auto">
        
        {/* Close Modal Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 text-slate-400 hover:text-slate-600 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {view === 'WELCOME' && (
          <WelcomeScreen
            onGoToRegister={() => setView('REGISTER')}
            onGoToLogin={() => setView('LOGIN')}
            onClose={onClose}
          />
        )}

        {view === 'REGISTER' && (
          <RegisterScreen
            onSuccess={handleSuccess}
            onBack={() => setView('WELCOME')}
          />
        )}

        {view === 'LOGIN' && (
          <LoginScreen
            onSuccess={handleSuccess}
            onBack={() => setView('WELCOME')}
            onRegister={() => setView('REGISTER')}
          />
        )}

      </div>
    </div>
  );
};
