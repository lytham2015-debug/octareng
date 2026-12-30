import React, { useState } from 'react';
import { UserProfile, UnitTopicComprehensive } from '../../types';
import { COMPREHENSIVE_UNITS } from '../../data/comprehensiveUnits';
import { UserService } from '../../services/UserService';
import { OctarMascot } from '../common/OctarMascot';
import { 
  Star, 
  Lock, 
  CheckCircle2, 
  ChevronDown, 
  ChevronUp, 
  Sparkles,
  Award,
  Play,
  Check,
  Flame,
  Bot,
  ArrowRight
} from 'lucide-react';
import { sounds } from '../../utils/soundEffects';
import { NavTab } from '../common/Navigation';

interface LearningPathScreenProps {
  user: UserProfile;
  onSelectLesson?: any;
  onSelectUnitTopic?: (
    unitTopic: UnitTopicComprehensive, 
    initialTab?: 'overview' | 'vocabulary' | 'grammar' | 'reading' | 'listening' | 'sentence' | 'writing' | 'game'
  ) => void;
  onNavigateTab?: (tab: NavTab) => void;
}

export const LearningPathScreen: React.FC<LearningPathScreenProps> = ({ 
  user, 
  onSelectUnitTopic,
  onNavigateTab 
}) => {
  // Find the first unlocked Unit that is not fully completed to expand by default
  const activeOrFirstUnit = COMPREHENSIVE_UNITS.find(u => {
    const isUnlocked = user.unlockedUnits.includes(u.id);
    const progress = UserService.getUnitTopicProgress(u.id);
    return isUnlocked && progress.totalScore < 700;
  }) || COMPREHENSIVE_UNITS[0];

  const [expandedUnitId, setExpandedUnitId] = useState<number | null>(() => activeOrFirstUnit.id);

  const toggleExpandUnit = (unitId: number) => {
    sounds.playClick();
    setExpandedUnitId(prev => (prev === unitId ? null : unitId));
  };

  const handleOpenUnitSection = (
    unit: UnitTopicComprehensive, 
    sectionTab: 'overview' | 'vocabulary' | 'grammar' | 'reading' | 'listening' | 'sentence' | 'writing' | 'game'
  ) => {
    sounds.playClick();
    if (onSelectUnitTopic) {
      onSelectUnitTopic(unit, sectionTab);
    }
  };

  // Calculate overall stats across 12 Units (Max 7,200 points)
  let totalAchievedScore = 0;
  let completedUnitsCount = 0;
  COMPREHENSIVE_UNITS.forEach(u => {
    const p = UserService.getUnitTopicProgress(u.id);
    totalAchievedScore += (p.totalScore || 0);
    if (p.totalScore >= 500) completedUnitsCount++;
  });
  const maxPossibleScore = COMPREHENSIVE_UNITS.length * 600;
  const overallPercent = Math.min(100, Math.round((totalAchievedScore / maxPossibleScore) * 100));

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-12 animate-fade-in">
      
      {/* 🗺️ Top Header Banner: Hành trình chinh phục Tiếng Anh 8 – 12 Unit */}
      <div className="bg-gradient-to-r from-rose-500 via-pink-500 to-indigo-600 rounded-3xl p-6 sm:p-7 text-white shadow-xl shadow-pink-200/60 relative overflow-hidden flex flex-col sm:flex-row items-center justify-between gap-6 border-2 border-pink-300">
        
        {/* Floating sparkles background */}
        <div className="absolute top-2 left-6 text-xl opacity-75 pointer-events-none select-none">⭐</div>
        <div className="absolute bottom-3 left-1/4 text-lg opacity-60 pointer-events-none select-none">💖</div>
        <div className="absolute top-3 right-1/3 text-lg opacity-70 pointer-events-none select-none">✨</div>
        <div className="absolute -right-12 -bottom-12 w-56 h-56 bg-white/10 rounded-full blur-2xl pointer-events-none" />

        <div className="space-y-3 text-center sm:text-left z-10">
          <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md text-white px-3.5 py-1 rounded-full text-xs font-black shadow-xs border border-white/30">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300 fill-yellow-300" />
            <span>Lộ trình SGK Global Success 8</span>
          </div>
          
          <div className="space-y-1">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white drop-shadow-md leading-tight flex items-center justify-center sm:justify-start gap-2.5">
              <span>🗺️</span>
              <span>Hành trình chinh phục Tiếng Anh 8</span>
            </h2>
            <p className="text-sm sm:text-base font-bold text-pink-100 max-w-xl">
              12 Unit chuẩn kiến thức – 6 phần học trọng tâm • 600 điểm / Unit
            </p>
          </div>
          
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 px-4 py-1 rounded-xl shadow-md border border-yellow-200">
            <span className="text-sm">🎯</span>
            <span className="text-xs sm:text-sm font-black text-rose-950 uppercase tracking-wide">
              {completedUnitsCount}/12 Unit đã hoàn thành • {overallPercent}% Lộ trình
            </span>
          </div>
        </div>

        {/* Mascot */}
        <div className="shrink-0 z-10 flex flex-col items-center">
          <OctarMascot mood="happy" size="lg" speechBubble="Cùng hoàn thành 12 Unit nhé! 🗺️✨" />
        </div>
      </div>

      {/* 📊 Highlight Stats Cards Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
        
        {/* Streak */}
        <div className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-slate-100 shadow-sm flex items-center gap-3.5 hover:scale-102 transition-transform">
          <div className="w-12 h-12 rounded-2xl bg-orange-50 flex items-center justify-center text-2xl shrink-0">
            <Flame className="w-7 h-7 text-orange-500 fill-orange-500" />
          </div>
          <div>
            <p className="text-xs font-black text-slate-800">Chuỗi ngày học</p>
            <p className="text-2xl font-black text-rose-600 leading-none mt-1">
              {user.streak || 7} <span className="text-xs font-bold text-slate-500">ngày</span>
            </p>
          </div>
        </div>

        {/* XP */}
        <div className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-slate-100 shadow-sm flex items-center gap-3.5 hover:scale-102 transition-transform">
          <div className="w-12 h-12 rounded-2xl bg-yellow-50 flex items-center justify-center text-2xl shrink-0">
            <Star className="w-7 h-7 text-yellow-500 fill-yellow-500" />
          </div>
          <div>
            <p className="text-xs font-black text-slate-800">XP tích lũy</p>
            <p className="text-2xl font-black text-sky-600 leading-none mt-1">
              {user.xp || 320} <span className="text-xs font-bold text-slate-500">XP</span>
            </p>
          </div>
        </div>

        {/* Units Completed */}
        <div className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-slate-100 shadow-sm flex items-center gap-3.5 hover:scale-102 transition-transform">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-2xl shrink-0">
            <Award className="w-7 h-7 text-emerald-600" />
          </div>
          <div>
            <p className="text-xs font-black text-slate-800">Unit hoàn thành</p>
            <p className="text-2xl font-black text-emerald-600 leading-none mt-1">
              {completedUnitsCount}/12 <span className="text-xs font-bold text-slate-500">Unit</span>
            </p>
          </div>
        </div>

        {/* Overall Points */}
        <div className="bg-white rounded-3xl p-4 sm:p-5 border-2 border-slate-100 shadow-sm flex flex-col justify-between hover:scale-102 transition-transform">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-purple-50 flex items-center justify-center text-xl shrink-0">
              🎯
            </div>
            <div>
              <p className="text-xs font-black text-slate-800">Tổng điểm 12 Unit</p>
              <p className="text-base font-black text-purple-700 leading-none mt-0.5">
                {totalAchievedScore} <span className="text-xs font-bold text-slate-400">/{maxPossibleScore}đ</span>
              </p>
            </div>
          </div>
          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden mt-2 p-0.5 border border-slate-200/80">
            <div 
              className="bg-gradient-to-r from-purple-500 to-pink-500 h-full rounded-full transition-all duration-500" 
              style={{ width: `${Math.max(8, overallPercent)}%` }} 
            />
          </div>
        </div>

      </div>

      {/* 🗺️ 12 Units Roadmap List */}
      <div id="unit-roadmap-section" className="space-y-4 pt-1">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center text-2xl shadow-2xs border border-sky-300">
              🗺️
            </div>
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-sky-950 tracking-tight">
                Lộ trình 12 Unit – Tiếng Anh 8 Global Success
              </h3>
              <p className="text-xs sm:text-sm text-sky-700 font-bold">
                Chọn bất kỳ Unit nào bên dưới để mở 6 phần học
              </p>
            </div>
          </div>
          <span className="text-xs font-black text-sky-800 bg-sky-50 px-3 py-1.5 rounded-xl border border-sky-200 self-start sm:self-auto">
            12 Chủ đề • 600đ/Unit
          </span>
        </div>

        {/* 12 Units Accordion List */}
        <div className="space-y-4">
          {COMPREHENSIVE_UNITS.map((unit) => {
            const isUnlocked = user.unlockedUnits.includes(unit.id);
            const progress = UserService.getUnitTopicProgress(unit.id);
            const isExpanded = expandedUnitId === unit.id;
            const unitScore = progress.totalScore || 0;
            const isCompleted = unitScore >= 500;

            // List of 6 standard parts configuration
            const standardSections = [
              {
                id: 'vocabulary' as const,
                number: 1,
                iconEmoji: '📚',
                title: 'Luyện Từ vựng',
                subTitle: 'Flashcard, phát âm audio TTS & bài tập trắc nghiệm',
                score: progress.vocabularyScore || 0,
                maxScore: 100,
                colorBg: 'bg-sky-50',
                borderCol: 'border-sky-200',
                badgeCol: 'text-sky-700 bg-sky-100/80',
                btnCol: 'bg-sky-600 hover:bg-sky-700 text-white'
              },
              {
                id: 'grammar' as const,
                number: 2,
                iconEmoji: '📝',
                title: 'Ngữ pháp',
                subTitle: 'Lý thuyết trọng tâm, ví dụ & bài tập vận dụng',
                score: progress.grammarScore || 0,
                maxScore: 100,
                colorBg: 'bg-emerald-50',
                borderCol: 'border-emerald-200',
                badgeCol: 'text-emerald-700 bg-emerald-100/80',
                btnCol: 'bg-emerald-600 hover:bg-emerald-700 text-white'
              },
              {
                id: 'reading' as const,
                number: 3,
                iconEmoji: '📖',
                title: 'Bài tập đọc hiểu',
                subTitle: 'Đoạn văn chủ đề, audio mẫu & câu hỏi đọc hiểu',
                score: progress.readingScore || 0,
                maxScore: 100,
                colorBg: 'bg-purple-50',
                borderCol: 'border-purple-200',
                badgeCol: 'text-purple-700 bg-purple-100/80',
                btnCol: 'bg-purple-600 hover:bg-purple-700 text-white'
              },
              {
                id: 'listening' as const,
                number: 4,
                iconEmoji: '🎧',
                title: 'Bài nghe hội thoại',
                subTitle: 'Nghe audio đối thoại nhân vật & trắc nghiệm A/B/C/D',
                score: progress.listeningScore || 0,
                maxScore: 100,
                colorBg: 'bg-rose-50',
                borderCol: 'border-rose-200',
                badgeCol: 'text-rose-700 bg-rose-100/80',
                btnCol: 'bg-rose-600 hover:bg-rose-700 text-white'
              },
              {
                id: 'sentence' as const,
                number: 5,
                iconEmoji: '✏️',
                title: 'Hoàn thành câu',
                subTitle: 'Điền từ khuyết, chia động từ & sắp xếp câu',
                score: progress.sentenceScore || 0,
                maxScore: 100,
                colorBg: 'bg-amber-50',
                borderCol: 'border-amber-200',
                badgeCol: 'text-amber-800 bg-amber-100/80',
                btnCol: 'bg-amber-600 hover:bg-amber-700 text-white'
              },
              {
                id: 'writing' as const,
                number: 6,
                iconEmoji: '🖊️',
                title: 'Viết đoạn văn ngắn',
                subTitle: 'Viết 50-80 từ, AI Teacher chấm điểm & nhận xét',
                score: progress.writingScore || 0,
                maxScore: 100,
                colorBg: 'bg-pink-50',
                borderCol: 'border-pink-200',
                badgeCol: 'text-pink-700 bg-pink-100/80',
                btnCol: 'bg-pink-600 hover:bg-pink-700 text-white'
              },
              {
                id: 'game' as const,
                number: 7,
                iconEmoji: '🎮',
                title: 'Game mini – Ôn tập chủ đề',
                subTitle: 'Mini-game giải đố & ghép thẻ ôn tập toàn Unit',
                score: progress.gameScore || 0,
                maxScore: 100,
                colorBg: 'bg-indigo-50',
                borderCol: 'border-indigo-200',
                badgeCol: 'text-indigo-700 bg-indigo-100/80',
                btnCol: 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }
            ];

            const completedPartsCount = standardSections.filter(s => s.score > 0).length;

            return (
              <div 
                key={unit.id}
                className={`bg-white rounded-3xl shadow-md border-2 transition-all duration-200 overflow-hidden ${
                  isUnlocked 
                    ? isExpanded 
                      ? 'border-pink-300 ring-4 ring-pink-50 shadow-lg' 
                      : 'border-slate-200/90 hover:border-pink-200 hover:shadow-lg'
                    : 'border-slate-200/60 opacity-80 bg-slate-50/70'
                }`}
              >
                {/* Unit Header Bar (Clickable to Expand/Collapse) */}
                <div
                  onClick={() => toggleExpandUnit(unit.id)}
                  className="p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 cursor-pointer select-none group"
                >
                  <div className="flex items-center gap-4">
                    {/* Unit Icon Box */}
                    <div 
                      className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-sm border-2 shrink-0 group-hover:scale-105 transition-transform"
                      style={{ 
                        backgroundColor: `${unit.color || '#ec4899'}18`, 
                        borderColor: unit.color || '#ec4899' 
                      }}
                    >
                      {unit.icon || '📖'}
                    </div>

                    {/* Unit Title and Subtitle */}
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black uppercase tracking-wider text-pink-600 bg-pink-50 px-2.5 py-0.5 rounded-md border border-pink-200/60">
                          UNIT {unit.number}
                        </span>
                        {isCompleted && (
                          <span className="inline-flex items-center gap-1 text-[11px] font-black text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            Đã hoàn thành
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-tight mt-1 group-hover:text-pink-600 transition-colors">
                        UNIT {unit.number} – {unit.title}
                      </h3>
                      <p className="text-xs text-slate-500 font-bold mt-0.5">
                        {unit.titleVi} • <span className="text-pink-600 font-semibold">{unit.topic}</span>
                      </p>
                    </div>
                  </div>

                  {/* Unit Right Meta & Expand Action */}
                  <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-4 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                    
                    {/* Points and Stars Display */}
                    <div className="text-left sm:text-right">
                      <div className="flex items-center sm:justify-end gap-1.5">
                        <span className="text-xs font-black text-slate-800 bg-slate-100 px-2.5 py-1 rounded-xl border border-slate-200/80">
                          🎯 {unitScore}/600đ
                        </span>
                        {unitScore > 0 && (
                          <div className="flex items-center gap-0.5">
                            {[1, 2, 3].map((star) => (
                              <Star 
                                key={star} 
                                className={`w-4 h-4 ${
                                  (star === 1 && unitScore >= 180) ||
                                  (star === 2 && unitScore >= 360) ||
                                  (star === 3 && unitScore >= 540)
                                    ? 'text-yellow-400 fill-yellow-400' 
                                    : 'text-slate-200'
                                }`} 
                              />
                            ))}
                          </div>
                        )}
                      </div>
                      <p className="text-[11px] font-bold text-slate-500 mt-1">
                        {completedPartsCount > 0 ? `${completedPartsCount}/6 phần đã học` : 'Chưa bắt đầu'}
                      </p>
                    </div>

                    {/* Expand/Collapse Chevron Button */}
                    <button
                      aria-label="Mở rộng Unit"
                      className={`w-10 h-10 rounded-2xl flex items-center justify-center transition-all ${
                        isExpanded 
                          ? 'bg-pink-100 text-pink-700 rotate-180' 
                          : 'bg-slate-100 text-slate-600 group-hover:bg-pink-50 group-hover:text-pink-600'
                      }`}
                    >
                      <ChevronDown className="w-5 h-5 transition-transform" />
                    </button>

                  </div>
                </div>

                {/* Expanded View: The 6 Standard Learning Sections */}
                {isExpanded && (
                  <div className="p-5 sm:p-6 bg-gradient-to-b from-slate-50/50 via-white to-pink-50/20 border-t border-slate-100 space-y-5 animate-in fade-in duration-200">
                    
                    {/* Header info of 6 parts */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-white p-3.5 rounded-2xl border border-slate-200/80 shadow-2xs">
                      <div className="flex items-center gap-2 text-xs font-black text-slate-700">
                        <Sparkles className="w-4 h-4 text-pink-500" />
                        <span>6 Phần học chuẩn duy nhất • Cả 6 phần đều tính điểm (100đ / phần)</span>
                      </div>
                      <button
                        onClick={() => handleOpenUnitSection(unit, 'overview')}
                        className="px-4 py-1.5 bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 text-white rounded-xl text-xs font-black shadow-sm hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Học toàn bộ Unit (600đ) →</span>
                      </button>
                    </div>

                    {/* Grid of 6 Standard Parts */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                      {standardSections.map((section) => {
                        const isSectionDone = section.score >= 80;
                        const isSectionAttempted = section.score > 0;

                        return (
                          <div
                            key={section.id}
                            className={`bg-white rounded-2xl p-4 border-2 ${section.borderCol} shadow-xs hover:shadow-md transition-all duration-200 flex items-center justify-between gap-3 group`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              {/* Large Cute Icon Box */}
                              <div className={`w-12 h-12 rounded-2xl ${section.colorBg} flex items-center justify-center text-2xl shrink-0 border border-slate-200/60 shadow-2xs group-hover:scale-105 transition-transform`}>
                                {section.iconEmoji}
                              </div>

                              {/* Title, Subtitle, Score */}
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <span className="text-[10px] font-black text-slate-400">
                                    Phần {section.number}
                                  </span>
                                  <h4 className="text-sm font-black text-slate-900 leading-tight truncate">
                                    {section.title}
                                  </h4>
                                </div>
                                <p className="text-xs text-slate-500 font-semibold truncate mt-0.5">
                                  {section.subTitle}
                                </p>
                                
                                {/* Points Badge */}
                                <div className="flex items-center gap-2 mt-1.5">
                                  <span className={`text-[11px] font-black px-2 py-0.5 rounded-lg border ${
                                    isSectionDone 
                                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200' 
                                      : isSectionAttempted 
                                      ? 'bg-amber-50 text-amber-800 border-amber-200' 
                                      : 'bg-slate-100 text-slate-600 border-slate-200'
                                  }`}>
                                    {isSectionAttempted ? `${section.score}/${section.maxScore}đ` : 'Chưa học • 100đ'}
                                  </span>
                                  {isSectionDone && (
                                    <span className="inline-flex items-center gap-0.5 text-[10px] font-black text-emerald-600">
                                      <Check className="w-3 h-3 stroke-[3]" /> Hoàn thành
                                    </span>
                                  )}
                                </div>
                              </div>
                            </div>

                            {/* Action Button */}
                            <button
                              onClick={() => handleOpenUnitSection(unit, section.id)}
                              className={`px-3.5 py-2 rounded-xl text-xs font-black shadow-xs hover:scale-105 active:scale-95 transition-all shrink-0 flex items-center gap-1 ${section.btnCol}`}
                            >
                              <span>{isSectionDone ? 'Luyện lại' : 'Vào học'}</span>
                              <span>→</span>
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    {/* Bottom Unit Completion Summary */}
                    <div className="bg-pink-50/70 rounded-2xl p-3.5 border border-pink-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
                      <div className="flex items-center gap-2.5">
                        <Award className="w-6 h-6 text-pink-600 shrink-0" />
                        <div>
                          <p className="text-xs font-black text-slate-800">
                            Tiến trình Unit {unit.number}: <strong className="text-pink-600">{unitScore}/600 điểm</strong> ({Math.round((unitScore / 600) * 100)}%)
                          </p>
                          <p className="text-[11px] text-slate-500 font-semibold">
                            Hoàn thành cả 6 phần với điểm cao để đạt 3 Sao ⭐ và nhận thêm Huy hiệu vinh danh!
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleOpenUnitSection(unit, 'overview')}
                        className="px-4 py-2 bg-white hover:bg-slate-50 text-pink-600 font-black text-xs rounded-xl border border-pink-200 shadow-xs hover:scale-105 active:scale-95 transition-all shrink-0"
                      >
                        Mở tổng quan Unit 📑
                      </button>
                    </div>

                  </div>
                )}

              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
};
