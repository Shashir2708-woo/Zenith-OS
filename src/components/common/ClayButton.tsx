import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { useSystem } from '../../context/SystemContext';

interface ClayButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: React.ReactNode;
  className?: string;
  variant?: 'primary' | 'secondary' | 'subtle' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  soundType?: 'click' | 'pop' | 'success' | 'zenith';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const ClayButton: React.FC<ClayButtonProps> = ({
  children,
  className,
  variant = 'secondary',
  size = 'md',
  soundType = 'click',
  isLoading = false,
  leftIcon,
  rightIcon,
  onClick,
  disabled,
  ...props
}) => {
  const { playTactileSound } = useSystem();

  const sizeClasses = {
    sm: 'px-3.5 py-1.5 text-xs rounded-full gap-1.5',
    md: 'px-5 py-2.5 text-sm rounded-full gap-2',
    lg: 'px-7 py-3.5 text-base rounded-full gap-2.5',
    icon: 'p-2.5 rounded-full w-10 h-10',
  }[size];

  const variantClasses = {
    primary:
      'bg-gradient-to-r from-indigo-500 to-indigo-600 text-white shadow-clay-accent border border-white/30 hover:from-indigo-600 hover:to-indigo-700 active:shadow-clay-accent-active',
    secondary:
      'bg-[#F8FAFD] text-slate-800 shadow-clay-btn border border-white/80 hover:bg-[#F2F5FA] active:shadow-clay-inset',
    subtle:
      'bg-[#EAF0F6] text-slate-700 shadow-clay-inset hover:bg-[#E2EAF2] border border-transparent',
    danger:
      'bg-gradient-to-r from-rose-500 to-rose-600 text-white shadow-clay-sm border border-white/30 hover:from-rose-600 hover:to-rose-700',
    ghost:
      'bg-transparent text-slate-600 hover:bg-slate-200/50 shadow-none border-none',
  }[variant];

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled || isLoading) return;
    playTactileSound(soundType);
    if (onClick) onClick(e);
  };

  return (
    <motion.button
      whileTap={{ scale: disabled || isLoading ? 1 : 0.94 }}
      whileHover={{ y: disabled || isLoading ? 0 : -1.5 }}
      transition={{ type: 'spring', stiffness: 450, damping: 25 }}
      onClick={handleClick}
      disabled={disabled || isLoading}
      className={twMerge(
        clsx(
          'font-semibold inline-flex items-center justify-center cursor-pointer select-none transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none',
          sizeClasses,
          variantClasses,
          className
        )
      )}
      {...props}
    >
      {isLoading ? (
        <svg
          className="animate-spin -ml-1 mr-2 h-4 w-4 text-current"
          fill="none"
          viewBox="0 0 24 24"
        >
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
          />
        </svg>
      ) : (
        <>
          {leftIcon && <span className="inline-flex shrink-0">{leftIcon}</span>}
          <span>{children}</span>
          {rightIcon && <span className="inline-flex shrink-0">{rightIcon}</span>}
        </>
      )}
    </motion.button>
  );
};
