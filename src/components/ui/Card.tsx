import { type HTMLAttributes } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '@/utils/cn';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddingStyles = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6',
};

export function Card({
  className,
  hover = false,
  padding = 'md',
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-card border border-border bg-card shadow-soft',
        paddingStyles[padding],
        hover && 'transition-shadow duration-200 hover:shadow-card',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

interface AnimatedCardProps extends HTMLMotionProps<'div'> {
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export function AnimatedCard({
  className,
  hover = false,
  padding = 'md',
  children,
  ...props
}: AnimatedCardProps) {
  return (
    <motion.div
      initial={false}
      className={cn(
        'rounded-card border border-border bg-card shadow-soft',
        paddingStyles[padding],
        hover && 'transition-shadow duration-200 hover:shadow-card',
        className,
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function CardHeader({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('mb-4', className)} {...props} />;
}

export function CardTitle({
  className,
  ...props
}: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn('text-base font-semibold text-foreground', className)}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn('mt-1 text-sm text-muted', className)} {...props} />
  );
}
