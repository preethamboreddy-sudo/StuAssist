import { PageHeader } from '@/components/layout';
import { WeeklyProgressChart } from '@/components/dashboard';
import { Card, ProgressBar } from '@/components/ui';

export function ProgressPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Progress"
        description="Track completion, streaks, and learning activity"
      />

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="font-semibold text-foreground">Overall completion</h3>
          <div className="mt-4 space-y-4">
            <ProgressBar value={42} label="Active roadmap" />
            <ProgressBar value={65} label="Monthly goals" />
            <ProgressBar value={28} label="Skills portfolio" />
          </div>
        </Card>
        <WeeklyProgressChart />
      </div>
    </div>
  );
}
