import { BookOpen, Flame, Target, TrendingUp } from 'lucide-react';
import { PageHeader } from '@/components/layout';
import {
  WelcomeSection,
  StatCard,
  ContinueLearning,
  DailyGoalsWidget,
  StreakWidget,
  RecommendedRoadmaps,
  WeeklyProgressChart,
} from '@/components/dashboard';

export function DashboardPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Dashboard"
        description="Your learning overview at a glance"
      />

      <div className="space-y-6">
        <WelcomeSection />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Roadmap progress"
            value="42%"
            subtitle="Full Stack Web Dev"
            icon={BookOpen}
            trend={{ value: '+8% this week', positive: true }}
          />
          <StatCard
            title="Skills tracked"
            value="18"
            subtitle="4 in progress"
            icon={TrendingUp}
          />
          <StatCard
            title="Goals completed"
            value="24"
            subtitle="This month"
            icon={Target}
            trend={{ value: '6 remaining', positive: true }}
          />
          <StatCard
            title="Current streak"
            value="12"
            subtitle="days"
            icon={Flame}
            trend={{ value: 'Personal best: 15', positive: true }}
          />
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ContinueLearning />
          </div>
          <DailyGoalsWidget />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <StreakWidget />
          <WeeklyProgressChart />
        </div>

        <RecommendedRoadmaps />
      </div>
    </div>
  );
}
