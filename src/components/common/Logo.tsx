import { GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { APP_NAME } from '@/utils/constants';
import { cn } from '@/utils/cn';

interface LogoProps {
  showText?: boolean;
  className?: string;
  to?: string;
}

export function Logo({ showText = true, className, to = '/' }: LogoProps) {
  return (
    <Link to={to} className={cn('inline-flex items-center gap-2.5', className)}>
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-white">
        <GraduationCap className="h-5 w-5" aria-hidden />
      </div>
      {showText ? (
        <span className="text-lg font-semibold text-foreground">{APP_NAME}</span>
      ) : null}
    </Link>
  );
}
