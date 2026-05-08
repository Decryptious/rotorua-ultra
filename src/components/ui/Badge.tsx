'use client';

import { clsx } from 'clsx';
import { HTMLAttributes } from 'react';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'trap' | 'treasure';
  size?: 'sm' | 'md';
}

export default function Badge({
  className,
  variant = 'default',
  size = 'sm',
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center font-medium rounded-full',
        {
          'bg-white/10 text-white/80': variant === 'default',
          'bg-[#16C172]/20 text-[#16C172] border border-[#16C172]/30': variant === 'treasure',
          'bg-[#E63946]/20 text-[#E63946] border border-[#E63946]/30': variant === 'trap',
          'bg-[#16C172]/20 text-[#16C172]': variant === 'success',
          'bg-[#F59E0B]/20 text-[#F59E0B]': variant === 'warning',
          'bg-[#E63946]/20 text-[#E63946]': variant === 'danger',
          'bg-[#00A8E8]/20 text-[#00A8E8]': variant === 'info',
        },
        {
          'px-2 py-0.5 text-xs': size === 'sm',
          'px-3 py-1 text-sm': size === 'md',
        },
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}