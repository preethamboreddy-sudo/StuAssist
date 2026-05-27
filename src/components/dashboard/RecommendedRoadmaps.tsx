import { Link } from 'react-router-dom';
import { Map } from 'lucide-react';
import { Card, CardHeader, CardTitle, Badge } from '@/components/ui';

const roadmaps = [
  { id: '2', title: 'Data Structures & Algorithms', level: 'Intermediate', modules: 12 },
  { id: '3', title: 'UI/UX Design Basics', level: 'Beginner', modules: 8 },
  { id: '4', title: 'Cloud Fundamentals', level: 'Beginner', modules: 10 },
];

export function RecommendedRoadmaps() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recommended roadmaps</CardTitle>
      </CardHeader>

      <ul className="divide-y divide-border" role="list">
        {roadmaps.map((roadmap) => (
          <li key={roadmap.id}>
            <Link
              to={`/roadmaps/${roadmap.id}`}
              className="flex items-center gap-4 py-3 transition-colors first:pt-0 last:pb-0 hover:text-primary"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-light text-primary">
                <Map className="h-5 w-5" aria-hidden />
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-foreground">{roadmap.title}</p>
                <p className="text-xs text-muted">{roadmap.modules} modules</p>
              </div>
              <Badge variant="neutral">{roadmap.level}</Badge>
            </Link>
          </li>
        ))}
      </ul>
    </Card>
  );
}
