import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { HeroBotMascot } from '../common/HeroBotMascot';
import { Sparkles, ShieldCheck } from 'lucide-react';

interface SplashScreenProps {
  onFinish: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2800);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-between p-6 bg-gradient-to-b from-emerald-500 via-emerald-600 to-green-700 text-white select-none">
      <div className="flex-1 flex flex-col items-center justify-center text-center max-w-sm mx-auto">
        {/* Mascot */}
        <motion.div
          initial={{ scale: 0, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          className="mb-6 relative"
        >
          <HeroBotMascot emotion="waving" size="xl" />
          <motion.div
            animate={{ scale: [1, 1.3, 1] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="absolute -top-2 -right-2 bg-amber-400 p-2 rounded-full text-amber-950 shadow-lg"
          >
            <Sparkles className="w-6 h-6 fill-amber-300" />
          </motion.div>
        </motion.div>

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight drop-shadow-md uppercase text-amber-300 mb-1">
            ENGLISH HERO AI
          </h1>
          <p className="text-sm font-semibold text-emerald-100 mb-3">
            Ôn Luyện Tiếng Anh Từ Gốc • Chuẩn Bộ Giáo Dục
          </p>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-700/60 border border-emerald-400/30 text-xs font-medium text-emerald-100">
            <ShieldCheck className="w-4 h-4 text-emerald-300" />
            <span>Trợ Lý Học Tập AI Thông Minh OctarBot</span>
          </div>
        </motion.div>
      </div>

      {/* Loading Progress Bar */}
      <div className="w-full max-w-xs space-y-2 mb-8">
        <div className="w-full bg-emerald-800/60 rounded-full h-3 overflow-hidden border border-emerald-400/40">
          <motion.div
            className="bg-amber-400 h-full rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 2.6, ease: "easeInOut" }}
          />
        </div>
        <p className="text-[11px] text-emerald-200 text-center font-medium animate-pulse">
          Đang khởi tạo lộ trình học tập...
        </p>
      </div>
    </div>
  );
};
