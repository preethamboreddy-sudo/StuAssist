import { Flame } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '@/components/ui';

const streakDays = 12;
const weekActivity = [true, true, false, true, true, true, true];

const dayLabels = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

export function StreakWidget() {
  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Learning streak</CardTitle>
        <Flame className="h-5 w-5 text-amber-500" aria-hidden />
      </CardHeader>

      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-semibold text-foreground">{streakDays}</span>
        <span className="text-sm text-muted">days in a row</span>
      </div>

      <div className="mt-4 flex justify-between gap-1" role="list" aria-label="Weekly activity">
        {weekActivity.map((active, index) => (
          <div key={dayLabels[index]} className="flex flex-col items-center gap-1.5">
            <div
              className={`h-8 w-8 rounded-lg transition-colors ${
                active ? 'bg-primary-light' : 'bg-slate-100'
              }`}
              role="listitem"
              aria-label={`${dayLabels[index]}: ${active ? 'active' : 'inactive'}`}
            />
            <span className="text-xs text-muted">{dayLabels[index]}</span>
          </div>
        ))}
      </div>
    </Card>
  );
}
