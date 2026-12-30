import { Mission, AchievementBadge, LuckyWheelPrize } from '../types';
import { UserService } from './UserService';

export class RewardService {
  public static getMissions(): Mission[] {
    const user = UserService.getUser();
    return [
      {
        id: 'm1',
        title: 'Hoàn thành 1 bài học',
        description: 'Hoàn thành bất kỳ 1 bài học Tiếng Anh hôm nay',
        type: 'DAILY',
        target: 1,
        current: Math.min(1, user.history.length > 0 ? 1 : 0),
        xpReward: 20,
        coinReward: 10,
        completed: user.history.length > 0,
        claimed: false,
        icon: '📖'
      },
      {
        id: 'm2',
        title: 'Đạt điểm tuyệt đối (100%)',
        description: 'Hoàn thành 1 bài học không sai câu nào',
        type: 'DAILY',
        target: 1,
        current: user.history.some(h => h.score === 100) ? 1 : 0,
        xpReward: 30,
        coinReward: 20,
        completed: user.history.some(h => h.score === 100),
        claimed: false,
        icon: '💯'
      },
      {
        id: 'm3',
        title: 'Duy trì Chuỗi 3 ngày',
        description: 'Đăng nhập và học tập liên tục 3 ngày',
        type: 'WEEKLY',
        target: 3,
        current: Math.min(3, user.streak),
        xpReward: 50,
        coinReward: 30,
        completed: user.streak >= 3,
        claimed: false,
        icon: '🔥'
      },
      {
        id: 'm4',
        title: 'Đánh bại Chúa Tể Boss',
        description: 'Hoàn thành bài Boss Challenge ở bất kỳ Unit nào',
        type: 'MONTHLY',
        target: 1,
        current: user.completedLessons.some(id => id.includes('boss')) ? 1 : 0,
        xpReward: 100,
        coinReward: 50,
        completed: user.completedLessons.some(id => id.includes('boss')),
        claimed: false,
        icon: '🐲'
      }
    ];
  }

  public static getBadges(): AchievementBadge[] {
    const user = UserService.getUser();
    return [
      {
        id: 'badge_first_step',
        name: 'Hành Trình Bắt Đầu',
        description: 'Hoàn thành bài học đầu tiên trong lộ trình ôn luyện',
        category: 'LESSONS',
        tier: 'BRONZE',
        icon: '🌱',
        requiredValue: 1,
        currentValue: user.completedLessons.length,
        unlocked: user.completedLessons.length >= 1
      },
      {
        id: 'badge_streak_7',
        name: 'Chiến Sĩ Kiên Trì (7 Ngày)',
        description: 'Duy trì chuỗi học tập liên tục 7 ngày',
        category: 'STREAK',
        tier: 'BRONZE',
        icon: '🥉',
        requiredValue: 7,
        currentValue: user.streak,
        unlocked: user.streak >= 7
      },
      {
        id: 'badge_streak_30',
        name: 'Cao Thủ Bền Bỉ (30 Ngày)',
        description: 'Duy trì chuỗi học tập liên tục 30 ngày',
        category: 'STREAK',
        tier: 'SILVER',
        icon: '🥈',
        requiredValue: 30,
        currentValue: user.streak,
        unlocked: user.streak >= 30
      },
      {
        id: 'badge_streak_100',
        name: 'Huyền Thoại Anh Ngữ (100 Ngày)',
        description: 'Duy trì chuỗi học tập liên tục 100 ngày',
        category: 'STREAK',
        tier: 'GOLD',
        icon: '🥇',
        requiredValue: 100,
        currentValue: user.streak,
        unlocked: user.streak >= 100
      },
      {
        id: 'badge_perfect',
        name: 'Học Sinh Xuất Sắc',
        description: 'Đạt điểm tuyệt đối trong 5 bài học',
        category: 'ACCURACY',
        tier: 'SPECIAL',
        icon: '⭐',
        requiredValue: 5,
        currentValue: user.history.filter(h => h.score === 100).length,
        unlocked: user.history.filter(h => h.score === 100).length >= 5
      },
      {
        id: 'badge_boss',
        name: 'Dũng Sĩ Diệt Boss',
        description: 'Đánh bại ít nhất 2 Boss Challenge',
        category: 'BOSS',
        tier: 'GOLD',
        icon: '👑',
        requiredValue: 2,
        currentValue: user.completedLessons.filter(id => id.includes('boss')).length,
        unlocked: user.completedLessons.filter(id => id.includes('boss')).length >= 2
      }
    ];
  }

  public static getWheelPrizes(): LuckyWheelPrize[] {
    return [
      { id: 'p1', label: '+10 Xu', type: 'COINS', amount: 10, color: '#4CAF50', icon: '🪙' },
      { id: 'p2', label: '+30 XP', type: 'XP', amount: 30, color: '#2196F3', icon: '⭐' },
      { id: 'p3', label: '+1 Trái Tim', type: 'HEART', amount: 1, color: '#EF4444', icon: '❤️' },
      { id: 'p4', label: '+50 Xu', type: 'COINS', amount: 50, color: '#FFC107', icon: '💰' },
      { id: 'p5', label: '+100 XP', type: 'XP', amount: 100, color: '#9C27B0', icon: '🚀' },
      { id: 'p6', label: 'Rương Bí Mật', type: 'CHEST', amount: 1, color: '#FF9800', icon: '🎁' }
    ];
  }

  public static openMysteryChest(): { coins: number; xp: number; items: string } {
    const coins = Math.floor(Math.random() * 50) + 30; // 30-80 coins
    const xp = Math.floor(Math.random() * 80) + 40; // 40-120 XP
    UserService.addRewards(xp, coins);
    return {
      coins,
      xp,
      items: 'Vật phẩm may mắn: Huy hiệu HeroBot Bạc ✨'
    };
  }
}
