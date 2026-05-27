import { Compass, Layers, TrendingDown, HelpCircle } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { SectionHeader } from './SectionHeader';

const problems = [
  {
    icon: Layers,
    title: 'Too many resources',
    description: 'Scattered tutorials and courses make it hard to know where to begin.',
  },
  {
    icon: Compass,
    title: 'No clear direction',
    description: 'Without a plan, it’s easy to jump between topics and lose momentum.',
  },
  {
    icon: TrendingDown,
    title: 'Inconsistent progress',
    description: 'Busy schedules and unclear next steps break learning streaks.',
  },
  {
    icon: HelpCircle,
    title: 'Unclear career path',
    description: 'Hard to connect daily learning with long-term career goals.',
  },
] as const;

export function ProblemsSection() {
  return (
    <section id="problems" className="bg-card py-16 sm:py-20">
      <div className="page-container">
        <FadeIn>
          <SectionHeader
            eyebrow="The challenge"
            title="Students deserve clarity, not chaos"
            description="StuAssist answers the question every student asks: What should I do next?"
          />
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {problems.map((item, index) => {
            const Icon = item.icon;
            return (
              <FadeIn key={item.title} delay={index * 0.06}>
                <article className="h-full rounded-card border border-border bg-background p-6 shadow-soft">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-muted">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <h3 className="mt-4 font-semibold text-foreground">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.description}</p>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
