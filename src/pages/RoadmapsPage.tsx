import { Link } from 'react-router-dom';
import { Map } from 'lucide-react';
import { PageHeader } from '@/components/layout';
import { Card, Badge, ProgressBar } from '@/components/ui';

const roadmaps = [
  { id: '1', title: 'Full Stack Web Development', level: 'Intermediate', progress: 42, modules: 16 },
  { id: '2', title: 'Data Structures & Algorithms', level: 'Intermediate', progress: 0, modules: 12 },
  { id: '3', title: 'UI/UX Design Basics', level: 'Beginner', progress: 0, modules: 8 },
];

export function RoadmapsPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Roadmaps"
        description="Structured learning paths to guide your growth"
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {roadmaps.map((roadmap) => (
          <Link key={roadmap.id} to={`/roadmaps/${roadmap.id}`}>
            <Card hover className="h-full transition-transform hover:-translate-y-0.5">
              <div className="flex items-start justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-light text-primary">
                  <Map className="h-5 w-5" aria-hidden />
                </div>
                <Badge variant="neutral">{roadmap.level}</Badge>
              </div>
              <h3 className="mt-4 font-semibold text-foreground">{roadmap.title}</h3>
              <p className="mt-1 text-sm text-muted">{roadmap.modules} modules</p>
              {roadmap.progress > 0 ? (
                <div className="mt-4">
                  <ProgressBar value={roadmap.progress} showValue />
                </div>
              ) : null}
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
