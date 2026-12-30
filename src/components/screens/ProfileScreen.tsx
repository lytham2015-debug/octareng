import React, { useState } from 'react';
import { UserProfile } from '../../types';
import { UserService } from '../../services/UserService';
import { GoogleSheetsService } from '../../services/GoogleSheetsService';
import { OctarMascot } from '../common/OctarMascot';
import { Award, Flame, Coins, Heart, FileSpreadsheet, LogOut, CheckCircle2, User, RefreshCw } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

interface ProfileScreenProps {
  user: UserProfile;
  onUserUpdate: (updated: UserProfile) => void;
  onOpenGasModal: () => void;
  onOpenAuthModal: () => void;
  onLogout?: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  user,
  onUserUpdate,
  onOpenGasModal,
  onOpenAuthModal,
  onLogout
}) => {
  const [syncing, setSyncing] = useState(false);
  const [syncSuccess, setSyncSuccess] = useState(false);
  const gasUrl = GoogleSheetsService.getGasUrl();

  const AVATARS = ['🐙', '🚀', '🦁', '🦊', '🐼', '🦉', '🐯', '🦄'];

  const handleSelectAvatar = (avatar: string) => {
    sounds.playClick();
    const updated = UserService.updateProfile({ avatar });
    onUserUpdate(updated);
  };

  const handleManualSync = async () => {
    sounds.playClick();
    setSyncing(true);
    setSyncSuccess(false);

    const success = await GoogleSheetsService.syncStudentToSheet(user);
    setSyncing(false);

    if (success) {
      setSyncSuccess(true);
      sounds.playCorrect();
      setTimeout(() => setSyncSuccess(false), 3000);
    } else {
      alert('Chưa kết nối được Google Sheets. Bạn hãy kiểm tra lại URL trong phần Cấu hình Sheets nhé!');
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      
      {/* Profile Header Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-pink-100/90 text-center relative space-y-4">
        
        {/* Decorative corner stars */}
        <span className="absolute top-4 left-4 text-xl opacity-40 select-none">⭐</span>
        <span className="absolute top-4 right-4 text-xl opacity-40 select-none">✨</span>

        {/* Current Avatar with Active Frame if equipped */}
        <div className="relative inline-block">
          <div className={`w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-br from-pink-100 to-rose-100 flex items-center justify-center text-5xl sm:text-6xl shadow-xl mx-auto hover:scale-105 transition-transform ${
            user.activeFrame === 'avatar_frame_special'
              ? 'border-4 border-amber-400 ring-4 ring-yellow-300 ring-offset-2 ring-offset-white shadow-amber-200 animate-pulse'
              : 'border-4 border-pink-500'
          }`}>
            {user.avatar || '🐙'}
          </div>
          <span className="absolute -bottom-2 -right-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-black text-xs px-3 py-1 rounded-full border-2 border-white shadow-md">
            Lv.{user.level}
          </span>
          {user.activeFrame === 'avatar_frame_special' && (
            <span className="absolute -top-3 -right-2 bg-gradient-to-r from-yellow-400 to-amber-500 text-amber-950 font-black text-[10px] px-2 py-0.5 rounded-full border border-yellow-200 shadow-sm">
              👑 Khung VIP
            </span>
          )}
        </div>

        <div>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900">{user.fullName}</h2>
          {user.activeTitle ? (
            <div className="inline-block bg-gradient-to-r from-pink-100 via-rose-100 to-amber-100 border border-pink-300 text-pink-900 font-black text-xs px-3 py-1 rounded-full shadow-xs mt-1">
              {user.activeTitle}
            </div>
          ) : (
            <p className="text-xs sm:text-sm text-pink-600 font-bold mt-0.5">{user.className} • {user.email}</p>
          )}
          {user.activeTitle && (
            <p className="text-xs text-slate-500 font-bold mt-0.5">{user.className} • {user.email}</p>
          )}
          <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 bg-pink-50/80 border border-pink-200 rounded-full text-xs font-bold text-slate-700">
            <span>👩‍🏫</span>
            <span>Giáo viên hướng dẫn: <strong className="text-pink-800 font-black">Lý Thị Thanh Thúy-Môn Tin học</strong></span>
          </div>
        </div>

        {/* Choose Avatar row */}
        <div className="pt-2">
          <p className="text-xs font-black text-slate-500 mb-2.5">Đổi Linh Vật Đại Diện:</p>
          <div className="flex items-center justify-center gap-2 flex-wrap max-w-sm mx-auto">
            {AVATARS.map((av) => (
              <button
                key={av}
                onClick={() => handleSelectAvatar(av)}
                className={`w-11 h-11 rounded-2xl text-2xl flex items-center justify-center transition-all ${
                  user.avatar === av
                    ? 'bg-pink-500 border-2 border-pink-700 scale-110 shadow-md ring-4 ring-pink-200 text-white'
                    : 'bg-slate-100 hover:bg-pink-50 hover:scale-105 border border-slate-200/80'
                }`}
              >
                {av}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="bg-gradient-to-br from-amber-50 to-orange-50/80 p-4 rounded-3xl shadow-xs border-2 border-amber-200 text-center space-y-1 hover:-translate-y-0.5 transition-transform">
          <Flame className="w-6 h-6 text-orange-500 mx-auto fill-orange-500" />
          <span className="text-[10px] font-black text-amber-800 uppercase tracking-wider block">Chuỗi Ngày</span>
          <p className="text-base sm:text-lg font-black text-slate-900">🔥 {user.streak} ngày</p>
        </div>

        <div className="bg-gradient-to-br from-yellow-50 to-amber-50/80 p-4 rounded-3xl shadow-xs border-2 border-yellow-200 text-center space-y-1 hover:-translate-y-0.5 transition-transform">
          <Award className="w-6 h-6 text-amber-600 mx-auto" />
          <span className="text-[10px] font-black text-amber-800 uppercase tracking-wider block">Điểm XP</span>
          <p className="text-base sm:text-lg font-black text-slate-900">⭐ {user.xp} XP</p>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-teal-50/80 p-4 rounded-3xl shadow-xs border-2 border-emerald-200 text-center space-y-1 hover:-translate-y-0.5 transition-transform">
          <Coins className="w-6 h-6 text-amber-500 mx-auto fill-amber-400" />
          <span className="text-[10px] font-black text-emerald-800 uppercase tracking-wider block">Số Xu</span>
          <p className="text-base sm:text-lg font-black text-slate-900">🪙 {user.coins}</p>
        </div>

        <div className="bg-gradient-to-br from-pink-50 to-rose-50/80 p-4 rounded-3xl shadow-xs border-2 border-pink-200 text-center space-y-1 hover:-translate-y-0.5 transition-transform">
          <Heart className="w-6 h-6 text-rose-500 mx-auto fill-rose-500" />
          <span className="text-[10px] font-black text-pink-800 uppercase tracking-wider block">Trái Tim</span>
          <p className="text-base sm:text-lg font-black text-slate-900">💖 {user.hearts} / 5</p>
        </div>
      </div>

      {/* 🏆 Unlocked Items & Badges Showcase */}
      <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-slate-200/90 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-black text-slate-900 text-sm sm:text-base flex items-center gap-2">
            <span>🎁</span>
            <span>Kho Đồ & Danh Hiệu Đã Đổi</span>
          </h3>
          <span className="text-xs font-bold text-pink-600 bg-pink-50 px-3 py-1 rounded-xl border border-pink-200">
            {(user.unlockedItems || []).length} vật phẩm
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className={`p-3 rounded-2xl border text-center space-y-1.5 transition-all ${
            (user.streakFreezeCount || 0) > 0 ? 'bg-blue-50/80 border-blue-200 text-blue-950' : 'bg-slate-50 border-slate-200 opacity-50'
          }`}>
            <span className="text-2xl block">🛡️</span>
            <p className="text-xs font-black">Bảo Vệ Streak</p>
            <span className="text-[10px] font-bold text-slate-500 block">
              {(user.streakFreezeCount || 0) > 0 ? `Có ${user.streakFreezeCount} khiên` : 'Chưa đổi'}
            </span>
          </div>

          <div className={`p-3 rounded-2xl border text-center space-y-1.5 transition-all ${
            (user.unlockedItems || []).includes('reward_special_badge') ? 'bg-amber-50/80 border-amber-200 text-amber-950' : 'bg-slate-50 border-slate-200 opacity-50'
          }`}>
            <span className="text-2xl block">⭐</span>
            <p className="text-xs font-black">Ngôi Sao VIP</p>
            <span className="text-[10px] font-bold text-slate-500 block">
              {(user.unlockedItems || []).includes('reward_special_badge') ? 'Đã mở khóa ✓' : 'Chưa đổi'}
            </span>
          </div>

          <div className={`p-3 rounded-2xl border text-center space-y-1.5 transition-all ${
            (user.unlockedItems || []).includes('reward_profile_frame') ? 'bg-purple-50/80 border-purple-200 text-purple-950' : 'bg-slate-50 border-slate-200 opacity-50'
          }`}>
            <span className="text-2xl block">🎨</span>
            <p className="text-xs font-black">Khung Hoàng Kim</p>
            <span className="text-[10px] font-bold text-slate-500 block">
              {(user.unlockedItems || []).includes('reward_profile_frame') ? 'Đang trang bị ✓' : 'Chưa đổi'}
            </span>
          </div>

          <div className={`p-3 rounded-2xl border text-center space-y-1.5 transition-all ${
            (user.unlockedItems || []).includes('reward_unit_trophy') ? 'bg-yellow-50/80 border-yellow-200 text-yellow-950' : 'bg-slate-50 border-slate-200 opacity-50'
          }`}>
            <span className="text-2xl block">🏆</span>
            <p className="text-xs font-black">Cúp Unit Master</p>
            <span className="text-[10px] font-bold text-slate-500 block">
              {(user.unlockedItems || []).includes('reward_unit_trophy') ? 'Đã vinh danh ✓' : 'Chưa đổi'}
            </span>
          </div>

          <div className={`p-3 rounded-2xl border text-center space-y-1.5 transition-all ${
            (user.unlockedItems || []).includes('reward_super_learner_badge') ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950' : 'bg-slate-50 border-slate-200 opacity-50'
          }`}>
            <span className="text-2xl block">👑</span>
            <p className="text-xs font-black">Siêu Chăm Học</p>
            <span className="text-[10px] font-bold text-slate-500 block">
              {(user.unlockedItems || []).includes('reward_super_learner_badge') ? 'Đã nhận ✓' : 'Chưa đổi'}
            </span>
          </div>

          <div className={`p-3 rounded-2xl border text-center space-y-1.5 transition-all ${
            (user.unlockedItems || []).includes('reward_special_title') ? 'bg-pink-50/80 border-pink-200 text-pink-950' : 'bg-slate-50 border-slate-200 opacity-50'
          }`}>
            <span className="text-2xl block">🌟</span>
            <p className="text-xs font-black">Đại Sứ Octar</p>
            <span className="text-[10px] font-bold text-slate-500 block">
              {(user.unlockedItems || []).includes('reward_special_title') ? 'Đang kích hoạt ✓' : 'Chưa đổi'}
            </span>
          </div>
        </div>
      </div>

      {/* 🪙 MỐC CHINH PHỤC XU SHOWCASE */}
      <div className="bg-gradient-to-b from-white via-amber-50/20 to-white rounded-3xl p-6 shadow-lg border-2 border-amber-200/90 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-black text-slate-900 text-sm sm:text-base flex items-center gap-2">
            <span>🪙</span>
            <span>Mốc Chinh Phục Xu & Danh Hiệu</span>
          </h3>
          <span className="text-xs font-black text-amber-700 bg-amber-100 px-3 py-1 rounded-xl border border-amber-300">
            {user.coins} Xu hiện có
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Mốc 500 Xu */}
          {(() => {
            const unlocked = (user.unlockedCoinMilestones || []).includes('milestone_coins_500') || (user.badges || []).includes('badge_hardworking') || user.coins >= 500;
            return (
              <div className={`p-3.5 rounded-2xl border-2 text-center space-y-1.5 transition-all ${
                unlocked ? 'bg-amber-50 border-amber-300 text-amber-950 shadow-sm' : 'bg-slate-50 border-slate-200 opacity-60'
              }`}>
                <div className="flex items-center justify-between text-[10px] font-black">
                  <span className="bg-amber-500/20 text-amber-900 px-2 py-0.5 rounded-md">500 Xu</span>
                  <span>{unlocked ? '✓ Đã đạt' : `🔒 Thiếu ${Math.max(0, 500 - user.coins)} Xu`}</span>
                </div>
                <span className="text-3xl block">⭐</span>
                <p className="text-xs font-black">Huy hiệu "Chăm chỉ"</p>
                <p className="text-[10px] text-slate-500 font-medium">{unlocked ? 'Đã lưu vào tài khoản' : 'Tích lũy 500 Xu'}</p>
              </div>
            );
          })()}

          {/* Mốc 1000 Xu */}
          {(() => {
            const titleCode = '🏆 Bậc thầy chăm học';
            const unlocked = (user.unlockedCoinMilestones || []).includes('milestone_coins_1000') || user.activeTitle === titleCode || user.coins >= 1000;
            const isEquipped = user.activeTitle === titleCode;
            return (
              <div className={`p-3.5 rounded-2xl border-2 text-center space-y-1.5 transition-all ${
                unlocked ? 'bg-yellow-50 border-yellow-300 text-yellow-950 shadow-sm' : 'bg-slate-50 border-slate-200 opacity-60'
              }`}>
                <div className="flex items-center justify-between text-[10px] font-black">
                  <span className="bg-yellow-500/20 text-yellow-900 px-2 py-0.5 rounded-md">1.000 Xu</span>
                  <span>{unlocked ? '✓ Đã đạt' : `🔒 Thiếu ${Math.max(0, 1000 - user.coins)} Xu`}</span>
                </div>
                <span className="text-3xl block">🏆</span>
                <p className="text-xs font-black">Bậc Thầy Chăm Học</p>
                {unlocked ? (
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      const updated = UserService.updateProfile({ activeTitle: isEquipped ? undefined : titleCode });
                      onUserUpdate(updated);
                    }}
                    className={`w-full text-[10px] font-black py-1 px-2 rounded-lg transition-colors cursor-pointer ${
                      isEquipped ? 'bg-emerald-600 text-white' : 'bg-yellow-500 hover:bg-yellow-600 text-white'
                    }`}
                  >
                    {isEquipped ? 'Đang dùng ✓' : 'Trang bị danh hiệu'}
                  </button>
                ) : (
                  <p className="text-[10px] text-slate-500 font-medium">Tích lũy 1.000 Xu</p>
                )}
              </div>
            );
          })()}

          {/* Mốc 2000 Xu */}
          {(() => {
            const titleCode = '👑 Nhà chinh phục tiếng Anh';
            const unlocked = (user.unlockedCoinMilestones || []).includes('milestone_coins_2000') || user.activeTitle === titleCode || user.coins >= 2000;
            const isEquipped = user.activeTitle === titleCode;
            return (
              <div className={`p-3.5 rounded-2xl border-2 text-center space-y-1.5 transition-all ${
                unlocked ? 'bg-purple-50 border-purple-300 text-purple-950 shadow-sm' : 'bg-slate-50 border-slate-200 opacity-60'
              }`}>
                <div className="flex items-center justify-between text-[10px] font-black">
                  <span className="bg-purple-500/20 text-purple-900 px-2 py-0.5 rounded-md">2.000 Xu</span>
                  <span>{unlocked ? '✓ Đã đạt' : `🔒 Thiếu ${Math.max(0, 2000 - user.coins)} Xu`}</span>
                </div>
                <span className="text-3xl block">👑</span>
                <p className="text-xs font-black">Nhà Chinh Phục</p>
                {unlocked ? (
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      const updated = UserService.updateProfile({ activeTitle: isEquipped ? undefined : titleCode });
                      onUserUpdate(updated);
                    }}
                    className={`w-full text-[10px] font-black py-1 px-2 rounded-lg transition-colors cursor-pointer ${
                      isEquipped ? 'bg-emerald-600 text-white' : 'bg-purple-600 hover:bg-purple-700 text-white'
                    }`}
                  >
                    {isEquipped ? 'Đang dùng ✓' : 'Trang bị danh hiệu'}
                  </button>
                ) : (
                  <p className="text-[10px] text-slate-500 font-medium">Tích lũy 2.000 Xu</p>
                )}
              </div>
            );
          })()}

          {/* Mốc 5000 Xu */}
          {(() => {
            const titleCode = '🌟 Siêu sao tiếng Anh';
            const unlocked = (user.unlockedCoinMilestones || []).includes('milestone_coins_5000') || user.activeTitle === titleCode || user.coins >= 5000;
            const isEquipped = user.activeTitle === titleCode;
            return (
              <div className={`p-3.5 rounded-2xl border-2 text-center space-y-1.5 transition-all ${
                unlocked ? 'bg-rose-50 border-rose-300 text-rose-950 shadow-sm' : 'bg-slate-50 border-slate-200 opacity-60'
              }`}>
                <div className="flex items-center justify-between text-[10px] font-black">
                  <span className="bg-rose-500/20 text-rose-900 px-2 py-0.5 rounded-md">5.000 Xu</span>
                  <span>{unlocked ? '✓ Đã đạt' : `🔒 Thiếu ${Math.max(0, 5000 - user.coins)} Xu`}</span>
                </div>
                <span className="text-3xl block">🌟</span>
                <p className="text-xs font-black">Siêu Sao Tiếng Anh</p>
                {unlocked ? (
                  <button
                    type="button"
                    onClick={() => {
                      sounds.playClick();
                      const updated = UserService.updateProfile({ activeTitle: isEquipped ? undefined : titleCode });
                      onUserUpdate(updated);
                    }}
                    className={`w-full text-[10px] font-black py-1 px-2 rounded-lg transition-colors cursor-pointer ${
                      isEquipped ? 'bg-emerald-600 text-white' : 'bg-rose-600 hover:bg-rose-700 text-white'
                    }`}
                  >
                    {isEquipped ? 'Đang dùng ✓' : 'Trang bị danh hiệu'}
                  </button>
                ) : (
                  <p className="text-[10px] text-slate-500 font-medium">Tích lũy 5.000 Xu</p>
                )}
              </div>
            );
          })()}
        </div>
      </div>

      {/* Google Sheets Sync Status Box */}
      <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-slate-200/90 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-600 shrink-0">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-black text-slate-900 text-sm sm:text-base">Trạng Thái Google Sheets</h3>
              <p className="text-xs text-slate-500 font-medium mt-0.5">
                {gasUrl ? 'Đã liên kết với Google Apps Script' : 'Chưa cấu hình URL Google Sheets'}
              </p>
            </div>
          </div>

          <button
            onClick={() => { sounds.playClick(); onOpenGasModal(); }}
            className="text-xs font-black text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-3.5 py-2 rounded-xl border border-indigo-200 shadow-xs transition-colors shrink-0"
          >
            Cấu hình
          </button>
        </div>

        <div className="pt-2">
          <button
            onClick={handleManualSync}
            disabled={syncing}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs sm:text-sm py-3.5 rounded-2xl shadow-md border-b-4 border-emerald-800 active:translate-y-1 transition-all flex items-center justify-center gap-2"
          >
            {syncing ? <RefreshCw className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
            <span>{syncing ? 'Đang đồng bộ dữ liệu...' : syncSuccess ? 'Đồng bộ Google Sheets Thành Công! ✓' : 'Đồng Bộ Ngay Lên Google Sheets'}</span>
          </button>
        </div>
      </div>

      {/* Account Settings & Logout */}
      <div className="bg-white rounded-3xl p-6 shadow-lg border-2 border-slate-200/90 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h4 className="font-black text-slate-900 text-sm">Tài Khoản Học Sinh</h4>
          <p className="text-xs text-slate-500 font-medium">{user.email}</p>
        </div>

        <div className="flex items-center gap-3 w-full sm:w-auto">
          <button
            onClick={() => { sounds.playClick(); onOpenAuthModal(); }}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-xs px-4 py-2.5 rounded-2xl border border-slate-200 transition-colors"
          >
            <User className="w-4 h-4" />
            <span>Đổi Tài Khoản</span>
          </button>

          <button
            onClick={() => {
              sounds.playClick();
              UserService.logout();
              if (onLogout) onLogout();
            }}
            className="flex-1 sm:flex-initial flex items-center justify-center gap-2 bg-rose-50 hover:bg-rose-100 text-rose-700 font-black text-xs px-4 py-2.5 rounded-2xl border border-rose-200 transition-colors"
          >
            <LogOut className="w-4 h-4" />
            <span>Đăng Xuất</span>
          </button>
        </div>
      </div>

    </div>
  );
};
