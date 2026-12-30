import React, { useState, useEffect } from 'react';
import { UserProfile, LeaderboardUser } from '../../types';
import { GoogleSheetsService } from '../../services/GoogleSheetsService';
import { Trophy, Medal, Flame, RefreshCw, FileSpreadsheet, Award } from 'lucide-react';
import { sounds } from '../../utils/soundEffects';

interface LeaderboardScreenProps {
  user: UserProfile;
  onOpenGasModal: () => void;
}

export const LeaderboardScreen: React.FC<LeaderboardScreenProps> = ({ user, onOpenGasModal }) => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardUser[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchLeaderboard = async () => {
    setLoading(true);
    const gasData = await GoogleSheetsService.fetchLeaderboardFromSheet();
    if (gasData && gasData.length > 0) {
      let list = gasData.map((item) => {
        const isMe = item.id === user.id || 
                     (item.name && item.name.toLowerCase() === (user.fullName || '').toLowerCase());
        return {
          ...item,
          isCurrentUser: isMe
        };
      });

      list.sort((a, b) => b.xp - a.xp);
      list = list.map((item, index) => ({
        ...item,
        rank: index + 1
      }));

      setLeaderboard(list);
    } else {
      setLeaderboard([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchLeaderboard();
  }, [user]);

  const top3 = leaderboard.slice(0, 3);
  const remaining = leaderboard.slice(3);

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-amber-500 via-amber-600 to-orange-600 rounded-3xl p-6 sm:p-7 text-white shadow-xl flex items-center justify-between border border-amber-400/30 relative overflow-hidden">
        <div className="space-y-1.5 z-10">
          <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3.5 py-1 rounded-full text-xs font-black uppercase tracking-wider text-amber-100 shadow-xs border border-white/20">
            <Trophy className="w-3.5 h-3.5 text-yellow-200 fill-yellow-200 animate-bounce" />
            <span>Bảng Vàng Thi Đua</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black drop-shadow-xs">Top Học Sinh Xuất Sắc 🏆</h2>
          <p className="text-xs text-amber-100 font-medium max-w-md">Đồng bộ trực tiếp dữ liệu theo thời gian thực từ Google Sheets.</p>
        </div>

        <button
          onClick={() => { sounds.playClick(); fetchLeaderboard(); }}
          className="p-3.5 bg-white/20 hover:bg-white/30 active:scale-95 rounded-2xl transition-all backdrop-blur-md border border-white/30 shadow-md shrink-0 z-10"
          title="Tải lại bảng xếp hạng"
        >
          <RefreshCw className={`w-6 h-6 ${loading ? 'animate-spin' : ''}`} />
        </button>

        <div className="absolute -right-8 -bottom-8 w-40 h-40 bg-yellow-400/20 rounded-full blur-xl pointer-events-none" />
      </div>

      {/* Podium Top 3 */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4 items-end pt-4">
        
        {/* Silver #2 */}
        {top3[1] && (
          <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-lg border-2 border-slate-200/90 text-center space-y-2.5 relative hover:-translate-y-1 transition-transform">
            <div className="w-9 h-9 rounded-2xl bg-slate-200 text-slate-700 font-black text-xs flex items-center justify-center mx-auto -mt-9 border-2 border-white shadow-md">
              🥈 #2
            </div>
            <div className="text-3xl sm:text-4xl drop-shadow-xs">{top3[1].avatar}</div>
            <div>
              <p className="font-black text-slate-900 text-xs sm:text-sm line-clamp-1">{top3[1].name}</p>
              <p className="text-[10px] text-slate-500 font-bold">{top3[1].className}</p>
            </div>
            <div className="bg-slate-100/90 rounded-xl py-1.5 text-xs font-black text-slate-800 border border-slate-200">
              ⚡ {top3[1].xp} XP
            </div>
          </div>
        )}

        {/* Gold #1 */}
        {top3[0] && (
          <div className="bg-gradient-to-b from-amber-50 to-white rounded-3xl p-4 sm:p-5 shadow-2xl border-2 border-amber-300 text-center space-y-2.5 relative scale-105 z-10 hover:scale-110 transition-transform">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-white font-black text-sm flex items-center justify-center mx-auto -mt-10 border-2 border-white shadow-lg">
              👑 #1
            </div>
            <div className="text-4xl sm:text-5xl drop-shadow-md">{top3[0].avatar}</div>
            <div>
              <p className="font-black text-slate-900 text-xs sm:text-sm line-clamp-1">{top3[0].name}</p>
              <p className="text-[10px] text-amber-700 font-bold">{top3[0].className}</p>
            </div>
            <div className="bg-gradient-to-r from-amber-100 to-yellow-100 rounded-xl py-2 text-xs font-black text-amber-900 border border-amber-200/80 shadow-xs">
              ⭐ {top3[0].xp} XP
            </div>
          </div>
        )}

        {/* Bronze #3 */}
        {top3[2] && (
          <div className="bg-white rounded-3xl p-4 sm:p-5 shadow-lg border-2 border-slate-200/90 text-center space-y-2.5 relative hover:-translate-y-1 transition-transform">
            <div className="w-9 h-9 rounded-2xl bg-amber-800 text-white font-black text-xs flex items-center justify-center mx-auto -mt-9 border-2 border-white shadow-md">
              🥉 #3
            </div>
            <div className="text-3xl sm:text-4xl drop-shadow-xs">{top3[2].avatar}</div>
            <div>
              <p className="font-black text-slate-900 text-xs sm:text-sm line-clamp-1">{top3[2].name}</p>
              <p className="text-[10px] text-slate-500 font-bold">{top3[2].className}</p>
            </div>
            <div className="bg-slate-100/90 rounded-xl py-1.5 text-xs font-black text-slate-800 border border-slate-200">
              ⚡ {top3[2].xp} XP
            </div>
          </div>
        )}

      </div>

      {/* Full Leaderboard Table */}
      <div className="bg-white rounded-3xl shadow-xl border-2 border-slate-200/90 p-5 space-y-2.5">
        <h3 className="font-black text-slate-900 text-sm mb-3 px-2 flex items-center gap-2">
          <span>🏅 Xếp Hạng Học Sinh</span>
        </h3>

        {remaining.map((st, idx) => (
          <div
            key={st.id || idx}
            className={`flex items-center justify-between p-3.5 rounded-2xl transition-all border ${
              st.isCurrentUser
                ? 'bg-amber-50/90 border-amber-300 shadow-xs font-black ring-2 ring-amber-200'
                : 'bg-slate-50/70 border-slate-100 hover:bg-slate-100/80'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className="font-black text-xs text-slate-500 w-7 text-center">
                #{st.rank || idx + 4}
              </span>
              <span className="text-2xl">{st.avatar}</span>
              <div>
                <p className="text-xs sm:text-sm font-black text-slate-900">{st.name}</p>
                <p className="text-[10px] text-slate-500 font-bold">{st.className}</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-amber-600 font-bold text-xs bg-amber-50 px-2 py-1 rounded-lg border border-amber-100">
                <Flame className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span>{st.weeklyStreak} ngày</span>
              </div>
              <div className="bg-indigo-50 px-3 py-1.5 rounded-xl text-xs font-black text-indigo-700 border border-indigo-200 shadow-xs">
                {st.xp} XP
              </div>
            </div>
          </div>
        ))}

        {/* Configure Sheets Banner */}
        <div className="pt-4 text-center">
          <button
            onClick={() => { sounds.playClick(); onOpenGasModal(); }}
            className="inline-flex items-center gap-2 text-xs font-extrabold text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-4 py-2 rounded-2xl border border-indigo-200"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Kết nối Google Sheets để xem điểm thực tế cả lớp</span>
          </button>
        </div>
      </div>

    </div>
  );
};
