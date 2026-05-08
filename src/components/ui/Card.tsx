'use client';

import { forwardRef, HTMLAttributes } from 'react';
import { clsx } from 'clsx';
import Image from 'next/image';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'elevated';
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = 'default', hover = false, padding = 'md', children, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={clsx(
          'relative overflow-hidden rounded-2xl transition-all duration-500',
          {
            'bg-white/5 border border-white/10': variant === 'default',
            'glass': variant === 'glass',
            'glass-elevated': variant === 'elevated',
          },
          {
            'hover:border-white/20 hover:shadow-xl hover:shadow-black/20': hover,
          },
          {
            'p-0': padding === 'none',
            'p-3': padding === 'sm',
            'p-5': padding === 'md',
            'p-8': padding === 'lg',
          },
          className
        )}
        {...props}
      >
        {children}
      </div>
    );
  }
);

Card.displayName = 'Card';

interface CardImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function CardImage({ src, alt, className, priority = false }: CardImageProps) {
  return (
    <div className={clsx('relative aspect-video overflow-hidden', className)}>
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-105"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        priority={priority}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    </div>
  );
}

interface CardContentProps extends HTMLAttributes<HTMLDivElement> {}

export function CardContent({ className, children, ...props }: CardContentProps) {
  return <div className={clsx('p-5', className)} {...props}>{children}</div>;
}

interface CardTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
}

export function CardTitle({ as: Tag = 'h3', className, children, ...props }: CardTitleProps) {
  return (
    <Tag className={clsx('text-xl font-semibold text-white', className)} {...props}>
      {children}
    </Tag>
  );
}

interface CardDescriptionProps extends HTMLAttributes<HTMLParagraphElement> {}

export function CardDescription({ className, children, ...props }: CardDescriptionProps) {
  return (
    <p className={clsx('text-white/60 text-sm mt-2 line-clamp-2', className)} {...props}>
      {children}
    </p>
  );
}

export default Card;