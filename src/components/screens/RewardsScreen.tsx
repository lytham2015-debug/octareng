import React, { useState, useEffect } from 'react';
import { UserProfile, CoinMilestone } from '../../types';
import { UserService } from '../../services/UserService';
import { 
  ShoppingBag, 
  Heart, 
  Shield, 
  Sparkles, 
  Gift, 
  CheckCircle2, 
  Coins, 
  Award, 
  Star, 
  Palette, 
  Trophy, 
  Crown, 
  X, 
  AlertCircle,
  Check,
  Lock,
  Flame,
  Zap,
  Target
} from 'lucide-react';
import { sounds } from '../../utils/soundEffects';
import { triggerConfetti, fireCoinsBurst } from '../../utils/confetti';

interface RewardsScreenProps {
  user: UserProfile;
  onUserUpdate: (updated: UserProfile) => void;
  onOpenHeartModal: () => void;
}

export interface ShopRewardItem {
  id: string;
  title: string;
  rewardType: 'HEARTS' | 'STREAK_FREEZE' | 'SPECIAL_BADGE' | 'PROFILE_FRAME' | 'UNIT_TROPHY' | 'SUPER_LEARNER_BADGE' | 'SPECIAL_TITLE';
  description: string;
  costCoins: number;
  icon: any;
  iconEmoji: string;
  color: string;
  bgColor: string;
  badgeTag: string;
  oneTimeOnly?: boolean;
}

// 🪙 4 Cột Mốc Chinh Phục Xu Danh Giá
export const COIN_MILESTONES: CoinMilestone[] = [
  {
    id: 'milestone_coins_500',
    targetCoins: 500,
    rewardType: 'BADGE',
    title: 'Mốc 500 Xu',
    rewardName: 'Huy hiệu “Chăm chỉ”',
    rewardCode: 'badge_hardworking',
    iconEmoji: '⭐',
    description: 'Chứng nhận học sinh chuyên cần, nỗ lực tích lũy 500 Xu qua các bài học và thử thách.',
    color: 'text-amber-500',
    bgColor: 'from-amber-500/20 via-yellow-400/20 to-amber-500/20',
    borderColor: 'border-amber-400'
  },
  {
    id: 'milestone_coins_1000',
    targetCoins: 1000,
    rewardType: 'TITLE',
    title: 'Mốc 1.000 Xu',
    rewardName: 'Danh hiệu “Bậc thầy chăm học”',
    rewardCode: '🏆 Bậc thầy chăm học',
    iconEmoji: '🏆',
    description: 'Vinh danh Bậc thầy chăm học xuất sắc với cột mốc 1.000 Xu tích lũy vẻ vang.',
    color: 'text-yellow-600',
    bgColor: 'from-yellow-500/20 via-amber-400/20 to-yellow-500/20',
    borderColor: 'border-yellow-400'
  },
  {
    id: 'milestone_coins_2000',
    targetCoins: 2000,
    rewardType: 'TITLE',
    title: 'Mốc 2.000 Xu',
    rewardName: 'Danh hiệu “Nhà chinh phục tiếng Anh”',
    rewardCode: '👑 Nhà chinh phục tiếng Anh',
    iconEmoji: '👑',
    description: 'Khẳng định đẳng cấp Nhà chinh phục tiếng Anh kiên cường với 2.000 Xu tích lũy.',
    color: 'text-purple-600',
    bgColor: 'from-purple-500/20 via-pink-400/20 to-purple-500/20',
    borderColor: 'border-purple-400'
  },
  {
    id: 'milestone_coins_5000',
    targetCoins: 5000,
    rewardType: 'TITLE',
    title: 'Mốc 5.000 Xu',
    rewardName: 'Danh hiệu “Siêu sao tiếng Anh”',
    rewardCode: '🌟 Siêu sao tiếng Anh',
    iconEmoji: '🌟',
    description: 'Đỉnh cao vinh quang! Biểu tượng Siêu sao tiếng Anh kiệt xuất với 5.000 Xu tích lũy huyền thoại.',
    color: 'text-rose-600',
    bgColor: 'from-rose-500/20 via-pink-400/20 to-amber-400/20',
    borderColor: 'border-rose-400'
  }
];


