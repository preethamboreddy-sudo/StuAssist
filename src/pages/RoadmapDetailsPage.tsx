import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Circle } from 'lucide-react';
import { PageHeader } from '@/components/layout';
import { Card, Badge, ProgressBar, Button } from '@/components/ui';

const modules = [
  { id: '1', title: 'HTML & CSS Foundations', topics: 6, completed: true },
  { id: '2', title: 'JavaScript Essentials', topics: 8, completed: true },
  { id: '3', title: 'React Fundamentals', topics: 10, completed: false },
  { id: '4', title: 'Backend with Node.js', topics: 9, completed: false },
];

export function RoadmapDetailsPage() {
  const { id } = useParams();

  return (
    <div className="mx-auto max-w-3xl">
      <Link
        to="/roadmaps"
        className="mb-4 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to roadmaps
      </Link>

      <PageHeader
        title="Full Stack Web Development"
        description="A structured path from fundamentals to full stack projects"
      />

      <Card className="mb-6">
        <div className="flex items-center justify-between">
          <Badge>In progress</Badge>
          <span className="text-sm text-muted">Roadmap #{id}</span>
        </div>
        <div className="mt-4">
          <ProgressBar value={42} label="Overall progress" />
        </div>
        <Button className="mt-4" size="sm">
          Continue module 3
        </Button>
      </Card>

      <h2 className="mb-4 text-lg font-semibold text-foreground">Modules</h2>
      <ul className="space-y-3" role="list">
        {modules.map((module, index) => (
          <li key={module.id}>
            <Card className="flex items-center gap-4">
              {module.completed ? (
                <CheckCircle2 className="h-5 w-5 shrink-0 text-primary" aria-hidden />
              ) : (
                <Circle className="h-5 w-5 shrink-0 text-slate-300" aria-hidden />
              )}
              <div className="min-w-0 flex-1">
                <p className="font-medium text-foreground">
                  {index + 1}. {module.title}
                </p>
                <p className="text-sm text-muted">{module.topics} topics</p>
              </div>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
