import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface ClayProgressProps {
  value: number; // 0 - 100
  max?: number;
  showLabel?: boolean;
  label?: string;
  color?: 'accent' | 'emerald' | 'amber' | 'cyan' | 'purple';
  height?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const ClayProgress: React.FC<ClayProgressProps> = ({
  value,
  max = 100,
  showLabel = false,
  label,
  color = 'accent',
  height = 'md',
  className,
}) => {
  const percentage = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  const heightClasses = {
    sm: 'h-2.5',
    md: 'h-4',
    lg: 'h-6',
  }[height];

  const gradientColors = {
    accent: 'from-indigo-500 via-indigo-600 to-indigo-700 shadow-[0_2px_8px_rgba(99,102,241,0.4)]',
    emerald: 'from-emerald-400 via-emerald-500 to-emerald-600 shadow-[0_2px_8px_rgba(16,185,129,0.4)]',
    amber: 'from-amber-400 via-amber-500 to-amber-600 shadow-[0_2px_8px_rgba(245,158,11,0.4)]',
    cyan: 'from-sky-400 via-sky-500 to-sky-600 shadow-[0_2px_8px_rgba(14,165,233,0.4)]',
    purple: 'from-purple-400 via-purple-500 to-purple-600 shadow-[0_2px_8px_rgba(139,92,246,0.4)]',
  }[color];

  return (
    <div className={twMerge('w-full flex flex-col gap-1.5', className)}>
      {(showLabel || label) && (
        <div className="flex justify-between items-center text-xs font-semibold text-slate-600 px-0.5">
          <span>{label || 'Progress'}</span>
          <span className="font-bold text-slate-800">{percentage}%</span>
        </div>
      )}
      <div
        className={twMerge(
          'w-full bg-[#E5ECF4] rounded-full p-1 shadow-clay-inset relative overflow-hidden',
          heightClasses
        )}
      >
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className={twMerge(
            'h-full rounded-full bg-gradient-to-r relative',
            gradientColors
          )}
        >
          {/* Subtle glossy sheen on progress fill */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/30 to-transparent rounded-full pointer-events-none" />
        </motion.div>
      </div>
    </div>
  );
};