export const RewardsScreen: React.FC<RewardsScreenProps> = ({
  user,
  onUserUpdate,
  onOpenHeartModal
}) => {
  const [successToast, setSuccessToast] = useState<{ title: string; message: string; coinsSpent: number } | null>(null);
  const [errorToast, setErrorToast] = useState<{ title: string; missingCoins?: number; message?: string } | null>(null);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [activeRewardFilter, setActiveRewardFilter] = useState<'ALL' | 'OWNED' | 'LOCKED'>('ALL');
  const [isTrophyModalOpen, setIsTrophyModalOpen] = useState<boolean>(false);
  const [isHeartRewardModalOpen, setIsHeartRewardModalOpen] = useState<boolean>(false);
  const [isBadgeModalOpen, setIsBadgeModalOpen] = useState<boolean>(false);
  const [selectedBadgeReward, setSelectedBadgeReward] = useState<ShopRewardItem | null>(null);
  const [celebratedMilestone, setCelebratedMilestone] = useState<CoinMilestone | null>(null);

  // Helper to check if a milestone is unlocked
  const isMilestoneUnlocked = (milestone: CoinMilestone): boolean => {
    const currentUnlocked = user.unlockedCoinMilestones || [];
    if (currentUnlocked.includes(milestone.id)) return true;
    if (user.coins >= milestone.targetCoins) return true;
    if (milestone.rewardType === 'BADGE' && (user.badges || []).includes(milestone.rewardCode)) return true;
    if (milestone.rewardType === 'TITLE' && user.activeTitle === milestone.rewardCode) return true;
    return false;
  };

  // Check unlocked milestones count
  const unlockedMilestonesCount = COIN_MILESTONES.filter(m => isMilestoneUnlocked(m)).length;

  // Auto-detect and award newly reached milestones
  useEffect(() => {
    const currentUnlocked = user.unlockedCoinMilestones || [];
    const newlyReached: CoinMilestone[] = [];
    let updatedBadges = [...(user.badges || [])];
    let updatedTitle = user.activeTitle;

    COIN_MILESTONES.forEach(milestone => {
      if (user.coins >= milestone.targetCoins && !currentUnlocked.includes(milestone.id)) {
        newlyReached.push(milestone);
        if (milestone.rewardType === 'BADGE' && !updatedBadges.includes(milestone.rewardCode)) {
          updatedBadges.push(milestone.rewardCode);
        }
        if (milestone.rewardType === 'TITLE' && !updatedTitle) {
          updatedTitle = milestone.rewardCode;
        }
      }
    });

    if (newlyReached.length > 0) {
      const nextUnlockedMilestones = Array.from(new Set([...currentUnlocked, ...newlyReached.map(m => m.id)]));
      const updated = UserService.updateProfile({
        unlockedCoinMilestones: nextUnlockedMilestones,
        badges: updatedBadges,
        activeTitle: updatedTitle
      });
      onUserUpdate(updated);

      // Celebrate the highest newly reached milestone
      const topMilestone = newlyReached[newlyReached.length - 1];
      setCelebratedMilestone(topMilestone);
      sounds.playReward();
      triggerConfetti();
      fireCoinsBurst();
    }
  }, [user.coins, user.unlockedCoinMilestones]);

  const handleOpenMilestoneModal = (milestone: CoinMilestone) => {
    setCelebratedMilestone(milestone);
    sounds.playReward();
    triggerConfetti();
  };

  const handleToggleActiveTitle = (titleName: string) => {
    sounds.playClick();
    const newTitle = user.activeTitle === titleName ? undefined : titleName;
    const updated = UserService.updateProfile({ activeTitle: newTitle });
    onUserUpdate(updated);
    if (newTitle) {
      sounds.playReward();
      triggerConfetti();
      setSuccessToast({
        title: 'Đã kích hoạt danh hiệu!',
        message: `Danh hiệu "${titleName}" hiện đang hiển thị cùng tên bạn trong hồ sơ.`,
        coinsSpent: 0
      });
      setTimeout(() => setSuccessToast(null), 4000);
    }
  };

  // Helper to open trophy popup modal with sound and sparkles
  const handleOpenTrophyModal = (trophyItem?: ShopRewardItem) => {
    sounds.playReward();
    setIsTrophyModalOpen(true);
    triggerConfetti();
  };

  // Helper to open heart popup modal with sound and sparkles
  const handleOpenHeartRewardModal = () => {
    sounds.playReward();
    setIsHeartRewardModalOpen(true);
  };

  // Helper to open badge popup modal with sound and sparkles
  const handleOpenBadgeModal = (badgeItem: ShopRewardItem) => {
    setSelectedBadgeReward(badgeItem);
    setIsBadgeModalOpen(true);
    sounds.playReward();
    triggerConfetti();
  };

  // Daily missions list
  const missions = [
    { id: 'm1', title: 'Hoàn thành 1 bài học Tiếng Anh hôm nay', rewardCoins: 20, completed: user.completedLessons.length >= 1 },
    { id: 'm2', title: 'Duy trì Chuỗi Ngày Học (Streak)', rewardCoins: 30, completed: user.streak >= 1 },
    { id: 'm3', title: 'Hỏi bài Gia sư AI Octar', rewardCoins: 15, completed: true },
  ];

  // 🎁 7 Requested Exchange Items
  const rewardCatalog: ShopRewardItem[] = [
    {
      id: 'reward_hearts_5',
      title: '5 Lượt học (Trái Tim)',
      rewardType: 'HEARTS',
      description: 'Hồi phục ngay lập tức 5 Trái Tim để tiếp tục học tập và làm bài tập.',
      costCoins: 30,
      icon: Heart,
      iconEmoji: '❤️',
      color: 'text-rose-500',
      bgColor: 'bg-rose-50 border-rose-200',
      badgeTag: '❤️ 5 Lượt học',
      oneTimeOnly: false
    },
    {
      id: 'reward_streak_freeze',
      title: 'Bảo vệ Streak 1 ngày',
      rewardType: 'STREAK_FREEZE',
      description: 'Giữ an toàn chuỗi Streak nếu bạn bận hoặc không kịp vào học 1 ngày.',
      costCoins: 50,
      icon: Shield,
      iconEmoji: '🛡️',
      color: 'text-blue-500',
      bgColor: 'bg-blue-50 border-blue-200',
      badgeTag: '🛡️ Bảo vệ Streak',
      oneTimeOnly: false
    },
    {
      id: 'reward_special_badge',
      title: 'Huy hiệu Ngôi Sao Đặc Biệt',
      rewardType: 'SPECIAL_BADGE',
      description: 'Mở khóa huy hiệu ⭐ Ngôi Sao Octar tỏa sáng lấp lánh trong hồ sơ cá nhân.',
      costCoins: 80,
      icon: Star,
      iconEmoji: '⭐',
      color: 'text-amber-500',
      bgColor: 'bg-amber-50 border-amber-200',
      badgeTag: '⭐ Huy hiệu VIP',
      oneTimeOnly: true
    },
    {
      id: 'reward_profile_frame',
      title: 'Khung hồ sơ Đặc Biệt',
      rewardType: 'PROFILE_FRAME',
      description: 'Trang hoàng ảnh đại diện với khung viền Hoàng Kim rực rỡ và nổi bật.',
      costCoins: 100,
      icon: Palette,
      iconEmoji: '🎨',
      color: 'text-purple-500',
      bgColor: 'bg-purple-50 border-purple-200',
      badgeTag: '🎨 Khung viền VIP',
      oneTimeOnly: true
    },
    {
      id: 'reward_unit_trophy',
      title: 'Cúp Chinh Phục Unit',
      rewardType: 'UNIT_TROPHY',
      description: 'Cúp Vinh Danh 🏆 tượng trưng cho bản lĩnh chinh phục trọn vẹn các Unit Tiếng Anh.',
      costCoins: 150,
      icon: Trophy,
      iconEmoji: '🏆',
      color: 'text-yellow-600',
      bgColor: 'bg-yellow-50 border-yellow-200',
      badgeTag: '🏆 Cúp Vinh Danh',
      oneTimeOnly: true
    },
    {
      id: 'reward_super_learner_badge',
      title: 'Huy hiệu Siêu Chăm Học',
      rewardType: 'SUPER_LEARNER_BADGE',
      description: 'Huy hiệu Vương Miện 👑 chứng nhận học sinh xuất sắc, kiên trì và chăm chỉ nhất.',
      costCoins: 200,
      icon: Crown,
      iconEmoji: '👑',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50 border-emerald-200',
      badgeTag: '👑 Siêu Chăm Học',
      oneTimeOnly: true
    },
    {
      id: 'reward_special_title',
      title: 'Danh hiệu Đặc Biệt',
      rewardType: 'SPECIAL_TITLE',
      description: 'Danh hiệu "🌟 Đại Sứ Anh Ngữ Octar" danh giá bậc nhất hiển thị cùng tên bạn.',
      costCoins: 300,
      icon: Sparkles,
      iconEmoji: '🌟',
      color: 'text-pink-600',
      bgColor: 'bg-pink-50 border-pink-200',
      badgeTag: '🌟 Danh hiệu VIP',
      oneTimeOnly: true
    }
  ];

  // Check item ownership helper
  const checkIsOwned = (item: ShopRewardItem): boolean => {
    const userUnlocked = user.unlockedItems || [];
    if (item.rewardType === 'STREAK_FREEZE') {
      return (user.streakFreezeCount || 0) > 0 || userUnlocked.includes(item.id);
    }
    if (item.rewardType === 'HEARTS') {
      return user.hearts >= user.maxHearts;
    }
    return userUnlocked.includes(item.id);
  };

  // Check if student has unlocked all unique one-time items
  const oneTimeRewards = rewardCatalog.filter(item => item.oneTimeOnly);
  const userUnlocked = user.unlockedItems || [];
  const ownedOneTimeRewardsCount = oneTimeRewards.filter(item => userUnlocked.includes(item.id)).length;
  const isAllCurrentRewardsOwned = ownedOneTimeRewardsCount === oneTimeRewards.length;

  // Helper to handle exchange with double-click / double-deduction protection
  const handleExchangeReward = (item: ShopRewardItem) => {
    if (isProcessing) return; // Prevent double-clicking / rapid submit

    sounds.playClick();

    // Check if user already owns this one-time reward (prevent double deduction)
    if (item.oneTimeOnly && userUnlocked.includes(item.id)) {
      sounds.playClick();
      setErrorToast({
        title: `Bạn đã sở hữu "${item.title}" rồi!`,
        message: 'Phần thưởng này đã được lưu vĩnh viễn trong tài khoản của bạn và không bị trừ Xu lại.'
      });
      setTimeout(() => setErrorToast(null), 4000);
      return;
    }

    // Check if user is trying to refill hearts when already at max
    if (item.rewardType === 'HEARTS' && user.hearts >= user.maxHearts) {
      sounds.playClick();
      setErrorToast({
        title: 'Trái tim của bạn đã đầy (5/5)!',
        message: 'Bạn chưa cần đổi lượt học lúc này. Hãy giữ Xu để tích lũy hoặc đổi Bảo vệ Streak nhé!'
      });
      setTimeout(() => setErrorToast(null), 4000);
      return;
    }

    // Check if user has enough coins
    if (user.coins < item.costCoins) {
      const missing = item.costCoins - user.coins;
      sounds.playWrong();
      setErrorToast({
        title: `Chưa đủ Xu để đổi "${item.title}"`,
        missingCoins: missing,
        message: `Bạn còn thiếu ${missing} Xu nữa. Hãy luyện nói, trò chuyện với AI Teacher hoặc làm bài tập để nhận thêm Xu nhé!`
      });
      setTimeout(() => setErrorToast(null), 4500);
      return;
    }

    setIsProcessing(true);

    try {
      // Perform purchase & update user profile accordingly
      const newCoins = user.coins - item.costCoins;
      const newUnlocked = Array.from(new Set([...userUnlocked, item.id]));
      const updates: Partial<UserProfile> = {
        coins: newCoins,
        unlockedItems: newUnlocked
      };

      let toastMsg = '';

      switch (item.rewardType) {
        case 'HEARTS':
          updates.hearts = user.maxHearts;
          toastMsg = 'Bạn đã hồi đầy 5 Trái Tim sẵn sàng tiếp tục bài học!';
          break;

        case 'STREAK_FREEZE':
          updates.streakFreezeCount = (user.streakFreezeCount || 0) + 1;
          toastMsg = `Đã thêm 1 Khiên Bảo vệ Streak! (Hiện có: ${updates.streakFreezeCount} khiên)`;
          break;

        case 'SPECIAL_BADGE':
          updates.badges = Array.from(new Set([...(user.badges || []), 'badge_special_star']));
          toastMsg = 'Đã mở khóa Huy hiệu ⭐ Ngôi Sao Octar trong bộ sưu tập!';
          break;

        case 'PROFILE_FRAME':
          updates.activeFrame = 'avatar_frame_special';
          toastMsg = 'Đã trang bị Khung hồ sơ Hoàng Kim Đặc Biệt cho Avatar!';
          break;

        case 'UNIT_TROPHY':
          updates.badges = Array.from(new Set([...(user.badges || []), 'trophy_unit_master']));
          toastMsg = 'Đã nhận Cúp Chinh phục Unit 🏆 ghi danh bảng vàng!';
          break;

        case 'SUPER_LEARNER_BADGE':
          updates.badges = Array.from(new Set([...(user.badges || []), 'badge_super_learner']));
          toastMsg = 'Chúc mừng bạn nhận Huy hiệu Vương Miện Siêu Chăm Học 👑!';
          break;

        case 'SPECIAL_TITLE':
          updates.activeTitle = '🌟 Đại Sứ Anh Ngữ Octar';
          toastMsg = 'Đã nhận Danh hiệu "🌟 Đại Sứ Anh Ngữ Octar" hiển thị trang trọng!';
          break;
      }

      const updated = UserService.updateProfile(updates);
      sounds.playReward();
      triggerConfetti();
      fireCoinsBurst();
      onUserUpdate(updated);

      // Show celebration Toast
      setErrorToast(null);
      setSuccessToast({
        title: '🎉 Đổi thưởng thành công! Chúc mừng bạn!',
        message: toastMsg,
        coinsSpent: item.costCoins
      });

      setTimeout(() => {
        setSuccessToast(null);
      }, 5500);
    } finally {
      setTimeout(() => {
        setIsProcessing(false);
      }, 600);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12 relative">

      {/* Floating Success Notification Toast */}
      {successToast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-11/12 max-w-md animate-bounce-in shadow-2xl">
          <div className="bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 rounded-3xl p-4 text-white border-2 border-emerald-200 shadow-2xl flex items-center gap-3.5 backdrop-blur-md">
            <div className="w-12 h-12 rounded-2xl bg-white/25 flex items-center justify-center text-2xl shrink-0 border border-white/40 shadow-inner animate-pulse">
              🎁
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-200 shrink-0" />
                <h4 className="text-sm sm:text-base font-black text-white truncate drop-shadow-xs">
                  {successToast.title}
                </h4>
              </div>
              <p className="text-xs text-emerald-100 font-bold mt-0.5 leading-snug">
                {successToast.message}
              </p>
              <div className="inline-flex items-center gap-1 text-[11px] font-black text-emerald-950 bg-emerald-100/90 px-2 py-0.5 rounded-md mt-1">
                <span>Đã dùng: -{successToast.coinsSpent} Xu</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSuccessToast(null)}
              className="w-8 h-8 rounded-xl bg-black/20 hover:bg-black/30 flex items-center justify-center text-white/90 hover:text-white transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Floating Error/Missing Coins Notification Toast */}
      {errorToast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-11/12 max-w-md animate-bounce-in shadow-2xl">
          <div className="bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 rounded-3xl p-4 text-white border-2 border-rose-200 shadow-2xl flex items-center gap-3.5 backdrop-blur-md">
            <div className="w-12 h-12 rounded-2xl bg-white/25 flex items-center justify-center text-2xl shrink-0 border border-white/40 shadow-inner">
              <AlertCircle className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm sm:text-base font-black text-white truncate drop-shadow-xs">
                {errorToast.title}
              </h4>
              <p className="text-xs text-rose-100 font-bold mt-0.5 leading-snug">
                {errorToast.message || (
                  <>
                    Bạn còn thiếu <strong className="text-amber-200 font-black">{errorToast.missingCoins} Xu</strong> nữa. Hãy luyện nói, trò chuyện với AI Teacher hoặc làm bài tập để nhận thêm Xu nhé!
                  </>
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setErrorToast(null)}
              className="w-8 h-8 rounded-xl bg-black/20 hover:bg-black/30 flex items-center justify-center text-white/90 hover:text-white transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* 🎉 Banner thông báo đặc biệt khi đã sở hữu toàn bộ phần thưởng hiện tại */}
      {isAllCurrentRewardsOwned && (
        <div className="bg-gradient-to-br from-amber-500 via-yellow-500 to-orange-500 rounded-3xl p-6 sm:p-7 text-white shadow-xl border-2 border-yellow-200 relative overflow-hidden animate-bounce-in">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 relative z-10">
            <div className="w-16 h-16 rounded-2xl bg-white/25 flex items-center justify-center text-4xl shrink-0 border-2 border-white/40 shadow-inner animate-pulse">
              🏆
            </div>
            <div className="space-y-1.5 flex-1">
              <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-xs font-black text-white border border-white/30 shadow-2xs">
                <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                <span>Bộ Sưu Tập Hoàn Hảo</span>
              </div>
              <h3 className="text-lg sm:text-xl font-black drop-shadow-xs text-white leading-snug">
                🎉 Bạn đã sở hữu toàn bộ phần thưởng hiện tại! Hãy tiếp tục tích Xu để chinh phục những cột mốc mới!
              </h3>
              <p className="text-xs sm:text-sm text-yellow-100 font-medium leading-relaxed">
                Số Xu tích lũy của bạn ({user.coins.toLocaleString()} 🪙) luôn được lưu trữ an toàn trong tài khoản, không bị mất đi, không hết hạn và không giới hạn số Xu tối đa có thể tích lũy. Bạn hãy tiếp tục học tập chăm chỉ để chinh phục các Mốc 500 Xu, 1.000 Xu, 2.000 Xu, 5.000 Xu hoặc đổi ❤️ Lượt học và 🛡️ Bảo vệ Streak bất cứ lúc nào!
              </p>
            </div>
          </div>

          {/* Checklist Perks */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-4 pt-4 border-t border-white/20 text-xs font-bold text-white/95 relative z-10">
            <div className="flex items-center gap-2 bg-black/10 backdrop-blur-xs rounded-xl px-3 py-2">
              <CheckCircle2 className="w-4 h-4 text-yellow-200 shrink-0" />
              <span>Xu lưu vĩnh viễn, không giới hạn tích lũy</span>
            </div>
            <div className="flex items-center gap-2 bg-black/10 backdrop-blur-xs rounded-xl px-3 py-2">
              <CheckCircle2 className="w-4 h-4 text-yellow-200 shrink-0" />
              <span>Đổi ❤️ Lượt học & 🛡️ Streak không giới hạn</span>
            </div>
            <div className="flex items-center gap-2 bg-black/10 backdrop-blur-xs rounded-xl px-3 py-2">
              <CheckCircle2 className="w-4 h-4 text-yellow-200 shrink-0" />
              <span>Tự động mở mốc 500, 1.000, 2.000, 5.000 Xu</span>
            </div>
          </div>
          <div className="absolute -right-8 -bottom-8 w-44 h-44 bg-white/15 rounded-full blur-2xl pointer-events-none" />
        </div>
      )}

      {/* 🏅 MỐC CHINH PHỤC XU (Coin Milestones Showcase Section) */}
      <div className="bg-gradient-to-b from-white via-amber-50/30 to-white rounded-3xl p-6 sm:p-8 shadow-xl border-3 border-amber-300/80 space-y-6 relative overflow-hidden">
        
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-radial from-amber-400/20 via-yellow-200/10 to-transparent blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-radial from-orange-400/15 via-pink-200/10 to-transparent blur-2xl pointer-events-none" />

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10 pb-4 border-b border-amber-200/70">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-white font-black text-xs px-3.5 py-1 rounded-full shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-yellow-200" />
              <span>CỘT MỐC TÍCH LŨY XU</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2">
              <span>Mốc Chinh Phục Xu</span>
              <span className="text-amber-500 text-lg sm:text-xl">⭐🏆👑🌟</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-medium max-w-xl leading-relaxed">
              Tích lũy Xu từ việc chăm chỉ học tập để tự động mở khóa các Huy hiệu và Danh hiệu danh giá. Các mốc đã đạt được lưu vĩnh viễn trong tài khoản của bạn!
            </p>
          </div>

          {/* Quick Counter */}
          <div className="flex items-center gap-3 bg-amber-100/80 border-2 border-amber-300 px-4 py-2.5 rounded-2xl shadow-xs shrink-0">
            <div className="text-right">
              <span className="text-[10px] font-black text-amber-800 uppercase block tracking-wider">Tiến Độ Mốc</span>
              <span className="text-xs sm:text-sm font-black text-slate-900">
                Đã đạt: <strong className="text-amber-600 font-black">{unlockedMilestonesCount} / 4</strong> mốc
              </span>
            </div>
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center text-xl shadow-md font-black">
              🪙
            </div>
          </div>
        </div>

        {/* Grid of 4 Milestones */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative z-10">
          {COIN_MILESTONES.map((milestone) => {
            const isUnlocked = isMilestoneUnlocked(milestone);
            const progress = Math.min(user.coins, milestone.targetCoins);
            const progressPct = Math.min(100, Math.round((user.coins / milestone.targetCoins) * 100));
            const missingCoins = Math.max(0, milestone.targetCoins - user.coins);
            const isEquippedTitle = milestone.rewardType === 'TITLE' && user.activeTitle === milestone.rewardCode;

            return (
              <div
                key={milestone.id}
                onClick={() => {
                  if (isUnlocked) {
                    handleOpenMilestoneModal(milestone);
                  }
                }}
                className={`rounded-3xl p-5 border-2 transition-all relative overflow-hidden flex flex-col justify-between ${
                  isUnlocked
                    ? 'bg-gradient-to-b from-amber-50/90 via-yellow-50/80 to-white border-amber-300/90 shadow-lg shadow-amber-200/40 hover:-translate-y-1.5 cursor-pointer ring-2 ring-amber-200/60'
                    : 'bg-slate-50/90 border-slate-200/90 shadow-xs'
                }`}
              >
                {/* Top Badge: Coin Target */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-xs font-black border shadow-xs ${
                    isUnlocked
                      ? 'bg-amber-500 text-white border-amber-600'
                      : 'bg-slate-200 text-slate-700 border-slate-300'
                  }`}>
                    <Coins className="w-3.5 h-3.5 fill-current" />
                    <span>{milestone.targetCoins.toLocaleString()} Xu</span>
                  </div>

                  {isUnlocked ? (
                    <span className="inline-flex items-center gap-1 text-[11px] font-black text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md border border-emerald-300 shadow-2xs">
                      <Check className="w-3 h-3 stroke-[3]" /> Đã Đạt
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-[11px] font-black text-slate-500 bg-slate-200 px-2 py-0.5 rounded-md border border-slate-300">
                      <Lock className="w-3 h-3" /> Chưa Đạt
                    </span>
                  )}
                </div>

                {/* Big Visual Icon */}
                <div className="flex flex-col items-center justify-center my-2 text-center">
                  <div className={`flex items-center justify-center rounded-3xl transition-transform ${
                    isUnlocked
                      ? 'w-20 h-20 bg-gradient-to-tr from-amber-100 via-yellow-100 to-amber-200 border-3 border-amber-400 ring-4 ring-yellow-200 shadow-md animate-card-shine'
                      : 'w-14 h-14 bg-slate-200/80 border-2 border-slate-300 opacity-60'
                  }`}>
                    <span className={`select-none ${isUnlocked ? 'text-4xl sm:text-5xl filter drop-shadow-md animate-bounce' : 'text-2xl'}`}>
                      {milestone.iconEmoji}
                    </span>
                  </div>

                  {/* Title and Reward name */}
                  <h4 className="font-black text-slate-900 text-sm sm:text-base mt-3 leading-snug">
                    {milestone.rewardName}
                  </h4>
                  <p className="text-xs text-slate-600 font-medium mt-1 leading-relaxed line-clamp-2">
                    {milestone.description}
                  </p>
                </div>

                {/* Status / Student / Progress Details */}
                <div className="mt-4 pt-3 border-t border-slate-200/80 space-y-2.5">
                  {isUnlocked ? (
                    <>
                      {/* Recipient student badge */}
                      <div className="bg-amber-100/90 border border-amber-300/90 rounded-xl px-2.5 py-1.5 text-left flex items-center gap-2">
                        <span className="text-base select-none">{user.avatar || '🎓'}</span>
                        <div className="min-w-0">
                          <span className="text-[10px] font-extrabold text-amber-800 uppercase block tracking-wider">Học sinh vinh danh</span>
                          <p className="text-xs font-black text-slate-900 truncate">{user.fullName || 'Học sinh'}</p>
                        </div>
                      </div>

                      {/* Action if title */}
                      {milestone.rewardType === 'TITLE' ? (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleActiveTitle(milestone.rewardCode);
                          }}
                          className={`w-full py-2 rounded-xl text-xs font-black transition-all flex items-center justify-center gap-1.5 shadow-xs cursor-pointer ${
                            isEquippedTitle
                              ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                              : 'bg-amber-500 hover:bg-amber-600 text-white border-b-2 border-amber-700'
                          }`}
                        >
                          {isEquippedTitle ? (
                            <>
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Đang kích hoạt ✓</span>
                            </>
                          ) : (
                            <>
                              <Sparkles className="w-3.5 h-3.5 text-yellow-200" />
                              <span>Trang bị danh hiệu</span>
                            </>
                          )}
                        </button>
                      ) : (
                        <div className="w-full py-2 bg-emerald-100 text-emerald-800 rounded-xl text-xs font-black flex items-center justify-center gap-1 border border-emerald-300">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          <span>Huy hiệu đã kích hoạt</span>
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      {/* Progress Bar */}
                      <div className="space-y-1">
                        <div className="flex items-center justify-between text-[11px] font-bold text-slate-600">
                          <span>Tiến độ:</span>
                          <span className="font-black text-slate-900">{progress.toLocaleString()} / {milestone.targetCoins.toLocaleString()} Xu ({progressPct}%)</span>
                        </div>
                        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full transition-all duration-500"
                            style={{ width: `${progressPct}%` }}
                          />
                        </div>
                      </div>

                      {/* Missing coins notice */}
                      <div className="bg-slate-100 border border-slate-200/90 rounded-xl p-2 text-center">
                        <span className="text-[11px] font-black text-slate-700 block">
                          🔒 Còn thiếu <strong className="text-amber-600 font-black">{missingCoins.toLocaleString()} Xu</strong>
                        </span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 rounded-3xl p-6 sm:p-7 text-white shadow-xl flex items-center justify-between border border-emerald-400/30 relative overflow-hidden">
        <div className="space-y-1.5 z-10">
          <span className="bg-white/20 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider text-emerald-100 shadow-xs border border-white/20 inline-block">
            Cửa Hàng & Đổi Thưởng 🪙
          </span>
          <h2 className="text-2xl sm:text-3xl font-black drop-shadow-xs">Đổi Xu Lấy Quà 🎁</h2>
          <p className="text-xs sm:text-sm text-emerald-100 font-medium max-w-md">
            Tích lũy Xu từ việc luyện nói, AI Teacher và bài tập để đổi lấy Trái tim, Bảo vệ Streak, Khung hồ sơ và Huy hiệu danh giá!
          </p>
        </div>

        <div className="bg-white/20 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-white/30 shadow-md text-center shrink-0 z-10">
          <span className="text-[10px] font-black uppercase tracking-wider text-emerald-100 block">Số Xu Hiện Có</span>
          <div className="flex items-center gap-1.5 text-2xl sm:text-3xl font-black text-amber-300 drop-shadow-xs mt-0.5">
            <Coins className="w-6 h-6 sm:w-7 sm:h-7 fill-amber-300 animate-bounce" />
            <span>{user.coins}</span>
          </div>
        </div>

        <div className="absolute -right-8 -bottom-8 w-44 h-44 bg-teal-400/20 rounded-full blur-xl pointer-events-none" />
      </div>

      {/* 🏆 PHẦN THƯỞNG CỦA TÔI (My Rewards Showcase Section) */}
      <div className="bg-gradient-to-b from-white via-amber-50/20 to-white rounded-3xl p-6 sm:p-8 shadow-xl border-3 border-amber-200/80 space-y-6 relative overflow-hidden">
        
        {/* Background decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-radial from-amber-300/20 via-yellow-200/10 to-transparent blur-2xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-radial from-pink-300/15 via-purple-200/10 to-transparent blur-2xl pointer-events-none" />

        {/* Section Header */}
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 pb-5 border-b-2 border-amber-100/80 relative z-10">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-black px-3.5 py-1 rounded-full shadow-sm border border-yellow-200">
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
              <span>KHO BÁU & DANH HIỆU HỌC SINH LỚP 8</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 flex items-center gap-2.5 drop-shadow-xs tracking-tight">
              <span className="text-3xl sm:text-4xl animate-bounce">🏆</span>
              <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-pink-600 bg-clip-text text-transparent">
                PHẦN THƯỞNG CỦA TÔI
              </span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 font-medium">
              Vinh danh tất cả Cúp, Trái Tim, Huy Hiệu, Khung Hoàng Kim và Danh Hiệu cao quý bạn đã chinh phục được!
            </p>
          </div>

          {/* Quick Stats & Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 self-stretch lg:self-auto justify-between lg:justify-end">
            <div className="bg-gradient-to-r from-amber-100 to-orange-100 border border-amber-300 text-amber-950 px-3.5 py-1.5 rounded-2xl text-xs font-black flex items-center gap-1.5 shadow-2xs">
              <span>🌟</span>
              <span>Đã mở:</span>
              <strong className="text-amber-700 text-sm">{rewardCatalog.filter(i => checkIsOwned(i)).length}/{rewardCatalog.length}</strong>
            </div>

            {/* Filter Tabs: Tất cả / Đã sở hữu / Chưa mở */}
            <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-2xl border border-slate-200 shadow-inner">
              <button
                type="button"
                onClick={() => { sounds.playClick(); setActiveRewardFilter('ALL'); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  activeRewardFilter === 'ALL'
                    ? 'bg-white text-slate-900 shadow-xs border border-slate-200 scale-102'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Tất cả ({rewardCatalog.length})
              </button>
              <button
                type="button"
                onClick={() => { sounds.playClick(); setActiveRewardFilter('OWNED'); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  activeRewardFilter === 'OWNED'
                    ? 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-xs scale-102'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                ✓ Đã có ({rewardCatalog.filter(i => checkIsOwned(i)).length})
              </button>
              <button
                type="button"
                onClick={() => { sounds.playClick(); setActiveRewardFilter('LOCKED'); }}
                className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  activeRewardFilter === 'LOCKED'
                    ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-xs scale-102'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                🔒 Chưa mở ({rewardCatalog.filter(i => !checkIsOwned(i)).length})
              </button>
            </div>
          </div>
        </div>

        {/* My Rewards Dynamic 3D Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 relative z-10">
          {rewardCatalog
            .filter((item) => {
              const isOwned = checkIsOwned(item);
              if (activeRewardFilter === 'OWNED') return isOwned;
              if (activeRewardFilter === 'LOCKED') return !isOwned;
              return true;
            })
            .map((item) => {
              const isOwned = checkIsOwned(item);
              const hasEnough = user.coins >= item.costCoins;
              const missingCoins = item.costCoins - user.coins;

              let statusDetail = 'Đã lưu vĩnh viễn';
              if (item.rewardType === 'STREAK_FREEZE') {
                statusDetail = (user.streakFreezeCount || 0) > 0 ? `🛡️ Sẵn sàng ${user.streakFreezeCount} khiên` : 'Chưa kích hoạt';
              } else if (item.rewardType === 'PROFILE_FRAME') {
                statusDetail = user.activeFrame === 'avatar_frame_special' ? '🎨 Đang trang bị Avatar VIP' : 'Đã mở khóa';
              } else if (item.rewardType === 'SPECIAL_TITLE') {
                statusDetail = user.activeTitle ? '🌟 Đang gắn kèm tên bạn' : 'Đã mở khóa';
              } else if (item.rewardType === 'HEARTS') {
                statusDetail = `❤️ Lượt học: ${user.hearts}/${user.maxHearts} tim`;
              } else if (item.rewardType === 'UNIT_TROPHY') {
                statusDetail = '🏆 Vinh danh Cúp Vàng';
              } else if (item.rewardType === 'SUPER_LEARNER_BADGE') {
                statusDetail = '👑 Siêu Chăm Học';
              } else if (item.rewardType === 'SPECIAL_BADGE') {
                statusDetail = '⭐ Ngôi Sao VIP Octar';
              }

              return (
                <div
                  key={`my-reward-card-${item.id}`}
                  className={`rounded-3xl flex flex-col justify-between transition-all duration-300 relative overflow-hidden group ${
                    isOwned
                      ? 'bg-gradient-to-b from-amber-50/95 via-yellow-50/40 to-amber-100/50 border-2 border-amber-300 border-b-6 border-b-amber-400 shadow-lg shadow-amber-300/25 hover:shadow-xl hover:shadow-amber-400/35 hover:-translate-y-1.5 active:translate-y-0 ring-2 ring-amber-300/40'
                      : 'bg-gradient-to-b from-slate-50/95 to-slate-100/90 border-2 border-slate-300 border-b-5 border-b-slate-400/90 shadow-2xs hover:shadow-md hover:border-slate-400 hover:-translate-y-1 active:translate-y-0'
                  }`}
                >
                  {/* Subtle sweep shine bar across card when owned */}
                  {isOwned ? (
                    <>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-card-shine pointer-events-none" />
                      <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-300 pointer-events-none" />
                      {/* Floating corner stars for owned awards */}
                      <span className="absolute top-2 right-14 text-amber-300 text-xs animate-mini-star-1 select-none pointer-events-none">⭐</span>
                      <span className="absolute bottom-16 right-2.5 text-yellow-400 text-xs animate-mini-star-2 select-none pointer-events-none">✨</span>
                    </>
                  ) : (
                    <div className="absolute top-0 inset-x-0 h-1 bg-slate-200 pointer-events-none" />
                  )}

                  {/* Card Content Top */}
                  <div className="p-5 space-y-4 relative z-10">
                    {/* Header Row: Icon + Badge Status */}
                    <div className="flex items-start justify-between gap-3">
                      {/* Special Visual Item Avatar */}
                      <div className="relative">
                        <div 
                          onClick={() => {
                            if (item.rewardType === 'UNIT_TROPHY') {
                              handleOpenTrophyModal(item);
                            } else if (item.rewardType === 'HEARTS') {
                              handleOpenHeartRewardModal();
                            } else if (item.rewardType === 'SPECIAL_BADGE' || item.rewardType === 'SUPER_LEARNER_BADGE') {
                              handleOpenBadgeModal(item);
                            }
                          }}
                          className={`flex items-center justify-center shadow-md border-2 transition-transform duration-300 group-hover:scale-105 ${
                            isOwned
                              ? 'w-20 h-20 sm:w-22 sm:h-22 rounded-3xl'
                              : 'w-13 h-13 sm:w-14 sm:h-14 rounded-2xl'
                          } ${
                            item.rewardType === 'UNIT_TROPHY' || item.rewardType === 'HEARTS' || item.rewardType === 'SPECIAL_BADGE' || item.rewardType === 'SUPER_LEARNER_BADGE'
                              ? 'cursor-pointer hover:ring-4 hover:ring-amber-300' 
                              : ''
                          } ${
                          isOwned
                            ? `${item.bgColor} border-white ring-4 ${item.rewardType === 'PROFILE_FRAME' ? 'ring-amber-400' : 'ring-amber-300/80'} shadow-amber-300/40`
                            : 'bg-slate-200/90 border-slate-300 ring-2 ring-slate-200 opacity-80'
                        }`}>
                          {/* Visual representations tailored to each item type */}
                          {item.rewardType === 'PROFILE_FRAME' ? (
                            <div className={`relative rounded-xl bg-pink-100 border-2 border-amber-400 ring-2 ring-yellow-300 flex items-center justify-center shadow-xs ${
                              isOwned ? 'w-14 h-14 text-3xl' : 'w-9 h-9 text-lg opacity-70'
                            }`}>
                              🐙
                              <span className="absolute -top-1.5 -right-1.5 text-xs">👑</span>
                            </div>
                          ) : item.rewardType === 'HEARTS' ? (
                            <span className={`animate-pulse filter drop-shadow-sm select-none cursor-pointer ${
                              isOwned ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-2xl opacity-70'
                            }`}>💖</span>
                          ) : item.rewardType === 'UNIT_TROPHY' ? (
                            <span className={`filter drop-shadow-md group-hover:rotate-12 transition-transform select-none ${
                              isOwned ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-2xl opacity-70'
                            }`}>🏆</span>
                          ) : item.rewardType === 'SUPER_LEARNER_BADGE' ? (
                            <span className={`filter drop-shadow-sm select-none cursor-pointer ${
                              isOwned ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-2xl opacity-70'
                            }`}>👑</span>
                          ) : item.rewardType === 'SPECIAL_BADGE' ? (
                            <span className={`filter drop-shadow-sm select-none cursor-pointer ${
                              isOwned ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-2xl opacity-70'
                            }`}>⭐</span>
                          ) : item.rewardType === 'SPECIAL_TITLE' ? (
                            <span className={`filter drop-shadow-sm ${
                              isOwned ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-2xl opacity-70'
                            }`}>🌟</span>
                          ) : (
                            <span className={`filter drop-shadow-sm ${
                              isOwned ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-2xl opacity-70'
                            }`}>🛡️</span>
                          )}
                        </div>

                        {/* Sparkling accent when owned */}
                        {isOwned && (
                          <span className="absolute -top-1.5 -left-1.5 text-sm animate-bounce select-none">✨</span>
                        )}
                      </div>

                      {/* Status Tag */}
                      {isOwned ? (
                        <div className="flex flex-col items-end gap-1.5">
                          <span className="inline-flex items-center gap-1.5 text-xs font-black text-emerald-950 bg-gradient-to-r from-emerald-300 via-teal-300 to-emerald-400 px-3 py-1 rounded-full border-2 border-emerald-400/80 shadow-md shadow-emerald-500/15">
                            <Check className="w-3.5 h-3.5 text-emerald-900 stroke-[3.5]" />
                            <span>ĐÃ SỞ HỮU</span>
                          </span>
                          <span className="text-[10px] font-black text-amber-900 bg-amber-200/90 px-2.5 py-0.5 rounded-md border border-amber-300 shadow-2xs">
                            {item.oneTimeOnly ? '🌟 Vĩnh Viễn' : '🔄 Tái Sử Dụng'}
                          </span>
                        </div>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs font-black text-slate-600 bg-slate-200/90 px-3 py-1 rounded-full border border-slate-300 shadow-2xs">
                          <Lock className="w-3 h-3 text-slate-500" />
                          <span>Chưa sở hữu</span>
                        </span>
                      )}
                    </div>

                    {/* Text Details */}
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5">
                        <h4 className={`font-black text-base leading-snug ${isOwned ? 'text-slate-900' : 'text-slate-800'}`}>
                          {item.title}
                        </h4>
                        {isOwned && <span className="text-amber-500 text-xs">✨</span>}
                      </div>

                      {/* Recipient student badge for Trophy and Hearts */}
                      {(item.rewardType === 'UNIT_TROPHY' || item.rewardType === 'HEARTS') && (
                        <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-black border ${
                          isOwned 
                            ? 'bg-amber-100/80 text-amber-900 border-amber-300' 
                            : 'bg-slate-200/70 text-slate-700 border-slate-300'
                        }`}>
                          <span>{item.rewardType === 'UNIT_TROPHY' ? '🎓' : '💖'}</span>
                          <span>Học sinh: <strong className="text-slate-900">{user.fullName || 'Học sinh'}</strong></span>
                        </div>
                      )}

                      <p className={`text-xs font-medium leading-relaxed ${isOwned ? 'text-slate-700' : 'text-slate-600'}`}>
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Card Bottom Footer / Action */}
                  <div className={`p-4 pt-3 border-t relative z-10 ${isOwned ? 'bg-gradient-to-r from-amber-100/70 via-yellow-50/80 to-amber-100/70 border-amber-200' : 'bg-slate-100/80 border-slate-200'}`}>
                    {isOwned ? (
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex-1 text-xs font-black text-emerald-900 bg-white/95 px-3 py-2 rounded-xl border border-emerald-300 shadow-2xs flex items-center justify-between">
                          <span className="truncate">{statusDetail}</span>
                          <span className="text-sm shrink-0">✨</span>
                        </div>

                        {/* Quick action buttons for repeatable items & Modals */}
                        {item.rewardType === 'UNIT_TROPHY' && (
                          <button
                            type="button"
                            onClick={() => handleOpenTrophyModal(item)}
                            className="shrink-0 text-xs font-black text-amber-950 bg-gradient-to-r from-yellow-300 via-amber-300 to-yellow-400 hover:from-yellow-200 hover:to-amber-200 px-3 py-2 rounded-xl border border-amber-400 transition-all shadow-xs active:scale-95 cursor-pointer flex items-center gap-1"
                            title="Mở popup xem Cúp vàng 3D lộng lẫy"
                          >
                            <span>✨ Xem Cúp</span>
                          </button>
                        )}
                        {item.rewardType === 'STREAK_FREEZE' && (
                          <button
                            type="button"
                            disabled={isProcessing}
                            onClick={() => handleExchangeReward(item)}
                            className="shrink-0 text-xs font-black text-blue-900 bg-gradient-to-r from-blue-200 to-cyan-200 hover:from-blue-100 hover:to-cyan-100 px-3 py-2 rounded-xl border border-blue-300 transition-all shadow-2xs active:scale-95 cursor-pointer"
                            title="Tích lũy thêm khiên bảo vệ Streak"
                          >
                            +1 Khiên ({item.costCoins} Xu)
                          </button>
                        )}
                        {item.rewardType === 'HEARTS' && (
                          <button
                            type="button"
                            onClick={() => handleOpenHeartRewardModal()}
                            className="shrink-0 text-xs font-black text-rose-900 bg-gradient-to-r from-rose-200 via-pink-200 to-rose-300 hover:from-rose-100 hover:to-pink-100 px-3 py-2 rounded-xl border border-rose-300 transition-all shadow-2xs active:scale-95 cursor-pointer flex items-center gap-1"
                            title="Mở popup xem Trái Tim & Hồi Lượt Học"
                          >
                            <span>✨ Xem Tim</span>
                          </button>
                        )}
                        {(item.rewardType === 'SPECIAL_BADGE' || item.rewardType === 'SUPER_LEARNER_BADGE') && (
                          <button
                            type="button"
                            onClick={() => handleOpenBadgeModal(item)}
                            className="shrink-0 text-xs font-black text-amber-950 bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-300 hover:from-yellow-100 hover:to-amber-200 px-3 py-2 rounded-xl border border-amber-400 transition-all shadow-2xs active:scale-95 cursor-pointer flex items-center gap-1"
                            title="Mở popup xem Huy hiệu lấp lánh"
                          >
                            <span>✨ Xem Huy Hiệu</span>
                          </button>
                        )}
                      </div>
                    ) : (
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-200 px-3 py-1.5 rounded-xl">
                          <Coins className="w-4 h-4 text-amber-500 fill-amber-400" />
                          <span className="text-xs font-black text-amber-800">{item.costCoins} Xu</span>
                        </div>
                        <button
                          type="button"
                          disabled={isProcessing}
                          onClick={() => handleExchangeReward(item)}
                          className={`text-xs font-black px-4 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shadow-sm active:scale-95 ${
                            hasEnough
                              ? 'bg-gradient-to-r from-slate-900 to-indigo-950 hover:from-slate-800 hover:to-indigo-900 text-white'
                              : 'bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white'
                          }`}
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>{hasEnough ? 'Đổi Ngay' : `Thiếu ${missingCoins} Xu`}</span>
                        </button>
                      </div>
                    )}
                  </div>

                </div>
              );
            })}
        </div>
      </div>



      {/* Daily Missions */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 shadow-lg border-2 border-slate-200/90 space-y-4">
        <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
          <Gift className="w-5 h-5 text-emerald-600" />
          <span>Nhiệm Vụ Hàng Ngày Kiếm Thêm Xu</span>
        </h3>

        <div className="space-y-3">
          {missions.map((m) => (
            <div
              key={m.id}
              className="flex items-center justify-between p-4 bg-slate-50/80 rounded-2xl border border-slate-200/80 hover:bg-slate-50 transition-colors"
            >
              <div>
                <p className="font-black text-xs sm:text-sm text-slate-900">{m.title}</p>
                <span className="text-[11px] text-amber-700 font-black flex items-center gap-1 mt-1 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200 w-fit">
                  <Coins className="w-3.5 h-3.5 fill-amber-400" /> +{m.rewardCoins} Xu
                </span>
              </div>

              {m.completed ? (
                <div className="flex items-center gap-1.5 text-emerald-700 bg-emerald-50 px-3.5 py-1.5 rounded-xl border border-emerald-200 font-black text-xs shadow-xs">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                  <span>Hoàn thành</span>
                </div>
              ) : (
                <button
                  disabled
                  className="bg-slate-200 text-slate-500 font-black text-xs px-3.5 py-1.5 rounded-xl border border-slate-300 cursor-not-allowed"
                >
                  Chưa xong
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 🏆 POPUP MODAL CÚP CHINH PHỤC UNIT (3D Metallic Zoom Animation & Floating Stars) */}
      {isTrophyModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md transition-opacity"
          onClick={() => { sounds.playClick(); setIsTrophyModalOpen(false); }}
        >
          <div 
            className="relative w-full max-w-md sm:max-w-lg bg-gradient-to-b from-slate-900 via-[#1e1405] to-slate-950 text-white rounded-3xl p-6 sm:p-8 border-3 border-amber-400/90 shadow-2xl shadow-amber-500/30 animate-trophy-zoom text-center overflow-hidden ring-4 ring-amber-400/20"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Close ✕ Button */}
            <button
              type="button"
              onClick={() => { sounds.playClick(); setIsTrophyModalOpen(false); }}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center border border-white/20 transition-all active:scale-95 z-30 cursor-pointer shadow-md"
              aria-label="Đóng"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Golden radiant light halo behind the Trophy */}
            <div className="absolute top-28 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-gradient-to-tr from-amber-500/40 via-yellow-400/30 to-amber-600/10 animate-trophy-radiance blur-2xl pointer-events-none" />

            {/* Floating stars rising up and fading out */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
              <span className="absolute top-[48%] left-[22%] text-amber-300 text-xl sm:text-2xl animate-star-1 select-none">⭐</span>
              <span className="absolute top-[46%] right-[22%] text-yellow-200 text-lg sm:text-xl animate-star-2 select-none">✨</span>
              <span className="absolute top-[55%] left-[30%] text-amber-200 text-2xl sm:text-3xl animate-star-3 select-none">⭐</span>
              <span className="absolute top-[56%] right-[28%] text-yellow-300 text-base sm:text-lg animate-star-4 select-none">✨</span>
            </div>

            {/* Trophy Icon Centerpiece with 3D pedestal & Metallic Shine */}
            <div className="relative z-10 my-4 flex flex-col items-center justify-center">
              <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-3xl bg-gradient-to-b from-amber-400/30 via-yellow-500/15 to-transparent border-2 border-amber-300/70 shadow-2xl flex items-center justify-center backdrop-blur-xs group">
                
                {/* Shiny metallic sweep overlay */}
                <div className="absolute inset-0 rounded-3xl animate-trophy-shine pointer-events-none opacity-70" />

                {/* Trophy with 3D drop-shadow */}
                <div className="text-7xl sm:text-8xl filter drop-shadow-[0_12px_24px_rgba(245,158,11,0.7)] transform hover:scale-110 transition-transform duration-300 select-none">
                  🏆
                </div>

                {/* Sparkling corner accents */}
                <span className="absolute -top-2.5 -left-2.5 text-xl sm:text-2xl animate-bounce">✨</span>
                <span className="absolute -bottom-2.5 -right-2.5 text-xl sm:text-2xl animate-pulse">🌟</span>
              </div>

              {/* Student Recipient Honor Plaque */}
              <div className="mt-3 inline-flex items-center gap-2 bg-gradient-to-r from-amber-500/20 via-yellow-400/30 to-amber-500/20 border-2 border-amber-300/80 px-4 py-1.5 rounded-2xl shadow-md text-amber-100 backdrop-blur-xs">
                <span className="text-xl select-none">{user.avatar || '🎓'}</span>
                <div className="text-left">
                  <div className="text-[10px] uppercase tracking-wider font-extrabold text-amber-300 flex items-center gap-1">
                    <span>🎓 Học sinh nhận cúp</span>
                  </div>
                  <div className="text-xs sm:text-sm font-black text-white drop-shadow-xs">
                    {user.fullName || 'Học sinh'}
                  </div>
                </div>
              </div>
            </div>

            {/* Title & Badge */}
            <div className="relative z-10 space-y-2 mt-1">
              <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-500/30 to-yellow-500/30 border border-amber-400/60 px-3.5 py-1 rounded-full text-xs font-black text-amber-300 shadow-sm">
                <Sparkles className="w-3.5 h-3.5" />
                <span>CÚP VINH DANH DANH GIÁ NHẤT</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-100 drop-shadow-sm">
                Cúp Chinh Phục Unit Tiếng Anh 8
              </h3>

              <p className="text-xs sm:text-sm text-amber-100/90 font-medium max-w-sm mx-auto leading-relaxed">
                Biểu tượng vàng vinh danh sự kiên trì, bản lĩnh và thành tích xuất sắc khi hoàn thành trọn vẹn các Unit Tiếng Anh lớp 8.
              </p>
            </div>

            {/* Information Box */}
            <div className="relative z-10 my-4 bg-white/10 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 border border-amber-300/30 text-left text-xs text-amber-50 space-y-2 font-medium">
              <div className="flex items-center gap-2">
                <span className="text-amber-300 text-base">👑</span>
                <span><strong>Thành tích cao quý:</strong> Vinh danh trên bảng vàng và trang cá nhân học sinh.</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-amber-300 text-base">🛡️</span>
                <span><strong>Bảo tồn vĩnh viễn:</strong> Đã mở khóa là lưu vĩnh viễn trong tài khoản, không bị mất đi.</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-amber-300 text-base">🪙</span>
                <span><strong>Trị giá:</strong> 150 Xu tích lũy từ nỗ lực học tập và làm bài tập.</span>
              </div>
            </div>

            {/* Status & Actions */}
            <div className="relative z-10 mt-5 space-y-3">
              {checkIsOwned(rewardCatalog.find(i => i.id === 'reward_unit_trophy') || rewardCatalog[4]) ? (
                <div className="space-y-3">
                  <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black text-xs sm:text-sm px-4 py-2 rounded-full border border-emerald-300 shadow-md">
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>BẠN ĐÃ SỞ HỮU CÚP VÀNG DANH GIÁ NÀY! ✓</span>
                  </div>
                  <div>
                    <button
                      type="button"
                      onClick={() => {
                        sounds.playReward();
                        triggerConfetti();
                        setIsTrophyModalOpen(false);
                      }}
                      className="w-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-yellow-300 text-slate-950 font-black text-sm py-3 rounded-2xl shadow-lg border-b-4 border-amber-600 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Tuyệt Vời! Đóng lại</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-2">
                  <button
                    type="button"
                    disabled={isProcessing}
                    onClick={() => {
                      const trophy = rewardCatalog.find(i => i.id === 'reward_unit_trophy') || rewardCatalog[4];
                      handleExchangeReward(trophy);
                      if (user.coins >= trophy.costCoins) {
                        triggerConfetti();
                      }
                    }}
                    className={`w-full font-black text-sm py-3 rounded-2xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer ${
                      user.coins >= 150
                        ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-yellow-300 text-slate-950 border-b-4 border-amber-600'
                        : 'bg-amber-600/80 hover:bg-amber-600 text-white border-b-4 border-amber-800'
                    }`}
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>
                      {user.coins >= 150
                        ? 'Đổi Cúp Ngay (150 Xu)'
                        : `Chưa đủ Xu (Còn thiếu ${150 - user.coins} Xu)`}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => { sounds.playClick(); setIsTrophyModalOpen(false); }}
                    className="w-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs py-2 rounded-xl transition-colors cursor-pointer"
                  >
                    Đóng
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ❤️ POPUP MODAL TRÁI TIM (Lượt học - Heart Zoom & Glow Animation) */}
      {isHeartRewardModalOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md transition-opacity"
          onClick={() => { sounds.playClick(); setIsHeartRewardModalOpen(false); }}
        >
          <div 
            className="relative w-full max-w-md sm:max-w-lg bg-gradient-to-b from-slate-950 via-[#230814] to-slate-950 text-white rounded-3xl p-6 sm:p-8 border-3 border-rose-400/90 shadow-2xl shadow-rose-500/30 animate-heart-pop text-center overflow-hidden ring-4 ring-rose-400/20"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Close ✕ Button */}
            <button
              type="button"
              onClick={() => { sounds.playClick(); setIsHeartRewardModalOpen(false); }}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center border border-white/20 transition-all active:scale-95 z-30 cursor-pointer shadow-md"
              aria-label="Đóng"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Glowing Pink/Rose Light Aura behind Heart */}
            <div className="absolute top-28 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-gradient-to-tr from-rose-500/40 via-pink-400/30 to-rose-600/10 animate-heart-glow blur-2xl pointer-events-none" />

            {/* Floating stars and light sparkles */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
              <span className="absolute top-[48%] left-[20%] text-pink-300 text-xl sm:text-2xl animate-star-1 select-none">💖</span>
              <span className="absolute top-[45%] right-[20%] text-rose-200 text-lg sm:text-xl animate-star-2 select-none">✨</span>
              <span className="absolute top-[56%] left-[28%] text-amber-200 text-2xl sm:text-3xl animate-star-3 select-none">⭐</span>
              <span className="absolute top-[54%] right-[26%] text-pink-300 text-base sm:text-lg animate-star-4 select-none">✨</span>
            </div>

            {/* Heart Icon Centerpiece with pulsating heartbeat and soft glow */}
            <div className="relative z-10 my-4 flex flex-col items-center justify-center">
              <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-3xl bg-gradient-to-b from-rose-500/30 via-pink-500/15 to-transparent border-2 border-rose-300/70 shadow-2xl flex items-center justify-center backdrop-blur-xs">
                
                {/* Heartbeat pulse element */}
                <div className="text-7xl sm:text-8xl animate-heart-beat filter drop-shadow-[0_10px_24px_rgba(244,63,94,0.7)] select-none">
                  💖
                </div>

                {/* Sparkling corner accents */}
                <span className="absolute -top-2.5 -left-2.5 text-xl sm:text-2xl animate-bounce">✨</span>
                <span className="absolute -bottom-2.5 -right-2.5 text-xl sm:text-2xl animate-pulse">🌟</span>
              </div>

              {/* Student Recipient Plaque for Hearts */}
              <div className="mt-3 inline-flex items-center gap-2 bg-gradient-to-r from-rose-500/20 via-pink-400/30 to-rose-500/20 border-2 border-rose-300/80 px-4 py-1.5 rounded-2xl shadow-md text-rose-100 backdrop-blur-xs">
                <span className="text-xl select-none">{user.avatar || '💖'}</span>
                <div className="text-left">
                  <div className="text-[10px] uppercase tracking-wider font-extrabold text-rose-300 flex items-center gap-1">
                    <span>💖 Học sinh nhận tim</span>
                  </div>
                  <div className="text-xs sm:text-sm font-black text-white drop-shadow-xs">
                    {user.fullName || 'Học sinh'}
                  </div>
                </div>
              </div>
            </div>

            {/* Title & Badge */}
            <div className="relative z-10 space-y-2 mt-1">
              <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-rose-500/30 to-pink-500/30 border border-rose-400/60 px-3.5 py-1 rounded-full text-xs font-black text-rose-300 shadow-sm">
                <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" />
                <span>NĂNG LƯỢNG HỌC TẬP</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-rose-200 via-pink-300 to-rose-100 drop-shadow-sm">
                5 Lượt Học (Trái Tim)
              </h3>

              <p className="text-xs sm:text-sm text-rose-100/90 font-medium max-w-sm mx-auto leading-relaxed">
                Nạp đầy Trái Tim để tiếp tục học bài, làm bài tập và trò chuyện luyện Tiếng Anh cùng AI Teacher Octar mà không lo hết lượt.
              </p>
            </div>

            {/* Current Heart Status Bar */}
            <div className="relative z-10 my-3 bg-white/10 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 border border-rose-300/30 text-center space-y-2.5 font-medium">
              <div className="flex items-center justify-between text-xs sm:text-sm font-black text-rose-200">
                <span>Số Trái Tim Hiện Có:</span>
                <span className="text-base text-white bg-rose-500/40 px-2.5 py-0.5 rounded-lg border border-rose-400/40">
                  {user.hearts} / {user.maxHearts} ❤️
                </span>
              </div>

              {/* Heart indicators */}
              <div className="flex items-center justify-center gap-2 py-1">
                {Array.from({ length: user.maxHearts }).map((_, idx) => (
                  <span 
                    key={`heart-indicator-${idx}`}
                    className={`text-2xl sm:text-3xl transition-transform duration-300 ${
                      idx < user.hearts 
                        ? 'text-rose-500 filter drop-shadow-[0_2px_8px_rgba(244,63,94,0.8)] scale-110 animate-pulse' 
                        : 'text-slate-600 opacity-40 scale-90'
                    }`}
                  >
                    ❤️
                  </span>
                ))}
              </div>

              {/* Rules description */}
              <div className="pt-2 border-t border-white/10 text-left text-xs text-rose-100/80 space-y-1.5 font-normal">
                <div className="flex items-start gap-1.5">
                  <span className="text-rose-300 text-sm shrink-0">⏱️</span>
                  <span><strong>Tự động phục hồi:</strong> Hệ thống tự động hồi 1 Trái Tim sau mỗi 30 phút.</span>
                </div>
                <div className="flex items-start gap-1.5">
                  <span className="text-rose-300 text-sm shrink-0">🪙</span>
                  <span><strong>Đổi nhanh bằng Xu:</strong> Dùng 30 Xu để nạp đầy ngay 5 Trái Tim bất kỳ lúc nào.</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="relative z-10 mt-4 space-y-2.5">
              {user.hearts >= user.maxHearts ? (
                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black text-xs sm:text-sm px-4 py-2 rounded-full border border-emerald-300 shadow-md">
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>TRÁI TIM CỦA BẠN ĐANG ĐẦY (5/5) ❤️</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => { sounds.playClick(); setIsHeartRewardModalOpen(false); }}
                    className="w-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 hover:from-rose-400 hover:to-pink-400 text-white font-black text-sm py-3 rounded-2xl shadow-lg border-b-4 border-rose-700 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Đã Đầy Đủ Năng Lượng! Đóng lại</span>
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <button
                    type="button"
                    disabled={isProcessing}
                    onClick={() => {
                      const heartsItem = rewardCatalog.find(i => i.id === 'reward_hearts_5') || rewardCatalog[0];
                      handleExchangeReward(heartsItem);
                      if (user.coins >= heartsItem.costCoins) {
                        triggerConfetti();
                        sounds.playReward();
                      }
                    }}
                    className={`w-full font-black text-sm py-3 rounded-2xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer ${
                      user.coins >= 30
                        ? 'bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 hover:from-rose-400 hover:to-pink-400 text-white border-b-4 border-rose-700'
                        : 'bg-rose-800/80 hover:bg-rose-800 text-rose-200 border-b-4 border-rose-950'
                    }`}
                  >
                    <Heart className="w-4 h-4 fill-white" />
                    <span>
                      {user.coins >= 30
                        ? 'Hồi Đầy 5 Trái Tim (30 Xu)'
                        : `Chưa đủ Xu (Còn thiếu ${30 - user.coins} Xu)`}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => { sounds.playClick(); setIsHeartRewardModalOpen(false); }}
                    className="w-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs py-2 rounded-xl transition-colors cursor-pointer"
                  >
                    Đóng
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ⭐ POPUP MODAL HUY HIỆU (Badge Zoom, Metallic Shine & Floating Stars Animation) */}
      {isBadgeModalOpen && (() => {
        const activeBadge = selectedBadgeReward || rewardCatalog.find(i => i.id === 'reward_special_badge') || rewardCatalog[2];
        const isOwned = checkIsOwned(activeBadge);

        return (
          <div 
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-md transition-opacity"
            onClick={() => { sounds.playClick(); setIsBadgeModalOpen(false); }}
          >
            <div 
              className="relative w-full max-w-md sm:max-w-lg bg-gradient-to-b from-slate-950 via-[#1e1505] to-slate-950 text-white rounded-3xl p-6 sm:p-8 border-3 border-amber-400/90 shadow-2xl shadow-amber-500/30 animate-badge-pop text-center overflow-hidden ring-4 ring-amber-400/20"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Close ✕ Button */}
              <button
                type="button"
                onClick={() => { sounds.playClick(); setIsBadgeModalOpen(false); }}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center border border-white/20 transition-all active:scale-95 z-30 cursor-pointer shadow-md"
                aria-label="Đóng"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Golden radiant aura behind the Badge */}
              <div className="absolute top-28 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-72 sm:h-72 rounded-full bg-gradient-to-tr from-amber-500/40 via-yellow-400/30 to-amber-600/10 animate-badge-aura blur-2xl pointer-events-none" />

              {/* Floating stars rising up and fading out */}
              <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
                <span className="absolute top-[48%] left-[20%] text-amber-300 text-xl sm:text-2xl animate-star-1 select-none">⭐</span>
                <span className="absolute top-[45%] right-[20%] text-yellow-200 text-lg sm:text-xl animate-star-2 select-none">✨</span>
                <span className="absolute top-[56%] left-[28%] text-amber-200 text-2xl sm:text-3xl animate-star-3 select-none">⭐</span>
                <span className="absolute top-[54%] right-[26%] text-yellow-300 text-base sm:text-lg animate-star-4 select-none">✨</span>
              </div>

              {/* Badge Icon Centerpiece with metallic shine & sway animation */}
              <div className="relative z-10 my-4 flex flex-col items-center justify-center">
                <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-3xl bg-gradient-to-b from-amber-400/30 via-yellow-500/15 to-transparent border-2 border-amber-300/70 shadow-2xl flex items-center justify-center backdrop-blur-xs group">
                  
                  {/* Shiny metallic sweep overlay */}
                  <div className="absolute inset-0 rounded-3xl animate-trophy-shine pointer-events-none opacity-70" />

                  {/* Badge Emoji with 3D drop-shadow and gentle sway */}
                  <div className="text-7xl sm:text-8xl animate-badge-sway filter drop-shadow-[0_12px_24px_rgba(245,158,11,0.7)] select-none">
                    {activeBadge.iconEmoji === '👑' ? '👑' : '⭐'}
                  </div>

                  {/* Sparkling corner accents */}
                  <span className="absolute -top-2.5 -left-2.5 text-xl sm:text-2xl animate-bounce">✨</span>
                  <span className="absolute -bottom-2.5 -right-2.5 text-xl sm:text-2xl animate-pulse">🌟</span>
                </div>

                {/* Student Recipient Honor Plaque for Badge */}
                <div className="mt-3 inline-flex items-center gap-2 bg-gradient-to-r from-amber-500/20 via-yellow-400/30 to-amber-500/20 border-2 border-amber-300/80 px-4 py-1.5 rounded-2xl shadow-md text-amber-100 backdrop-blur-xs">
                  <span className="text-xl select-none">{user.avatar || '⭐'}</span>
                  <div className="text-left">
                    <div className="text-[10px] uppercase tracking-wider font-extrabold text-amber-300 flex items-center gap-1">
                      <span>⭐ Học sinh nhận huy hiệu</span>
                    </div>
                    <div className="text-xs sm:text-sm font-black text-white drop-shadow-xs">
                      {user.fullName || 'Học sinh'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Title & Badge */}
              <div className="relative z-10 space-y-2 mt-1">
                <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-500/30 to-yellow-500/30 border border-amber-400/60 px-3.5 py-1 rounded-full text-xs font-black text-amber-300 shadow-sm">
                  <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
                  <span>{activeBadge.badgeTag || '⭐ HUY HIỆU DANH GIÁ'}</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-amber-300 to-yellow-100 drop-shadow-sm">
                  {activeBadge.title}
                </h3>

                <p className="text-xs sm:text-sm text-amber-100/90 font-medium max-w-sm mx-auto leading-relaxed">
                  {activeBadge.description}
                </p>
              </div>

              {/* Information Box */}
              <div className="relative z-10 my-4 bg-white/10 backdrop-blur-md rounded-2xl p-3.5 sm:p-4 border border-amber-300/30 text-left text-xs text-amber-50 space-y-2 font-medium">
                <div className="flex items-center gap-2">
                  <span className="text-amber-300 text-base">✨</span>
                  <span><strong>Huy hiệu danh giá:</strong> Tỏa sáng trong hồ sơ cá nhân và bảng thành tích học sinh.</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-amber-300 text-base">🛡️</span>
                  <span><strong>Bảo tồn vĩnh viễn:</strong> Đã sở hữu là lưu trữ vĩnh viễn trong tài khoản của bạn.</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-amber-300 text-base">🪙</span>
                  <span><strong>Trị giá:</strong> {activeBadge.costCoins} Xu tích lũy từ nỗ lực học tập và làm bài tập.</span>
                </div>
              </div>

              {/* Status & Actions */}
              <div className="relative z-10 mt-5 space-y-3">
                {isOwned ? (
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black text-xs sm:text-sm px-4 py-2 rounded-full border border-emerald-300 shadow-md">
                      <Check className="w-4 h-4 stroke-[3]" />
                      <span>BẠN ĐÃ SỞ HỮU HUY HIỆU DANH GIÁ NÀY! ✓</span>
                    </div>
                    <div>
                      <button
                        type="button"
                        onClick={() => {
                          sounds.playReward();
                          triggerConfetti();
                          setIsBadgeModalOpen(false);
                        }}
                        className="w-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-yellow-300 text-slate-950 font-black text-sm py-3 rounded-2xl shadow-lg border-b-4 border-amber-600 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
                      >
                        <Sparkles className="w-4 h-4" />
                        <span>Tuyệt Vời! Đóng lại</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <button
                      type="button"
                      disabled={isProcessing}
                      onClick={() => {
                        handleExchangeReward(activeBadge);
                        if (user.coins >= activeBadge.costCoins) {
                          triggerConfetti();
                        }
                      }}
                      className={`w-full font-black text-sm py-3 rounded-2xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer ${
                        user.coins >= activeBadge.costCoins
                          ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 hover:from-amber-300 hover:to-yellow-300 text-slate-950 border-b-4 border-amber-600'
                          : 'bg-amber-600/80 hover:bg-amber-600 text-white border-b-4 border-amber-800'
                      }`}
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>
                        {user.coins >= activeBadge.costCoins
                          ? `Đổi Huy Hiệu Ngay (${activeBadge.costCoins} Xu)`
                          : `Chưa đủ Xu (Còn thiếu ${activeBadge.costCoins - user.coins} Xu)`}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => { sounds.playClick(); setIsBadgeModalOpen(false); }}
                      className="w-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs py-2 rounded-xl transition-colors cursor-pointer"
                    >
                      Đóng
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}

      {/* 🌟 POPUP VINH DANH MỐC CHINH PHỤC XU (Celebration Modal) */}
      {celebratedMilestone && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md transition-opacity"
          onClick={() => { sounds.playClick(); setCelebratedMilestone(null); }}
        >
          <div 
            className="relative w-full max-w-md sm:max-w-lg bg-gradient-to-b from-slate-900 via-[#1c1303] to-slate-950 text-white rounded-3xl p-6 sm:p-8 border-3 border-amber-400 shadow-2xl shadow-amber-500/30 animate-trophy-zoom text-center overflow-hidden ring-4 ring-amber-400/20"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Close Button */}
            <button
              type="button"
              onClick={() => { sounds.playClick(); setCelebratedMilestone(null); }}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 text-white flex items-center justify-center border border-white/20 transition-all active:scale-95 z-30 cursor-pointer shadow-md"
              aria-label="Đóng"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Glowing background rays */}
            <div className="absolute inset-0 bg-radial from-amber-400/25 via-yellow-500/10 to-transparent blur-2xl pointer-events-none" />

            {/* Header pill */}
            <div className="inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-500 to-yellow-400 text-slate-950 font-black text-xs px-4 py-1.5 rounded-full shadow-lg border border-amber-200 mb-4 animate-bounce">
              <Sparkles className="w-4 h-4 text-slate-950 fill-slate-950" />
              <span>CHINH PHỤC CỘT MỐC XU THÀNH CÔNG!</span>
            </div>

            {/* Main Trophy/Reward Icon */}
            <div className="relative my-4 flex flex-col items-center justify-center">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-3xl bg-gradient-to-br from-amber-300 via-yellow-400 to-amber-500 p-1 flex items-center justify-center shadow-2xl shadow-amber-400/50 border-4 border-white/90 ring-8 ring-amber-400/30 relative">
                <span className="text-6xl sm:text-7xl filter drop-shadow-lg animate-pulse select-none">
                  {celebratedMilestone.iconEmoji}
                </span>
                <span className="absolute -top-3 -left-3 text-2xl animate-bounce">✨</span>
                <span className="absolute -bottom-3 -right-3 text-2xl animate-pulse">🌟</span>
              </div>

              {/* Student Recipient Honor Plaque */}
              <div className="mt-4 inline-flex items-center gap-2.5 bg-gradient-to-r from-amber-500/30 via-yellow-400/40 to-amber-500/30 border-2 border-amber-300 px-5 py-2 rounded-2xl shadow-md text-amber-100 backdrop-blur-xs">
                <span className="text-2xl select-none">{user.avatar || '🎓'}</span>
                <div className="text-left">
                  <div className="text-[10px] uppercase tracking-wider font-extrabold text-amber-300 flex items-center gap-1">
                    <span>🎓 Học sinh vinh danh</span>
                  </div>
                  <div className="text-sm sm:text-base font-black text-white drop-shadow-xs">
                    {user.fullName || 'Học sinh'}
                  </div>
                </div>
              </div>
            </div>

            {/* Title & Description */}
            <div className="space-y-2 mt-2">
              <span className="text-xs font-black text-amber-300 uppercase tracking-widest block">
                {celebratedMilestone.title} ({celebratedMilestone.targetCoins.toLocaleString()} XU)
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-yellow-300 drop-shadow-md">
                {celebratedMilestone.rewardName}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-sm mx-auto leading-relaxed">
                {celebratedMilestone.description}
              </p>
            </div>

            {/* Info badge */}
            <div className="mt-4 p-3 rounded-2xl bg-white/10 border border-amber-400/30 text-amber-200 text-xs font-bold">
              ✓ Phần thưởng đã được lưu vĩnh viễn trong tài khoản học sinh!
            </div>

            {/* Action buttons */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
              {celebratedMilestone.rewardType === 'TITLE' && (
                <button
                  type="button"
                  onClick={() => {
                    handleToggleActiveTitle(celebratedMilestone.rewardCode);
                    setCelebratedMilestone(null);
                  }}
                  className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-slate-950 font-black text-sm shadow-lg border-2 border-yellow-200 transition-transform active:scale-95 cursor-pointer flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Kích hoạt danh hiệu ngay</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  sounds.playClick();
                  setCelebratedMilestone(null);
                }}
                className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-white/20 hover:bg-white/30 text-white font-black text-sm border border-white/30 transition-transform active:scale-95 cursor-pointer"
              >
                Tiếp tục học & tích Xu 🚀
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

