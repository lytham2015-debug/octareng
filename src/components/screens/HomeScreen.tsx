import React, { useState, useEffect } from 'react';
import { UserProfile, UnitTopicComprehensive } from '../../types';
import { COMPREHENSIVE_UNITS } from '../../data/comprehensiveUnits';
import { UserService } from '../../services/UserService';
import { OctarMascot } from '../common/OctarMascot';
import { 
  Sparkles, 
  BookOpen, 
  Map, 
  Mic, 
  Bot,
  BarChart3, 
  Trophy, 
  User, 
  Gift, 
  Clock, 
  Flame, 
  Heart, 
  Zap, 
  Play, 
  ArrowRight,
  GraduationCap,
  Volume2,
  Gamepad2,
  FileText,
  Star,
  Calendar,
  Sun,
  Moon,
  Sunrise,
  Sunset
} from 'lucide-react';
import { sounds } from '../../utils/soundEffects';
import { NavTab } from '../common/Navigation';

interface HomeScreenProps {
  user: UserProfile;
  onSelectUnitTopic?: (
    unitTopic: UnitTopicComprehensive, 
    initialTab?: 'overview' | 'vocabulary' | 'grammar' | 'reading' | 'listening' | 'sentence' | 'writing' | 'game'
  ) => void;
  onNavigateTab: (tab: NavTab) => void;
  onOpenGasModal?: () => void;
  onOpenHeartModal?: () => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  user,
  onSelectUnitTopic,
  onNavigateTab,
  onOpenGasModal,
  onOpenHeartModal
}) => {
  // Real-time Live Clock state
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Time & Date formatters in Vietnamese
  const daysOfWeekVi = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
  const dayName = daysOfWeekVi[currentTime.getDay()];
  const dateStr = `${String(currentTime.getDate()).padStart(2, '0')}/${String(currentTime.getMonth() + 1).padStart(2, '0')}/${currentTime.getFullYear()}`;
  const hours = String(currentTime.getHours()).padStart(2, '0');
  const minutes = String(currentTime.getMinutes()).padStart(2, '0');
  const seconds = String(currentTime.getSeconds()).padStart(2, '0');

  // Friendly time-based greeting logic
  const getGreetingData = (date: Date, studentName: string) => {
    const currentHour = date.getHours();
    const name = studentName || 'Học sinh';

    if (currentHour >= 5 && currentHour < 11) {
      return {
        period: 'morning',
        periodLabel: 'Buổi Sáng',
        greetingTitle: `Hello bạn ${name}, buổi sáng tràn đầy năng lượng! ☀️`,
        subMessage: 'Khởi đầu ngày mới thật hứng khởi, cùng Octar bứt phá điểm số Tiếng Anh 8 hôm nay nhé! 🚀',
        icon: Sunrise,
        timeBadge: '🌅 Buổi Sáng Tươi Mới',
        badgeBg: 'bg-amber-400/30 border-amber-300/50 text-amber-100',
        mascotMood: 'cheering' as const
      };
    } else if (currentHour >= 11 && currentHour < 14) {
      return {
        period: 'noon',
        periodLabel: 'Buổi Trưa',
        greetingTitle: `Chào buổi trưa bạn ${name}! Chúc bạn ăn trưa ngon miệng và nghỉ ngơi thật vui! 🍱`,
        subMessage: 'Nghỉ ngơi nạp năng lượng rồi cùng Octar ôn nhanh vài từ vựng nhẹ nhàng nhé! ✨',
        icon: Sun,
        timeBadge: '☀️ Buổi Trưa Năng Lượng',
        badgeBg: 'bg-orange-400/30 border-orange-300/50 text-orange-100',
        mascotMood: 'happy' as const
      };
    } else if (currentHour >= 14 && currentHour < 18) {
      return {
        period: 'afternoon',
        periodLabel: 'Buổi Chiều',
        greetingTitle: `Chào buổi chiều bạn ${name}, chúc bạn buổi chiều học tập thật hiệu quả! 🌤️`,
        subMessage: 'Tiếp tục duy trì phong độ xuất sắc, luyện phát âm và giao tiếp cùng AI Teacher nào! 🎙️',
        icon: Sunset,
        timeBadge: '🌤️ Buổi Chiều Bứt Phá',
        badgeBg: 'bg-sky-400/30 border-sky-300/50 text-sky-100',
        mascotMood: 'proud' as const
      };
    } else if (currentHour >= 18 && currentHour < 22) {
      return {
        period: 'evening',
        periodLabel: 'Buổi Tối',
        greetingTitle: `Chúc bạn ${name} buổi tối vui vẻ bên gia đình và đừng quên học cùng với Octar nhé! 🌙✨`,
        subMessage: 'Dành 15-20 phút buổi tối để hoàn thành mục tiêu ngày, giữ vững ngọn lửa Streak 🔥 và rinh Xu thưởng nào!',
        icon: Moon,
        timeBadge: '🌙 Buổi Tối Ấm Áp',
        badgeBg: 'bg-indigo-400/30 border-indigo-300/50 text-indigo-100',
        mascotMood: 'celebrating' as const
      };
    } else {
      return {
        period: 'night',
        periodLabel: 'Đêm Khuya',
        greetingTitle: `Khuya rồi bạn ${name} ơi! Ôn lại chút bài rồi nhớ ngủ sớm giữ gìn sức khỏe nhé! 🌟`,
        subMessage: 'Ngủ đủ giấc giúp trí nhớ siêu đỉnh cho ngày mai. Chúc bạn ngủ ngon và có những giấc mơ đẹp! 🦉💤',
        icon: Moon,
        timeBadge: '⭐ Đêm Khuya Yên Bình',
        badgeBg: 'bg-purple-400/30 border-purple-300/50 text-purple-100',
        mascotMood: 'thinking' as const
      };
    }
  };

  const greetingInfo = getGreetingData(currentTime, user.fullName || 'Học sinh');
  const TimeIcon = greetingInfo.icon;

  // Find current active/unlocked unit
  const activeOrFirstUnit = COMPREHENSIVE_UNITS.find(u => {
    const isUnlocked = user.unlockedUnits.includes(u.id);
    const progress = UserService.getUnitTopicProgress(u.id);
    return isUnlocked && progress.totalScore < 700;
  }) || COMPREHENSIVE_UNITS[0];

  const currentUnitProgress = UserService.getUnitTopicProgress(activeOrFirstUnit.id);
  const currentUnitPercent = Math.min(100, Math.round((currentUnitProgress.totalScore / 600) * 100));

  // Calculate overall stats across 12 Units
  let totalAchievedScore = 0;
  let completedUnitsCount = 0;
  COMPREHENSIVE_UNITS.forEach(u => {
    const p = UserService.getUnitTopicProgress(u.id);
    totalAchievedScore += (p.totalScore || 0);
    if (p.totalScore >= 500) completedUnitsCount++;
  });
  const maxPossibleScore = COMPREHENSIVE_UNITS.length * 600;
  const overallPercent = Math.min(100, Math.round((totalAchievedScore / maxPossibleScore) * 100));

  // Main Feature Hub Cards (Quick Access)
  const mainHubFeatures = [
    {
      id: 'PATH',
      title: 'Chinh phục Tiếng Anh 8 – 12 Unit',
      desc: 'Lộ trình khám phá & thử thách 12 Unit',
      emoji: '🗺️',
      icon: Map,
      color: 'from-rose-500 to-pink-600',
      badge: `${overallPercent}% Lộ trình`,
      bgLight: 'bg-rose-50/80 border-rose-200 text-rose-900',
      btnBg: 'bg-rose-600 hover:bg-rose-700 text-white',
      onClick: () => {
        sounds.playClick();
        onNavigateTab('PATH');
      }
    },
    {
      id: 'SPEAKING',
      title: '🎤 Luyện nói (Shadowing)',
      desc: '19 Chủ đề Shadowing & Luyện phát âm',
      emoji: '🎤',
      icon: Mic,
      color: 'from-pink-500 to-rose-600',
      badge: '19 Chủ đề 🎙️',
      bgLight: 'bg-rose-50/80 border-rose-200 text-rose-900',
      btnBg: 'bg-rose-600 hover:bg-rose-700 text-white',
      onClick: () => {
        sounds.playClick();
        onNavigateTab('SPEAKING');
      }
    },
    {
      id: 'AI_TEACHER',
      title: '🤖 Trò chuyện với AI',
      desc: 'Đàm thoại 1-1 phản xạ cùng AI Teacher',
      emoji: '🤖',
      icon: Bot,
      color: 'from-indigo-600 to-purple-700',
      badge: 'AI Teacher 1-1 💬',
      bgLight: 'bg-indigo-50/80 border-indigo-200 text-indigo-900',
      btnBg: 'bg-indigo-600 hover:bg-indigo-700 text-white',
      onClick: () => {
        sounds.playClick();
        onNavigateTab('AI_TEACHER');
      }
    },
    {
      id: 'PROGRESS',
      title: 'Tiến trình',
      desc: 'Theo dõi điểm số & biểu đồ học tập',
      emoji: '📊',
      icon: BarChart3,
      color: 'from-emerald-500 to-teal-600',
      badge: `${totalAchievedScore} Điểm tích lũy`,
      bgLight: 'bg-emerald-50/80 border-emerald-200 text-emerald-900',
      btnBg: 'bg-emerald-600 hover:bg-emerald-700 text-white',
      onClick: () => {
        sounds.playClick();
        onNavigateTab('PROFILE');
      }
    },
    {
      id: 'LEADERBOARD',
      title: 'Thành tích',
      desc: 'Bảng vàng vinh danh & Huy chương',
      emoji: '🏆',
      icon: Trophy,
      color: 'from-yellow-500 to-amber-600',
      badge: 'Top Học Sinh 🥇',
      bgLight: 'bg-yellow-50/80 border-yellow-200 text-yellow-900',
      btnBg: 'bg-yellow-600 hover:bg-yellow-700 text-white',
      onClick: () => {
        sounds.playClick();
        onNavigateTab('LEADERBOARD');
      }
    },
    {
      id: 'PROFILE',
      title: 'Hồ sơ',
      desc: 'Thông tin tài khoản & danh hiệu cá nhân',
      emoji: '👤',
      icon: User,
      color: 'from-purple-500 to-violet-600',
      badge: `Level ${user.level || 1}`,
      bgLight: 'bg-purple-50/80 border-purple-200 text-purple-900',
      btnBg: 'bg-purple-600 hover:bg-purple-700 text-white',
      onClick: () => {
        sounds.playClick();
        onNavigateTab('PROFILE');
      }
    },
    {
      id: 'REWARDS',
      title: 'Đổi điểm',
      desc: 'Đổi Xu & Điểm lấy quà tặng, nạp tim',
      emoji: '🎁',
      icon: Gift,
      color: 'from-cyan-500 to-blue-600',
      badge: `${user.coins || 0} Xu Octar`,
      bgLight: 'bg-cyan-50/80 border-cyan-200 text-cyan-900',
      btnBg: 'bg-cyan-600 hover:bg-cyan-700 text-white',
      onClick: () => {
        sounds.playClick();
        onNavigateTab('REWARDS');
      }
    },
    {
      id: 'SETTINGS',
      title: 'Nhắc học',
      desc: 'Cài đặt giờ nhắc nhở học bài mỗi ngày',
      emoji: '⏰',
      icon: Clock,
      color: 'from-fuchsia-500 to-pink-600',
      badge: 'Tạo thói quen ⏰',
      bgLight: 'bg-fuchsia-50/80 border-fuchsia-200 text-fuchsia-900',
      btnBg: 'bg-fuchsia-600 hover:bg-fuchsia-700 text-white',
      onClick: () => {
        sounds.playClick();
        onNavigateTab('SETTINGS');
      }
    }
  ];

  // Quick Skill Training
  const quickSkills = [
    {
      title: 'Từ vựng',
      emoji: '📚',
      color: 'bg-blue-500',
      action: () => {
        sounds.playClick();
        if (onSelectUnitTopic) onSelectUnitTopic(activeOrFirstUnit, 'vocabulary');
      }
    },
    {
      title: 'Ngữ pháp',
      emoji: '📝',
      color: 'bg-emerald-500',
      action: () => {
        sounds.playClick();
        if (onSelectUnitTopic) onSelectUnitTopic(activeOrFirstUnit, 'grammar');
      }
    },
    {
      title: 'Luyện nghe',
      emoji: '🎧',
      color: 'bg-purple-500',
      action: () => {
        sounds.playClick();
        if (onSelectUnitTopic) onSelectUnitTopic(activeOrFirstUnit, 'listening');
      }
    },
    {
      title: 'Luyện nói',
      emoji: '🎤',
      color: 'bg-rose-500',
      action: () => {
        sounds.playClick();
        onNavigateTab('SPEAKING');
      }
    },
    {
      title: 'AI Teacher',
      emoji: '🤖',
      color: 'bg-indigo-600',
      action: () => {
        sounds.playClick();
        onNavigateTab('AI_TEACHER');
      }
    },
    {
      title: 'Viết câu',
      emoji: '✍️',
      color: 'bg-rose-500',
      action: () => {
        sounds.playClick();
        if (onSelectUnitTopic) onSelectUnitTopic(activeOrFirstUnit, 'sentence');
      }
    },
    {
      title: 'Mini Game',
      emoji: '🎮',
      color: 'bg-indigo-500',
      action: () => {
        sounds.playClick();
        if (onSelectUnitTopic) onSelectUnitTopic(activeOrFirstUnit, 'game');
      }
    }
  ];

  return (
    <div className="space-y-6 pb-8 animate-fadeIn">
      
      {/* 🌟 1. HERO WELCOME BANNER WITH REAL-TIME CLOCK & TIME-BASED GREETING */}
      <div className="relative bg-gradient-to-r from-rose-500 via-pink-500 to-red-500 rounded-3xl p-5 sm:p-7 text-white shadow-xl shadow-rose-200/50 overflow-hidden border-2 border-rose-300">
        
        {/* Top Header Bar: Time Badge & Live Digital Clock */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pb-4 mb-4 border-b border-white/20 relative z-10">
          
          {/* Period Badge */}
          <div className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider border shadow-xs backdrop-blur-md ${greetingInfo.badgeBg}`}>
            <TimeIcon className="w-3.5 h-3.5 animate-pulse" />
            <span>{greetingInfo.timeBadge}</span>
          </div>

          {/* Real-time Live Digital Clock Widget */}
          <div className="inline-flex items-center gap-2.5 bg-black/25 backdrop-blur-md px-3.5 py-1.5 rounded-2xl border border-white/30 shadow-inner">
            <div className="flex items-center gap-1.5 text-xs font-black text-amber-200">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <Clock className="w-3.5 h-3.5 text-amber-300" />
              <span className="font-mono text-sm sm:text-base font-black text-yellow-300 tracking-wider">
                {hours}<span className="animate-pulse">:</span>{minutes}<span className="animate-pulse">:</span>{seconds}
              </span>
            </div>

            <div className="h-3 w-px bg-white/30" />

            <div className="flex items-center gap-1 text-[11px] font-bold text-white/90">
              <Calendar className="w-3 h-3 text-pink-200" />
              <span>{dayName}, {dateStr}</span>
            </div>
          </div>

        </div>

        {/* Cute Mascot & Dynamic Greeting */}
        <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-5 relative z-10">
          
          <div className="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left flex-1">
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white/20 backdrop-blur-md rounded-3xl p-2 border-2 border-white/40 shadow-lg flex items-center justify-center shrink-0 hover:scale-105 transition-transform">
              <OctarMascot size="lg" mood={greetingInfo.mascotMood} />
            </div>
            
            <div className="space-y-1.5">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight text-white drop-shadow-sm leading-snug">
                {greetingInfo.greetingTitle}
              </h1>
              <p className="text-xs sm:text-sm font-bold text-pink-100 max-w-xl leading-relaxed">
                {greetingInfo.subMessage}
              </p>
            </div>
          </div>

          {/* Quick Stats Pills */}
          <div className="flex flex-row sm:flex-col items-center sm:items-end justify-center gap-2 shrink-0 w-full sm:w-auto">
            <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3.5 py-1.5 rounded-2xl border border-white/30 text-xs font-black shadow-xs">
              <Flame className="w-4 h-4 text-amber-300 fill-amber-300 animate-bounce" />
              <span>Streak: <strong className="text-yellow-200">{user.streak || 1} ngày</strong></span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3.5 py-1.5 rounded-2xl border border-white/30 text-xs font-black shadow-xs">
              <Star className="w-4 h-4 text-yellow-300 fill-yellow-300" />
              <span>Kinh nghiệm: <strong className="text-yellow-200">{user.xp || 0} XP</strong></span>
            </div>
          </div>

        </div>

        {/* Floating Decorative Elements */}
        <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-white/10 rounded-full blur-xl pointer-events-none" />
        <div className="absolute -left-8 -top-8 w-40 h-40 bg-rose-400/20 rounded-full blur-xl pointer-events-none" />
      </div>

      {/* 🚀 2. KHU VỰC TIẾP TỤC HỌC UNIT HIỆN TẠI (Active Unit Card) */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-sky-600 rounded-3xl p-5 sm:p-6 text-white shadow-lg shadow-blue-200/50 border-2 border-blue-400/60 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center text-3xl shrink-0 border border-white/30 shadow-inner">
            {activeOrFirstUnit.icon || '📖'}
          </div>
          <div className="space-y-1 min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-black uppercase tracking-wider bg-white/20 px-2.5 py-0.5 rounded-full border border-white/30 text-amber-200">
                Đang học dở
              </span>
              <span className="text-xs font-bold text-blue-100">
                Unit {activeOrFirstUnit.number}
              </span>
            </div>
            <h3 className="text-base sm:text-xl font-black text-white truncate">
              {activeOrFirstUnit.title}
            </h3>
            <p className="text-xs text-blue-100 truncate">
              {activeOrFirstUnit.titleVi}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto justify-between md:justify-end">
          <div className="flex flex-col items-end gap-1">
            <span className="text-xs font-bold text-blue-100">Tiến độ bài học</span>
            <div className="flex items-center gap-2">
              <div className="w-24 sm:w-32 bg-white/20 rounded-full h-2.5 overflow-hidden">
                <div 
                  className="bg-yellow-300 h-full rounded-full transition-all duration-500" 
                  style={{ width: `${currentUnitPercent}%` }}
                />
              </div>
              <span className="text-xs font-black text-yellow-300">{currentUnitPercent}%</span>
            </div>
          </div>

          <button
            onClick={() => {
              sounds.playClick();
              if (onSelectUnitTopic) onSelectUnitTopic(activeOrFirstUnit, 'overview');
            }}
            className="flex items-center gap-2 bg-yellow-400 hover:bg-yellow-300 active:scale-95 text-slate-900 font-black px-4 py-2.5 rounded-2xl shadow-md transition-all text-xs sm:text-sm shrink-0 border-2 border-yellow-200"
          >
            <span>Học tiếp ngay</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* 🎯 3. TỔNG QUAN CÁC CHỨC NĂNG CHÍNH (8 Main Hub Features Grid) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <span className="text-xl">🌟</span>
            <h2 className="text-base sm:text-lg font-black text-slate-900 tracking-tight">
              Tổng Quan & Truy Cập Nhanh
            </h2>
          </div>
          <span className="text-xs font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">
            {mainHubFeatures.length} Chức Năng Chính
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {mainHubFeatures.map((feat) => {
            const IconComp = feat.icon;
            return (
              <div
                key={feat.id}
                onClick={feat.onClick}
                className={`group cursor-pointer rounded-2xl p-4 border-2 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg flex flex-col justify-between ${feat.bgLight}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <div className="w-11 h-11 rounded-2xl bg-white shadow-xs border border-slate-100 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform">
                      {feat.emoji}
                    </div>
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-white/80 border border-slate-200 text-slate-700 shadow-2xs">
                      {feat.badge}
                    </span>
                  </div>

                  <h3 className="font-black text-sm sm:text-base leading-tight mb-1 text-slate-900 group-hover:text-rose-600 transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs font-semibold text-slate-600 leading-snug line-clamp-2">
                    {feat.desc}
                  </p>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-200/60 flex items-center justify-between">
                  <span className="text-xs font-black text-slate-700 group-hover:text-rose-600">
                    Truy cập
                  </span>
                  <div className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs font-bold transition-transform group-hover:translate-x-1 ${feat.btnBg}`}>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ⚡ 4. LUYỆN NHANH KỸ NĂNG (Quick Skills Training Row) */}
      <div className="bg-white rounded-3xl p-5 border-2 border-pink-200 shadow-sm space-y-3">
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <span className="text-xl">⚡</span>
            <h3 className="text-sm sm:text-base font-black text-slate-900 tracking-tight">
              Luyện Nhanh Theo Kỹ Năng
            </h3>
          </div>
          <span className="text-xs font-bold text-slate-500">Unit {activeOrFirstUnit.number}</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2.5">
          {quickSkills.map((sk, idx) => (
            <button
              key={idx}
              onClick={sk.action}
              className="flex flex-col items-center justify-center p-3 rounded-2xl bg-slate-50 hover:bg-rose-50 border-2 border-slate-100 hover:border-rose-200 transition-all group active:scale-95 text-center shadow-2xs"
            >
              <div className="text-2xl mb-1 group-hover:scale-110 transition-transform">
                {sk.emoji}
              </div>
              <span className="text-xs font-black text-slate-800 group-hover:text-rose-600">
                {sk.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* 🌸 5. KHU VỰC TÁC GIẢ THIẾT KẾ (Designer Credits) */}
      <div className="bg-gradient-to-r from-pink-100 via-[#ffeef4] to-pink-100 rounded-3xl p-4 sm:p-5 border-2 border-pink-300 shadow-2xs text-center relative overflow-hidden">
        <div className="flex items-center justify-center gap-2 text-lg mb-1.5 select-none">
          <span>📚</span>
          <span>⭐</span>
          <span>💖</span>
          <span>🌟</span>
          <span>🎓</span>
          <span>💡</span>
          <span>🏆</span>
        </div>

        <div className="space-y-1">
          <h4 className="text-xs sm:text-sm font-black text-slate-800 uppercase tracking-wider">
            Designed by:
          </h4>
          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm font-bold text-slate-900">
            <span>❤️ <strong className="text-pink-700 font-black">Bảo Trân</strong> – Class 8A7</span>
          </div>
          <p className="text-xs font-bold text-pink-600 tracking-wide mt-0.5">
            🏫 Cai Dau Secondary School, Chau Phu Commune, An Giang Province
          </p>
          <div className="flex items-center justify-center gap-1.5 text-xs sm:text-sm font-bold text-slate-800 tracking-tight mt-1.5 pt-1.5 border-t border-pink-200/80">
            <span>👩‍🏫</span>
            <span>Giáo viên hướng dẫn: <strong className="text-pink-800 font-black">Lý Thị Thanh Thúy-Môn Tin học</strong></span>
          </div>
        </div>
      </div>

    </div>
  );
};
