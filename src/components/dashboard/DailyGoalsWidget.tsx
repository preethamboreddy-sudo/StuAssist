import { CheckCircle2, Circle } from 'lucide-react';
import { Card, CardHeader, CardTitle } from '@/components/ui';
import { cn } from '@/utils/cn';

const goals = [
  { id: '1', label: 'Complete 1 roadmap module', done: true },
  { id: '2', label: 'Practice coding for 30 minutes', done: false },
  { id: '3', label: 'Review career path skills', done: false },
];

export function DailyGoalsWidget() {
  const completed = goals.filter((g) => g.done).length;

  return (
    <Card className="h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Daily goals</CardTitle>
        <span className="text-sm text-muted">
          {completed}/{goals.length}
        </span>
      </CardHeader>

      <ul className="space-y-3" role="list">
        {goals.map((goal) => (
          <li key={goal.id} className="flex items-start gap-3">
            {goal.done ? (
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
            ) : (
              <Circle className="mt-0.5 h-5 w-5 shrink-0 text-slate-300" aria-hidden />
            )}
            <span
              className={cn(
                'text-sm',
                goal.done ? 'text-muted line-through' : 'text-foreground',
              )}
            >
              {goal.label}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
