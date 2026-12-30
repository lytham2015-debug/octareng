import React from 'react';
import { UserProfile } from '../../types';
import { UserService } from '../../services/UserService';
import { Heart, Coins, Sparkles, X } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

interface HeartRefillModalProps {
  isOpen: boolean;
  user: UserProfile;
  onClose: () => void;
  onUserUpdate: (updated: UserProfile) => void;
}

export const HeartRefillModal: React.FC<HeartRefillModalProps> = ({
  isOpen,
  user,
  onClose,
  onUserUpdate
}) => {
  if (!isOpen) return null;

  const handleRefillWithCoins = () => {
    sounds.playClick();
    if (user.coins < 30) {
      alert('Bạn cần tối thiểu 30 Xu để hồi đầy 5 Trái Tim!');
      return;
    }
    const updated = UserService.updateProfile({
      coins: user.coins - 30,
      hearts: user.maxHearts
    });
    sounds.playReward();
    onUserUpdate(updated);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl border-2 border-slate-100 relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600 p-1 rounded-xl"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-20 h-20 bg-rose-100 rounded-full flex items-center justify-center mx-auto mb-4 border-4 border-rose-200 animate-bounce">
          <Heart className="w-10 h-10 text-rose-500 fill-rose-500" />
        </div>

        <h3 className="text-xl font-extrabold text-slate-900 mb-1">
          {user.hearts === 0 ? 'Bạn đã hết Trái Tim!' : 'Nạp lại Trái Tim'}
        </h3>
        <p className="text-xs text-slate-500 font-medium mb-6">
          Trái tim giúp bạn vượt qua các câu hỏi thử thách. Hồi đầy ngay bằng Xu!
        </p>

        <div className="bg-rose-50 rounded-2xl p-4 border border-rose-200 mb-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-rose-500 fill-rose-500" />
            <span className="font-extrabold text-sm text-rose-950">
              {user.hearts} / {user.maxHearts} Trái tim
            </span>
          </div>
          <div className="flex items-center gap-1 text-xs font-bold text-amber-600 bg-white px-3 py-1.5 rounded-xl shadow-xs">
            <Coins className="w-4 h-4 text-amber-500 fill-amber-400" />
            <span>30 Xu</span>
          </div>
        </div>

        <button
          onClick={handleRefillWithCoins}
          className="w-full bg-rose-500 hover:bg-rose-600 text-white font-extrabold text-sm py-3.5 px-4 rounded-2xl shadow-lg border-b-4 border-rose-700 active:translate-y-1 transition-all flex items-center justify-center gap-2 mb-3"
        >
          <Sparkles className="w-5 h-5 text-yellow-300" />
          <span>Hồi đầy 5 Trái Tim (30 Xu)</span>
        </button>

        <button
          onClick={onClose}
          className="w-full bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs py-2.5 rounded-xl transition-colors"
        >
          Để sau
        </button>
      </div>
    </div>
  );
};
