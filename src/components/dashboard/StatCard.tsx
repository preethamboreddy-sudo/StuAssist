import { type LucideIcon } from 'lucide-react';
import { AnimatedCard } from '@/components/ui';
import { cn } from '@/utils/cn';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  trend?: { value: string; positive?: boolean };
  className?: string;
}

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  className,
}: StatCardProps) {
  return (
    <AnimatedCard className={cn('flex flex-col', className)} hover>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-muted">{title}</p>
          <p className="mt-1 text-2xl font-semibold text-foreground">{value}</p>
          {subtitle ? (
            <p className="mt-0.5 text-xs text-muted">{subtitle}</p>
          ) : null}
        </div>
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-light text-primary">
          <Icon className="h-5 w-5" aria-hidden />
        </div>
      </div>
      {trend ? (
        <p
          className={cn(
            'mt-3 text-xs font-medium',
            trend.positive ? 'text-primary' : 'text-muted',
          )}
        >
          {trend.value}
        </p>
      ) : null}
    </AnimatedCard>
  );
}
