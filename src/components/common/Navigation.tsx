import React, { useState, useEffect } from 'react';
import { Sparkles, ChevronRight, Menu, X } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';
import octarengLogo from '../../assets/images/octareng_logo_1787738286706.jpg';

export type NavTab = 
  | 'HOME'
  | 'PATH' 
  | 'VOCABULARY' 
  | 'GRAMMAR' 
  | 'LISTENING' 
  | 'SPEAKING' 
  | 'AI_TEACHER' 
  | 'AI_TUTOR' 
  | 'TEST' 
  | 'LEADERBOARD' 
  | 'REWARDS' 
  | 'PROFILE' 
  | 'LOGIN' 
  | 'REGISTER' 
  | 'WELCOME' 
  | 'SETTINGS';

interface NavigationProps {
  currentTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  isDoingExercise?: boolean;
  isMobileOpen?: boolean;
  setIsMobileOpen?: (open: boolean) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ 
  currentTab, 
  onSelectTab, 
  isDoingExercise,
  isMobileOpen: controlledMobileOpen,
  setIsMobileOpen: setControlledMobileOpen 
}) => {
  const [internalMobileOpen, setInternalMobileOpen] = useState(false);
  const isMobileOpen = controlledMobileOpen !== undefined ? controlledMobileOpen : internalMobileOpen;
  const setIsMobileOpen = setControlledMobileOpen || setInternalMobileOpen;

  useEffect(() => {
    const handleToggle = () => {
      setIsMobileOpen(!isMobileOpen);
    };
    window.addEventListener('toggle-mobile-menu', handleToggle);
    return () => window.removeEventListener('toggle-mobile-menu', handleToggle);
  }, [isMobileOpen, setIsMobileOpen]);

  // Navigation items: Trang chủ, Chinh phục Tiếng Anh 8 – 12 Unit, Luyện nói & Trò chuyện với AI, Thành tích, Tiến trình, Hồ sơ, Đổi điểm, Nhắc thời gian học
  const mainNavItems = [
    {
      id: 'HOME' as NavTab,
      key: 'home',
      label: 'Trang chủ',
      emoji: '🏠',
      desc: 'Tổng quan & Truy cập nhanh',
      gradient: 'from-sky-400 via-sky-500 to-blue-600',
      activeGradient: 'from-sky-500 via-blue-600 to-indigo-700',
      borderColor: 'border-blue-700',
      activeBorderColor: 'border-blue-900',
      shadowColor: 'shadow-sky-200/70',
      glowColor: 'ring-sky-300'
    },
    {
      id: 'PATH' as NavTab,
      key: 'conquer_units',
      label: 'Chinh phục Tiếng Anh 8 – 12 Unit',
      emoji: '🗺️',
      desc: 'Lộ trình 12 Unit SGK',
      gradient: 'from-indigo-500 via-violet-600 to-purple-600',
      activeGradient: 'from-indigo-600 via-violet-700 to-purple-800',
      borderColor: 'border-indigo-800',
      activeBorderColor: 'border-indigo-950',
      shadowColor: 'shadow-indigo-200/70',
      glowColor: 'ring-indigo-300'
    },
    {
      id: 'SPEAKING' as NavTab,
      key: 'speaking',
      label: '🎤 Luyện nói',
      emoji: '🎤',
      desc: 'Shadowing & Luyện phát âm',
      gradient: 'from-pink-500 via-rose-500 to-rose-600',
      activeGradient: 'from-pink-600 via-rose-600 to-red-700',
      borderColor: 'border-rose-800',
      activeBorderColor: 'border-rose-950',
      shadowColor: 'shadow-rose-200/70',
      glowColor: 'ring-pink-300'
    },
    {
      id: 'AI_TEACHER' as NavTab,
      key: 'ai_teacher',
      label: '🤖 Trò chuyện với AI',
      emoji: '🤖',
      desc: 'AI Teacher Giao tiếp 1-1',
      gradient: 'from-indigo-600 via-purple-600 to-violet-700',
      activeGradient: 'from-indigo-700 via-purple-700 to-violet-800',
      borderColor: 'border-purple-800',
      activeBorderColor: 'border-purple-950',
      shadowColor: 'shadow-purple-200/70',
      glowColor: 'ring-purple-300'
    },
    {
      id: 'LEADERBOARD' as NavTab,
      key: 'leaderboard',
      label: 'Thành tích',
      emoji: '🏆',
      desc: 'Bảng vàng & Huy chương',
      gradient: 'from-amber-400 via-amber-500 to-orange-500',
      activeGradient: 'from-amber-500 via-orange-600 to-orange-700',
      borderColor: 'border-orange-700',
      activeBorderColor: 'border-orange-900',
      shadowColor: 'shadow-amber-200/70',
      glowColor: 'ring-amber-300'
    },
    {
      id: 'PROFILE' as NavTab,
      key: 'progress',
      label: 'Tiến trình',
      emoji: '📊',
      desc: 'Biểu đồ & Điểm số',
      gradient: 'from-cyan-500 via-teal-500 to-emerald-600',
      activeGradient: 'from-cyan-600 via-teal-600 to-emerald-700',
      borderColor: 'border-teal-800',
      activeBorderColor: 'border-teal-950',
      shadowColor: 'shadow-teal-200/70',
      glowColor: 'ring-cyan-300'
    },
    {
      id: 'PROFILE' as NavTab,
      key: 'profile',
      label: 'Hồ sơ',
      emoji: '👤',
      desc: 'Thông tin cá nhân',
      gradient: 'from-purple-500 via-fuchsia-500 to-pink-600',
      activeGradient: 'from-purple-600 via-fuchsia-600 to-pink-700',
      borderColor: 'border-purple-800',
      activeBorderColor: 'border-purple-950',
      shadowColor: 'shadow-purple-200/70',
      glowColor: 'ring-purple-300'
    },
    {
      id: 'REWARDS' as NavTab,
      key: 'rewards',
      label: 'Đổi điểm',
      emoji: '🎁',
      desc: 'Đổi quà & Vật phẩm',
      gradient: 'from-emerald-500 via-green-500 to-teal-600',
      activeGradient: 'from-emerald-600 via-green-600 to-teal-700',
      borderColor: 'border-emerald-800',
      activeBorderColor: 'border-emerald-950',
      shadowColor: 'shadow-emerald-200/70',
      glowColor: 'ring-emerald-300'
    },
    {
      id: 'SETTINGS' as NavTab,
      key: 'settings',
      label: 'Nhắc thời gian học mỗi ngày',
      emoji: '⏰',
      desc: 'Cài đặt giờ nhắc học',
      gradient: 'from-blue-600 via-indigo-600 to-slate-700',
      activeGradient: 'from-blue-700 via-indigo-700 to-slate-800',
      borderColor: 'border-indigo-900',
      activeBorderColor: 'border-slate-950',
      shadowColor: 'shadow-indigo-200/70',
      glowColor: 'ring-blue-300'
    },
  ];

  const handleTabClick = (tabId: NavTab) => {
    sounds.playClick();
    onSelectTab(tabId);
    // Auto-close on mobile after selecting a menu item
    setIsMobileOpen(false);
  };

  const navContent = (
    <>
      {/* Sidebar Header Title */}
      <div className="px-2.5 py-2 mb-2 flex items-center justify-between bg-gradient-to-r from-pink-500 via-rose-500 to-indigo-600 rounded-2xl p-2.5 shadow-sm border border-pink-300 text-white shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg overflow-hidden border border-white/80 shrink-0 shadow-xs">
            <img 
              src={octarengLogo} 
              alt="OctarEng Mascot" 
              className="w-full h-full object-cover" 
              referrerPolicy="no-referrer"
            />
          </div>
          <span className="font-black text-xs uppercase tracking-wider text-white drop-shadow-xs">
            Menu Điều Hướng
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Sparkles className="w-4 h-4 text-yellow-300 fill-yellow-300 shrink-0" />
          {/* Close button for mobile drawer */}
          <button
            type="button"
            onClick={() => setIsMobileOpen(false)}
            className="md:hidden w-7 h-7 rounded-xl bg-white/20 hover:bg-white/30 active:scale-95 flex items-center justify-center text-white cursor-pointer ml-1"
            title="Đóng menu"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Menu Items List - Floating 3D Cards with Distinct Colors */}
      <div className="space-y-2 sm:space-y-2.5 md:space-y-3 overflow-y-auto pr-1 flex-1 py-1 custom-scrollbar">
        {mainNavItems.map((tab, idx) => {
          const isActive = currentTab === tab.id;
          return (
            <button
              key={`${tab.id}-${tab.key}-${idx}`}
              type="button"
              onClick={() => handleTabClick(tab.id)}
              className={`w-full flex items-center gap-2.5 sm:gap-3 px-2.5 py-2.5 sm:px-3 sm:py-2.5 rounded-2xl font-black text-left relative group transition-all duration-200 cursor-pointer ${
                isActive
                  ? `bg-gradient-to-r ${tab.activeGradient} text-white border-b-4 ${tab.activeBorderColor} ring-2 ${tab.glowColor} ring-offset-2 ring-offset-pink-50 shadow-md sm:shadow-lg ${tab.shadowColor} -translate-y-0.5 scale-[1.02]`
                  : `bg-gradient-to-r ${tab.gradient} hover:brightness-105 text-white border-b-4 ${tab.borderColor} shadow-sm sm:shadow-md ${tab.shadowColor} hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0.5 active:border-b-2`
              }`}
            >
              {/* 3D Top Inner Highlight */}
              <div className="absolute inset-x-2 top-0.5 h-1 bg-white/20 rounded-t-xl pointer-events-none" />

              {/* Cute Icon container */}
              <div className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 text-lg sm:text-xl transition-transform duration-200 border shadow-xs ${
                isActive 
                  ? 'bg-white/30 text-white border-white/50 scale-105 shadow-inner' 
                  : 'bg-white/20 text-white border-white/30 group-hover:bg-white/30 group-hover:scale-110'
              }`}>
                <span className="leading-none select-none drop-shadow-xs">{tab.emoji}</span>
              </div>

              {/* Label & Description */}
              <div className="flex flex-col min-w-0 flex-1 z-10">
                <span className="tracking-tight leading-tight text-xs sm:text-[13.5px] font-black text-white truncate drop-shadow-xs">
                  {tab.label}
                </span>
                <span className={`text-[9.5px] sm:text-[10px] truncate font-bold drop-shadow-2xs leading-tight mt-0.5 ${
                  isActive ? 'text-yellow-200' : 'text-white/85'
                }`}>
                  {tab.desc}
                </span>
              </div>

              {/* Active Indicator Star or Subtle Chevron */}
              {isActive ? (
                <span className="text-yellow-300 text-sm mr-0.5 shrink-0 animate-pulse drop-shadow-xs">⭐</span>
              ) : (
                <ChevronRight className="w-4 h-4 text-white/50 group-hover:text-white/90 group-hover:translate-x-0.5 transition-all shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* Footer info box */}
      <div className="mt-2 bg-white/95 backdrop-blur-xs rounded-2xl p-2.5 text-center shadow-md border-2 border-pink-200/80 relative overflow-hidden shrink-0">
        <div className="flex items-center justify-center gap-1.5 mb-0.5">
          <span className="text-sm sm:text-base">🌸</span>
          <p className="text-xs font-black tracking-wide text-rose-700">OctarEng THCS</p>
          <span className="text-sm sm:text-base">✨</span>
        </div>
        <p className="text-[10px] sm:text-[10.5px] text-[#1e3a8a] font-bold leading-tight">Luyện nói & 12 Unit</p>
      </div>
    </>
  );

  return (
    <>
      {/* 📱 MOBILE FLOATING ☰ MENU BUTTON AT TOP-LEFT (Only when not controlled by Header) */}
      {!isDoingExercise && controlledMobileOpen === undefined && (
        <button
          type="button"
          onClick={() => {
            sounds.playClick();
            setIsMobileOpen(true);
          }}
          className="md:hidden fixed top-3 left-3 z-50 flex items-center gap-1.5 bg-gradient-to-r from-pink-500 via-rose-500 to-indigo-600 text-white px-3 py-2 rounded-2xl shadow-xl shadow-pink-500/30 border-2 border-white/90 active:scale-95 transition-all cursor-pointer font-black text-xs"
          title="Mở Menu điều hướng"
        >
          <Menu className="w-4 h-4" />
          <span>Menu</span>
        </button>
      )}

      {/* 📱 MOBILE SLIDE-OVER DRAWER & BACKDROP */}
      {isMobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            onClick={() => setIsMobileOpen(false)}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-fade-in"
          />

          {/* Slide-out Menu Panel */}
          <aside className="relative flex flex-col w-72 max-w-[85vw] bg-gradient-to-b from-rose-50 via-pink-50 to-white border-r-2 border-rose-300 p-3 h-full shadow-2xl shadow-slate-950/40 z-10 animate-slide-right">
            {navContent}
          </aside>
        </div>
      )}

      {/* 💻 DESKTOP/TABLET PERMANENT SIDEBAR (Hidden on mobile phones, pristine on screens >= md) */}
      <aside className="hidden md:flex flex-col shrink-0 w-64 lg:w-72 bg-gradient-to-b from-rose-50/90 via-pink-50/60 to-white/95 backdrop-blur-md border-2 border-rose-200/90 p-3.5 sticky top-16 h-[calc(100vh-4.5rem)] rounded-3xl my-1 ml-1 shadow-xl shadow-rose-200/40 z-20">
        {navContent}
      </aside>
    </>
  );
};


