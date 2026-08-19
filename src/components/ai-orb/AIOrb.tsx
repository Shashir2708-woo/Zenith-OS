import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AIMode } from '../../types/chat';
import { useSystem } from '../../context/SystemContext';
import { Sparkles, Brain } from 'lucide-react';

interface AIOrbProps {
  mode?: AIMode;
  isThinking?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'hero';
  showStatus?: boolean;
  onClick?: () => void;
  className?: string;
}

export const AIOrb: React.FC<AIOrbProps> = ({
  mode = 'STUDY',
  isThinking = false,
  size = 'md',
  showStatus = true,
  onClick,
  className = '',
}) => {
  const { playTactileSound } = useSystem();
  const [isHovered, setIsHovered] = useState(false);

  const sizeDimensions = {
    sm: 'w-16 h-16',
    md: 'w-28 h-28',
    lg: 'w-40 h-40',
    hero: 'w-48 h-48 sm:w-56 sm:h-56',
  }[size];

  const modeTheme = {
    STUDY: {
      gradientClass: 'clay-orb-3d',
      glowColor: 'rgba(99, 102, 241, 0.4)',
      accentColor: '#6366F1',
      title: 'Neural Core • Study Active',
    },
    FOCUS: {
      gradientClass: 'clay-orb-focus',
      glowColor: 'rgba(16, 185, 129, 0.4)',
      accentColor: '#10B981',
      title: 'Deep Focus Matrix',
    },
    PROJECT: {
      gradientClass: 'clay-orb-project',
      glowColor: 'rgba(245, 158, 11, 0.4)',
      accentColor: '#F59E0B',
      title: 'Project Architecture',
    },
    PLANNING: {
      gradientClass: 'clay-orb-planning',
      glowColor: 'rgba(14, 165, 233, 0.4)',
      accentColor: '#0EA5E9',
      title: 'Tactical Planning',
    },
    ANALYSIS: {
      gradientClass: 'clay-orb-analysis',
      glowColor: 'rgba(139, 92, 246, 0.4)',
      accentColor: '#8B5CF6',
      title: 'Cognitive Analysis',
    },
    CASUAL: {
      gradientClass: 'clay-orb-casual',
      glowColor: 'rgba(244, 63, 94, 0.4)',
      accentColor: '#F43F5E',
      title: 'Companion Channel',
    },
  }[mode];

  const handleClick = () => {
    playTactileSound('zenith');
    if (onClick) onClick();
  };

  return (
    <div className={`relative flex flex-col items-center justify-center select-none ${className}`}>
      {/* Outer ambient pulsing clay halo */}
      <motion.div
        animate={{
          scale: isThinking ? [1, 1.15, 1] : [1, 1.06, 1],
          opacity: isThinking ? [0.4, 0.8, 0.4] : [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: isThinking ? 1.5 : 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="absolute rounded-full pointer-events-none filter blur-2xl"
        style={{
          width: size === 'hero' ? '280px' : size === 'lg' ? '200px' : '140px',
          height: size === 'hero' ? '280px' : size === 'lg' ? '200px' : '140px',
          backgroundColor: modeTheme.accentColor,
        }}
      />

      {/* Orbital Clay Gyroscope Rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
        className="absolute rounded-full border border-white/40 pointer-events-none"
        style={{
          width: size === 'hero' ? '260px' : size === 'lg' ? '190px' : '130px',
          height: size === 'hero' ? '260px' : size === 'lg' ? '190px' : '130px',
          borderStyle: 'dashed',
          borderWidth: '1.5px',
        }}
      />

      {/* Main 3D Spherical Clay Orb */}
      <motion.div
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.92 }}
        animate={{
          y: [-4, 6, -4],
          rotate: isThinking ? [0, 5, -5, 0] : [0, 2, -2, 0],
        }}
        transition={{
          y: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
          rotate: { duration: isThinking ? 1.2 : 8, repeat: Infinity, ease: 'easeInOut' },
          type: 'spring',
          stiffness: 300,
          damping: 20,
        }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        onClick={handleClick}
        className={`relative rounded-full cursor-pointer transition-all duration-500 ${sizeDimensions} ${modeTheme.gradientClass} flex items-center justify-center`}
      >
        {/* Clay Specular Light Highlights */}
        <div className="absolute top-2.5 left-4 w-7 h-4 bg-white/60 rounded-full blur-[1.5px] transform -rotate-45 pointer-events-none" />
        <div className="absolute top-4 left-3 w-3 h-2 bg-white/80 rounded-full pointer-events-none" />

        {/* Center Brain / Core Symbol */}
        <motion.div
          animate={{
            scale: isThinking ? [0.9, 1.1, 0.9] : [1, 1.04, 1],
            opacity: [0.85, 1, 0.85],
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-white drop-shadow-md flex items-center justify-center pointer-events-none"
        >
          {size === 'hero' || size === 'lg' ? (
            <Brain className="w-12 h-12 sm:w-16 sm:h-16 text-white/90" />
          ) : (
            <Sparkles className="w-6 h-6 text-white/90" />
          )}
        </motion.div>

        {/* Dynamic Thinking Wave Particles */}
        {isThinking && (
          <div className="absolute -bottom-2 flex items-center gap-1 bg-white/90 px-3 py-1 rounded-full shadow-clay-sm">
            <motion.span
              animate={{ height: ['4px', '14px', '4px'] }}
              transition={{ duration: 0.6, repeat: Infinity }}
              className="w-1 bg-indigo-600 rounded-full inline-block"
            />
            <motion.span
              animate={{ height: ['8px', '18px', '8px'] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: 0.2 }}
              className="w-1 bg-indigo-600 rounded-full inline-block"
            />
            <motion.span
              animate={{ height: ['4px', '14px', '4px'] }}
              transition={{ duration: 0.6, repeat: Infinity, delay: 0.4 }}
              className="w-1 bg-indigo-600 rounded-full inline-block"
            />
          </div>
        )}
      </motion.div>

      {/* Status Pill Badge */}
      {showStatus && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 flex items-center gap-2 px-3.5 py-1.5 bg-[#F8FAFD] rounded-full shadow-clay-sm border border-white text-xs font-semibold text-slate-700"
        >
          <span className="relative flex h-2 w-2">
            <span
              className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75"
              style={{ backgroundColor: modeTheme.accentColor }}
            />
            <span
              className="relative inline-flex rounded-full h-2 w-2"
              style={{ backgroundColor: modeTheme.accentColor }}
            />
          </span>
          <span className="tracking-wide">
            {isThinking ? 'ZENITH COMPUTING...' : isHovered ? 'CLICK TO SYNCHRONIZE' : 'ZENITH ONLINE'}
          </span>
        </motion.div>
      )}
    </div>
  );
};
