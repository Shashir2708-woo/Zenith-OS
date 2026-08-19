import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface ClayCardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  className?: string;
  variant?: 'elevated' | 'sunken' | 'flat' | 'accent';
  hoverEffect?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
}

export const ClayCard: React.FC<ClayCardProps> = ({
  children,
  className,
  variant = 'elevated',
  hoverEffect = false,
  padding = 'lg',
  ...props
}) => {
  const paddingClasses = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-7',
    xl: 'p-9',
  }[padding];

  const variantClasses = {
    elevated: 'bg-[#F8FAFD] shadow-clay-lg border border-white/80',
    sunken: 'bg-[#EAF0F6] shadow-clay-inset border border-transparent',
    flat: 'bg-[#F4F7FB] border border-[#E2E8F0]/60 shadow-clay-sm',
    accent: 'bg-gradient-to-br from-[#EEF2FF] to-[#E0E7FF] shadow-clay-accent border border-white/80',
  }[variant];

  return (
    <motion.div
      whileHover={hoverEffect ? { y: -4, transition: { duration: 0.2 } } : undefined}
      className={twMerge(
        clsx(
          'rounded-3xl relative overflow-hidden transition-all duration-200',
          paddingClasses,
          variantClasses,
          className
        )
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};
