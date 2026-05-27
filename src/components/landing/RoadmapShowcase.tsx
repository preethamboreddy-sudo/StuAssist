import { Link } from 'react-router-dom';
import { CheckCircle2, Map } from 'lucide-react';
import { Button } from '@/components/ui';
import { FadeIn } from './FadeIn';
import { SectionHeader } from './SectionHeader';

const roadmaps = [
  { title: 'Full Stack Web Development', modules: 16, progress: 42 },
  { title: 'Data Structures & Algorithms', modules: 12, progress: 0 },
  { title: 'UI/UX Design Basics', modules: 8, progress: 0 },
];

const modules = [
  'HTML & CSS Foundations',
  'JavaScript Essentials',
  'React Fundamentals',
  'Backend with Node.js',
];

export function RoadmapShowcase() {
  return (
    <section id="roadmaps" className="border-y border-border bg-card py-16 sm:py-20">
      <div className="page-container">
        <FadeIn>
          <SectionHeader
            eyebrow="Roadmaps"
            title="Structured paths from start to career-ready"
            description="Each roadmap breaks learning into modules and topics so you always know the next step."
          />
        </FadeIn>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <div className="space-y-3">
              {roadmaps.map((roadmap) => (
                <div
                  key={roadmap.title}
                  className="flex items-center gap-4 rounded-card border border-border bg-background p-4 shadow-soft"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary-light text-primary">
                    <Map className="h-5 w-5" aria-hidden />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium text-foreground">{roadmap.title}</p>
                    <p className="text-sm text-muted">{roadmap.modules} modules</p>
                    {roadmap.progress > 0 ? (
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${roadmap.progress}%` }}
                        />
                      </div>
                    ) : null}
                  </div>
                  {roadmap.progress > 0 ? (
                    <span className="text-sm font-medium text-primary">{roadmap.progress}%</span>
                  ) : null}
                </div>
              ))}
            </div>
            <Link to="/signup" className="mt-6 inline-block">
              <Button variant="secondary">Start a roadmap</Button>
            </Link>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="overflow-hidden rounded-card border border-border shadow-card">
              <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80&auto=format&fit=crop"
                alt="Students collaborating on a learning project"
                className="h-48 w-full object-cover sm:h-56"
                loading="lazy"
              />
              <div className="bg-background p-5 sm:p-6">
                <p className="text-sm font-medium text-primary">Module preview</p>
                <ul className="mt-3 space-y-2" role="list">
                  {modules.map((mod, i) => (
                    <li key={mod} className="flex items-center gap-2 text-sm text-foreground">
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 ${i < 2 ? 'text-primary' : 'text-slate-300'}`}
                        aria-hidden
                      />
                      {mod}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
