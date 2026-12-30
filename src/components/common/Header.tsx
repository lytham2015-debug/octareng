import React, { useState, useEffect } from 'react';
import { UserProfile } from '../../types';
import { Flame, Heart, Coins, Award, Download, FileSpreadsheet, User, Clock, Menu } from 'lucide-react';
import { GoogleSheetsService } from '../../services/GoogleSheetsService';
import { sounds } from '../../utils/soundEffects';
import { InstallAppModal } from './InstallAppModal';
import octarengLogo from '../../assets/images/octareng_logo_1787738286706.jpg';

interface HeaderProps {
  user: UserProfile;
  onOpenProfile: () => void;
  onOpenHome?: () => void;
  onOpenGasModal: () => void;
  onOpenHeartModal: () => void;
  onToggleMobileMenu?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  onOpenProfile,
  onOpenHome,
  onOpenGasModal,
  onOpenHeartModal,
  onToggleMobileMenu
}) => {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isPwaInstalled, setIsPwaInstalled] = useState(false);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState<Date>(new Date());
  const gasUrl = GoogleSheetsService.getGasUrl();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const timeStr = `${String(currentTime.getHours()).padStart(2, '0')}:${String(currentTime.getMinutes()).padStart(2, '0')}`;

  useEffect(() => {
    const handleBeforeInstall = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);

    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsPwaInstalled(true);
    }

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  const handleInstallPwa = async () => {
    sounds.playClick();
    if (deferredPrompt) {
      try {
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
          setIsPwaInstalled(true);
          setDeferredPrompt(null);
          return;
        }
      } catch (e) {
        console.log('Direct install error, opening modal guide:', e);
      }
    }
    // Open install modal with step-by-step instructions for Android & iOS
    setIsInstallModalOpen(true);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-2 border-pink-100 px-4 py-2.5 shadow-xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Logo & App Name (with Top-Left Menu button on mobile) */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          {/* ☰ Top-Left Mobile Menu Button */}
          {onToggleMobileMenu && (
            <button
              type="button"
              onClick={() => {
                sounds.playClick();
                onToggleMobileMenu();
              }}
              className="md:hidden flex items-center gap-1 bg-gradient-to-r from-pink-500 via-rose-500 to-indigo-600 text-white px-2.5 py-1.5 rounded-xl shadow-md shadow-pink-500/25 border-2 border-white/90 active:scale-95 transition-all cursor-pointer font-black text-xs shrink-0 hover:brightness-105"
              title="Mở Menu điều hướng"
            >
              <Menu className="w-4 h-4" />
              <span className="text-[11px] font-black">Menu</span>
            </button>
          )}

          <div 
            onClick={() => { 
              sounds.playClick(); 
              if (onOpenHome) onOpenHome();
              else onOpenProfile(); 
            }}
            className="flex items-center gap-2 sm:gap-2.5 cursor-pointer hover:opacity-95 transition-all group"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl overflow-hidden shadow-md shadow-pink-200 border-2 border-pink-400 group-hover:scale-105 transition-transform bg-pink-100 flex items-center justify-center shrink-0">
              <img 
                src={octarengLogo} 
                alt="OctarEng Mascot Logo" 
                className="w-full h-full object-cover" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="hidden sm:block">
              <h1 className="font-black text-base sm:text-lg tracking-tight text-slate-900 leading-none">
                Octar<span className="text-pink-600 bg-gradient-to-r from-pink-600 via-rose-600 to-purple-600 bg-clip-text text-transparent">Eng</span>
              </h1>
              <p className="text-[9.5px] sm:text-[10px] text-pink-700/80 font-extrabold tracking-wide">Tạm biệt nỗi sợ Tiếng Anh: Tự tin luyện nói và hành trình chinh phục Tiếng Anh lớp 8</p>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="flex items-center gap-1.5 sm:gap-2.5">
          
          {/* Live Real-time Clock */}
          <div className="hidden sm:flex items-center gap-1 bg-slate-900 text-amber-300 px-2.5 py-1 rounded-xl border border-slate-800 font-mono font-black text-xs shadow-xs" title="Thời gian thực hiện tại">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>{timeStr}</span>
          </div>

          {/* Streak */}
          <div className="flex items-center gap-1.5 bg-gradient-to-b from-amber-50 to-orange-50/80 text-amber-900 px-2.5 py-1 rounded-xl border border-amber-200/80 font-black text-xs sm:text-sm shadow-xs">
            <Flame className="w-4 h-4 text-orange-500 fill-orange-500 animate-pulse shrink-0" />
            <span>{user.streak}</span>
          </div>

          {/* Coins */}
          <div className="flex items-center gap-1.5 bg-gradient-to-b from-yellow-50 to-amber-50/80 text-amber-900 px-2.5 py-1 rounded-xl border border-yellow-200/80 font-black text-xs sm:text-sm shadow-xs">
            <Coins className="w-4 h-4 text-amber-500 fill-amber-400 shrink-0" />
            <span>{user.coins}</span>
          </div>

          {/* Hearts */}
          <button 
            onClick={() => { sounds.playClick(); onOpenHeartModal(); }}
            className="flex items-center gap-1.5 bg-gradient-to-b from-rose-50 to-pink-50 text-rose-600 px-2.5 py-1 rounded-xl border border-rose-200 font-black text-xs sm:text-sm hover:bg-rose-100 transition-all hover:scale-105 active:scale-95 shadow-xs"
          >
            <Heart className={`w-4 h-4 text-rose-500 shrink-0 ${user.hearts > 0 ? 'fill-rose-500' : ''}`} />
            <span>{user.hearts}</span>
          </button>

          {/* Level */}
          <div className="hidden md:flex items-center gap-1.5 bg-gradient-to-b from-emerald-50 to-teal-50/80 text-emerald-800 px-2.5 py-1 rounded-xl border border-emerald-200/80 font-black text-xs sm:text-sm shadow-xs">
            <Award className="w-4 h-4 text-emerald-600 shrink-0" />
            <span>Lv.{user.level}</span>
          </div>

          {/* Google Sheets Sync Button */}
          <button
            onClick={() => { sounds.playClick(); onOpenGasModal(); }}
            title={gasUrl ? "Đã kết nối Google Sheets" : "Chưa kết nối Google Sheets"}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-xl font-black text-xs border transition-all hover:scale-105 active:scale-95 shadow-xs ${
              gasUrl 
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100' 
                : 'bg-pink-50 text-pink-700 border-pink-200 hover:bg-pink-100'
            }`}
          >
            <FileSpreadsheet className={`w-4 h-4 shrink-0 ${gasUrl ? 'text-emerald-600' : 'text-pink-500'}`} />
            <span className="hidden lg:inline">{gasUrl ? 'Sheets OK' : 'Sheets'}</span>
          </button>

          {/* PWA Install Button */}
          {!isPwaInstalled && (
            <button
              onClick={handleInstallPwa}
              className="flex items-center gap-1 bg-pink-50 text-pink-700 px-2.5 py-1 rounded-xl border border-pink-200 font-black text-xs hover:bg-pink-100 hover:scale-105 active:scale-95 transition-all shadow-xs"
              title="Cài đặt OctarEng về điện thoại / máy tính"
            >
              <Download className="w-3.5 h-3.5 shrink-0 text-pink-600" />
              <span>Tải App</span>
            </button>
          )}

          {/* Avatar Profile Button */}
          <button
            onClick={() => { sounds.playClick(); onOpenProfile(); }}
            className={`w-9 h-9 rounded-2xl bg-gradient-to-br from-pink-100 to-rose-100 flex items-center justify-center text-lg hover:scale-110 active:scale-95 transition-transform shadow-xs relative ${
              user.activeFrame === 'avatar_frame_special'
                ? 'border-2 border-amber-400 ring-2 ring-yellow-300 ring-offset-1 ring-offset-white shadow-amber-200'
                : 'border-2 border-pink-300'
            }`}
            title={user.activeTitle ? `${user.fullName} (${user.activeTitle})` : user.fullName}
          >
            {user.avatar || <User className="w-5 h-5 text-pink-600" />}
            {user.activeFrame === 'avatar_frame_special' && (
              <span className="absolute -top-1.5 -right-1 text-[10px] leading-none">👑</span>
            )}
          </button>

        </div>

      </div>

      {/* PWA Install Modal */}
      <InstallAppModal
        isOpen={isInstallModalOpen}
        onClose={() => setIsInstallModalOpen(false)}
        deferredPrompt={deferredPrompt}
        onInstalled={() => setIsPwaInstalled(true)}
      />
    </header>
  );
};
