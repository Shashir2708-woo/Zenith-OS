import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface ClayBadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'accent' | 'emerald' | 'amber' | 'rose' | 'cyan' | 'purple' | 'subtle';
  size?: 'sm' | 'md';
  icon?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

export const ClayBadge: React.FC<ClayBadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  icon,
  className,
  onClick,
}) => {
  const sizeClasses = {
    sm: 'text-[11px] px-2.5 py-0.5 font-semibold',
    md: 'text-xs px-3 py-1 font-bold',
  }[size];

  const variantClasses = {
    default: 'bg-[#F0F4F9] text-slate-700 shadow-clay-sm border border-white/60',
    accent: 'bg-indigo-50 text-indigo-700 shadow-clay-sm border border-indigo-100',
    emerald: 'bg-emerald-50 text-emerald-700 shadow-clay-sm border border-emerald-100',
    amber: 'bg-amber-50 text-amber-800 shadow-clay-sm border border-amber-100',
    rose: 'bg-rose-50 text-rose-700 shadow-clay-sm border border-rose-100',
    cyan: 'bg-sky-50 text-sky-700 shadow-clay-sm border border-sky-100',
    purple: 'bg-purple-50 text-purple-700 shadow-clay-sm border border-purple-100',
    subtle: 'bg-[#E5EDF5] text-slate-600 shadow-clay-inset border border-transparent',
  }[variant];

  return (
    <span
      onClick={onClick}
      className={twMerge(
        clsx(
          'inline-flex items-center gap-1.5 rounded-full uppercase tracking-wider transition-all select-none',
          onClick ? 'cursor-pointer hover:scale-105 active:scale-95' : '',
          sizeClasses,
          variantClasses,
          className
        )
      )}
    >
      {icon && <span className="inline-flex shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
