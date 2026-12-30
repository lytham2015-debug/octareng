import React from 'react';
import { motion } from 'motion/react';
import octarengLogo from '../../assets/images/octareng_logo_1787738286706.jpg';

interface OctarMascotProps {
  mood?: 'happy' | 'celebrating' | 'thinking' | 'cheering' | 'proud' | 'sad';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  speechBubble?: string;
}

export const OctarMascot: React.FC<OctarMascotProps> = ({
  mood = 'happy',
  size = 'md',
  className = '',
  speechBubble
}) => {
  const sizeMap = {
    sm: 'w-12 h-12',
    md: 'w-20 h-20',
    lg: 'w-32 h-32',
    xl: 'w-44 h-44'
  };

  return (
    <div className={`relative flex flex-col items-center justify-center ${className}`}>
      {speechBubble && (
        <motion.div
          initial={{ opacity: 0, y: 10, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="mb-2 max-w-xs bg-white text-indigo-950 text-xs sm:text-sm font-black px-3.5 py-2 rounded-2xl shadow-lg border-2 border-pink-200 relative z-10 text-center"
        >
          {speechBubble}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-white" />
        </motion.div>
      )}

      <motion.div
        animate={
          mood === 'celebrating'
            ? { y: [0, -10, 0], rotate: [0, 4, -4, 0] }
            : mood === 'thinking'
            ? { rotate: [0, 6, 0] }
            : { y: [0, -4, 0] }
        }
        transition={{ repeat: Infinity, duration: mood === 'celebrating' ? 1.2 : 2.5, ease: 'easeInOut' }}
        className={`relative ${sizeMap[size]} flex items-center justify-center rounded-3xl overflow-hidden shadow-lg border-2 border-pink-300 bg-pink-50 p-0.5`}
      >
        <img 
          src={octarengLogo} 
          alt="Octar Mascot" 
          className="w-full h-full object-cover rounded-[22px]" 
          referrerPolicy="no-referrer"
        />
      </motion.div>
    </div>
  );
};

