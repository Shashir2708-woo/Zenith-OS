import React, { forwardRef } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface ClayInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerClassName?: string;
}

export const ClayInput = forwardRef<HTMLInputElement, ClayInputProps>(
  ({ label, error, leftIcon, rightIcon, className, containerClassName, ...props }, ref) => {
    return (
      <div className={twMerge('flex flex-col gap-1.5 w-full', containerClassName)}>
        {label && (
          <label className="text-xs font-bold tracking-wider uppercase text-slate-500 ml-1">
            {label}
          </label>
        )}
        <div className="relative flex items-center w-full">
          {leftIcon && (
            <div className="absolute left-4 text-slate-400 pointer-events-none flex items-center">
              {leftIcon}
            </div>
          )}
          <input
            ref={ref}
            className={twMerge(
              clsx(
                'w-full bg-[#EAF0F6] text-slate-800 placeholder-slate-400 font-medium px-4 py-3 rounded-2xl shadow-clay-inset border border-transparent focus:outline-none focus:border-indigo-400 focus:bg-[#E6ECF3] transition-all text-sm',
                leftIcon ? 'pl-11' : '',
                rightIcon ? 'pr-11' : '',
                error ? 'border-rose-400 focus:border-rose-500' : '',
                className
              )
            )}
            {...props}
          />
          {rightIcon && (
            <div className="absolute right-4 text-slate-400 flex items-center cursor-pointer">
              {rightIcon}
            </div>
          )}
        </div>
        {error && <span className="text-xs font-semibold text-rose-500 ml-1">{error}</span>}
      </div>
    );
  }
);

ClayInput.displayName = 'ClayInput';
