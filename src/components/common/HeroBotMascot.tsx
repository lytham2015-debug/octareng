import React from 'react';
import { motion } from 'motion/react';

interface HeroBotMascotProps {
  emotion?: 'happy' | 'waving' | 'thinking' | 'celebrating' | 'explaining' | 'cheering';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const HeroBotMascot: React.FC<HeroBotMascotProps> = ({
  emotion = 'happy',
  size = 'md',
  className = ''
}) => {
  const sizePixels = {
    sm: 48,
    md: 80,
    lg: 120,
    xl: 180
  }[size];

  return (
    <div className={`relative inline-flex items-center justify-center select-none ${className}`}>
      <motion.svg
        width={sizePixels}
        height={sizePixels}
        viewBox="0 0 200 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        animate={{
          y: emotion === 'celebrating' || emotion === 'cheering' ? [0, -10, 0] : [0, -4, 0],
          rotate: emotion === 'waving' ? [0, 3, -3, 0] : 0
        }}
        transition={{
          repeat: Infinity,
          duration: emotion === 'celebrating' ? 0.8 : 2.5,
          ease: "easeInOut"
        }}
      >
        {/* Glow backdrop */}
        <circle cx="100" cy="100" r="85" fill="#4CAF50" fillOpacity="0.12" />

        {/* Antenna */}
        <line x1="100" y1="45" x2="100" y2="25" stroke="#4CAF50" strokeWidth="6" strokeLinecap="round" />
        <motion.circle 
          cx="100" 
          cy="20" 
          r="10" 
          fill="#FFC107"
          animate={{ scale: [1, 1.25, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        />

        {/* Ears / Side Bolts */}
        <rect x="35" y="75" width="12" height="24" rx="6" fill="#2196F3" />
        <rect x="153" y="75" width="12" height="24" rx="6" fill="#2196F3" />

        {/* Head Base */}
        <rect x="42" y="45" width="116" height="85" rx="28" fill="#4CAF50" />
        {/* Face Screen */}
        <rect x="52" y="55" width="96" height="65" rx="20" fill="#1E293B" />

        {/* Eyes */}
        {emotion === 'happy' || emotion === 'waving' ? (
          <>
            <motion.ellipse cx="78" cy="82" rx="10" ry="12" fill="#38BDF8" />
            <ellipse cx="81" cy="79" rx="3" ry="4" fill="white" />
            <motion.ellipse cx="122" cy="82" rx="10" ry="12" fill="#38BDF8" />
            <ellipse cx="125" cy="79" rx="3" ry="4" fill="white" />
          </>
        ) : emotion === 'celebrating' || emotion === 'cheering' ? (
          <>
            {/* Star Eyes */}
            <path d="M78 72L80 78L86 80L80 82L78 88L76 82L70 80L76 78Z" fill="#FACD15" />
            <path d="M122 72L124 78L130 80L124 82L122 88L120 82L114 80L120 78Z" fill="#FACD15" />
          </>
        ) : emotion === 'thinking' ? (
          <>
            <circle cx="78" cy="80" r="8" fill="#38BDF8" />
            <ellipse cx="122" cy="76" rx="10" ry="4" fill="#38BDF8" />
          </>
        ) : (
          <>
            <circle cx="78" cy="82" r="10" fill="#38BDF8" />
            <circle cx="122" cy="82" r="10" fill="#38BDF8" />
          </>
        )}

        {/* Mouth */}
        {emotion === 'happy' || emotion === 'waving' || emotion === 'explaining' ? (
          <path d="M82 98Q100 112 118 98" stroke="#FFC107" strokeWidth="5" strokeLinecap="round" fill="none" />
        ) : emotion === 'celebrating' || emotion === 'cheering' ? (
          <path d="M78 96Q100 118 122 96Z" fill="#FFC107" />
        ) : emotion === 'thinking' ? (
          <line x1="88" y1="102" x2="112" y2="102" stroke="#FFC107" strokeWidth="5" strokeLinecap="round" />
        ) : (
          <path d="M85 98Q100 108 115 98" stroke="#FFC107" strokeWidth="5" strokeLinecap="round" fill="none" />
        )}

        {/* Body */}
        <rect x="60" y="132" width="80" height="50" rx="20" fill="#4CAF50" />
        {/* Chest Emblem: Hero AI Shield */}
        <circle cx="100" cy="155" r="14" fill="#FFC107" />
        <path d="M100 146L108 152V158L100 164L92 158V152Z" fill="#1E293B" />
        <text x="100" y="159" textAnchor="middle" fill="#FFC107" fontSize="10" fontWeight="bold">H</text>

        {/* Left Arm */}
        <motion.rect
          x="38"
          y="138"
          width="18"
          height="32"
          rx="9"
          fill="#2196F3"
          animate={{
            rotate: emotion === 'waving' || emotion === 'cheering' ? [-15, -40, -15] : 0
          }}
          style={{ originX: 0.8, originY: 0.2 }}
          transition={{ repeat: Infinity, duration: 0.6 }}
        />

        {/* Right Arm */}
        <motion.rect
          x="144"
          y="138"
          width="18"
          height="32"
          rx="9"
          fill="#2196F3"
          animate={{
            rotate: emotion === 'cheering' ? [15, 40, 15] : 0
          }}
          style={{ originX: 0.2, originY: 0.2 }}
          transition={{ repeat: Infinity, duration: 0.6 }}
        />
      </motion.svg>
    </div>
  );
};
