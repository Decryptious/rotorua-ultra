'use client';

import { forwardRef, ButtonHTMLAttributes } from 'react';
import { clsx } from 'clsx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, disabled, ...props }, ref) => {
    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={clsx(
          'relative inline-flex items-center justify-center font-medium transition-all duration-300',
          'focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0a0a0a]',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          {
            'bg-gradient-to-r from-[#FF6B35] to-[#FF8F65] text-white hover:shadow-lg hover:shadow-[#FF6B35]/25':
              variant === 'primary',
            'bg-white/10 border border-white/20 text-white hover:bg-white/20':
              variant === 'secondary',
            'text-white/70 hover:text-white hover:bg-white/10':
              variant === 'ghost',
            'bg-[#E63946] text-white hover:bg-[#FF4D5A]':
              variant === 'danger',
          },
          {
            'px-3 py-1.5 text-sm rounded-lg': size === 'sm',
            'px-5 py-2.5 text-base rounded-xl': size === 'md',
            'px-8 py-3.5 text-lg rounded-xl': size === 'lg',
          },
          className
        )}
        {...props}
      >
        {isLoading && (
          <svg
            className="animate-spin -ml-1 mr-2 h-4 w-4"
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
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;