import { Briefcase } from 'lucide-react';
import { PageHeader } from '@/components/layout';
import { Card, Badge } from '@/components/ui';

const careers = [
  {
    id: '1',
    title: 'Software Engineer',
    description: 'Build and maintain applications across the stack.',
    skills: ['JavaScript', 'React', 'Node.js', 'Git'],
  },
  {
    id: '2',
    title: 'Data Analyst',
    description: 'Turn data into insights for better decisions.',
    skills: ['SQL', 'Python', 'Excel', 'Visualization'],
  },
  {
    id: '3',
    title: 'UX Designer',
    description: 'Design intuitive, user-centered digital experiences.',
    skills: ['Figma', 'User Research', 'Prototyping', 'UI Design'],
  },
];

export function CareerPathsPage() {
  return (
    <div className="mx-auto max-w-7xl">
      <PageHeader
        title="Career Paths"
        description="Explore roles and the skills you need to get there"
      />

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {careers.map((career) => (
          <Card key={career.id} hover>
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-light text-primary">
              <Briefcase className="h-5 w-5" aria-hidden />
            </div>
            <h3 className="mt-4 font-semibold text-foreground">{career.title}</h3>
            <p className="mt-2 text-sm text-muted">{career.description}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {career.skills.map((skill) => (
                <Badge key={skill} variant="neutral">
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
