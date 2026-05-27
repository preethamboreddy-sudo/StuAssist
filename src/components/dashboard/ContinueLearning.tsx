import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Card, CardHeader, CardTitle, ProgressBar, Button } from '@/components/ui';

const activeRoadmap = {
  id: '1',
  title: 'Full Stack Web Development',
  module: 'React Fundamentals',
  progress: 42,
};

export function ContinueLearning() {
  return (
    <Card hover className="h-full">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Continue learning</CardTitle>
        <BookOpen className="h-5 w-5 text-primary" aria-hidden />
      </CardHeader>

      <h4 className="font-medium text-foreground">{activeRoadmap.title}</h4>
      <p className="mt-1 text-sm text-muted">Current: {activeRoadmap.module}</p>

      <div className="mt-4">
        <ProgressBar value={activeRoadmap.progress} label="Roadmap progress" />
      </div>

      <Link to={`/roadmaps/${activeRoadmap.id}`} className="mt-4 inline-block">
        <Button variant="secondary" size="sm">
          Resume
          <ArrowRight className="h-4 w-4" />
        </Button>
      </Link>
    </Card>
  );
}
