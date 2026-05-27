import { PageHeader } from '@/components/layout';
import { DailyGoalsWidget } from '@/components/dashboard';
import { Card } from '@/components/ui';

export function GoalsPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title="Goals"
        description="Set daily targets and build learning consistency"
      />

      <DailyGoalsWidget />

      <Card className="mt-6">
        <h3 className="font-semibold text-foreground">Weekly focus</h3>
        <p className="mt-2 text-sm text-muted">
          Complete 3 roadmap modules and practice 5 hours this week.
        </p>
      </Card>
    </div>
  );
}
