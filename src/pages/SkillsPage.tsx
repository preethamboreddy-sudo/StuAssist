import { Sparkles } from 'lucide-react';
import { PageHeader } from '@/components/layout';
import { Card, ProgressBar } from '@/components/ui';

const skills = [
  { name: 'JavaScript', level: 72 },
  { name: 'React', level: 58 },
  { name: 'TypeScript', level: 45 },
  { name: 'Node.js', level: 30 },
  { name: 'CSS', level: 80 },
];

export function SkillsPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        title="Skills"
        description="Track your skill development over time"
      />

      <Card>
        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" aria-hidden />
          <h2 className="font-semibold text-foreground">Your skills</h2>
        </div>
        <ul className="space-y-5">
          {skills.map((skill) => (
            <li key={skill.name}>
              <ProgressBar value={skill.level} label={skill.name} />
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
