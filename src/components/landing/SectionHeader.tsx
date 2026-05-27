import { cn } from '@/utils/cn';

interface SectionHeaderProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  align = 'center',
  theme = 'light',
  className,
}: SectionHeaderProps) {
  const isDark = theme === 'dark';

  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow ? (
        <p
          className={cn(
            'text-sm font-medium',
            isDark ? 'text-primary-light' : 'text-primary',
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          'text-2xl font-semibold tracking-tight sm:text-3xl',
          isDark ? 'text-white' : 'text-foreground',
          eyebrow && 'mt-2',
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            'mt-3 text-base sm:text-lg',
            isDark ? 'text-primary-light/90' : 'text-muted',
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
