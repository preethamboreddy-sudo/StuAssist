import { Link } from 'react-router-dom';
import { Briefcase } from 'lucide-react';
import { Button } from '@/components/ui';
import { FadeIn } from './FadeIn';
import { SectionHeader } from './SectionHeader';

const careers = [
  {
    title: 'Software Engineer',
    skills: ['JavaScript', 'React', 'Node.js', 'Git'],
  },
  {
    title: 'Data Analyst',
    skills: ['SQL', 'Python', 'Excel', 'Visualization'],
  },
  {
    title: 'UX Designer',
    skills: ['Figma', 'Research', 'Prototyping', 'UI Design'],
  },
];

export function CareerPathSection() {
  return (
    <section id="careers" className="border-t border-border bg-primary-dark py-16 text-white sm:py-20">
      <div className="page-container">
        <FadeIn>
          <SectionHeader
            eyebrow="Career paths"
            title="Connect learning to real careers"
            description="Explore roles, understand required skills, and follow roadmaps built for where you want to go."
            theme="dark"
          />
        </FadeIn>

        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-16">
          <div className="space-y-4">
            {careers.map((career, index) => (
              <FadeIn key={career.title} delay={index * 0.06}>
                <article className="rounded-card border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white">
                      <Briefcase className="h-5 w-5" aria-hidden />
                    </div>
                    <h3 className="font-semibold text-white">{career.title}</h3>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {career.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-medium text-primary-light"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </article>
              </FadeIn>
            ))}
            <Link to="/signup">
              <Button
                variant="outline"
                className="border-white/30 bg-transparent text-white hover:bg-white/10"
              >
                Explore career paths
              </Button>
            </Link>
          </div>

          <FadeIn delay={0.1}>
            <div className="overflow-hidden rounded-card shadow-card">
              <img
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800&q=80&auto=format&fit=crop"
                alt="Student working on laptop toward career goals"
                className="h-64 w-full object-cover sm:h-80"
                loading="lazy"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
