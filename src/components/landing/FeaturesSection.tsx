import { Map, Briefcase, TrendingUp, Target } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { SectionHeader } from './SectionHeader';

const features = [
  {
    icon: Map,
    title: 'Structured roadmaps',
    description: 'Follow clear learning paths with modules, topics, and curated resources.',
  },
  {
    icon: Briefcase,
    title: 'Career guidance',
    description: 'Explore roles, required skills, and roadmaps aligned to your goals.',
  },
  {
    icon: TrendingUp,
    title: 'Progress tracking',
    description: 'See completion rates, streaks, and skill growth in one calm dashboard.',
  },
  {
    icon: Target,
    title: 'Goals & consistency',
    description: 'Set daily targets and build habits that keep you moving forward.',
  },
] as const;

export function FeaturesSection() {
  return (
    <section id="features" className="py-16 sm:py-20">
      <div className="page-container">
        <FadeIn>
          <SectionHeader
            eyebrow="Features"
            title="Everything you need to grow with confidence"
            description="A calm, organized workspace built for students who want clarity and momentum."
          />
        </FadeIn>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <FadeIn key={feature.title} delay={index * 0.06}>
                <article className="group h-full rounded-card border border-border bg-card p-6 shadow-soft transition-shadow duration-200 hover:shadow-card">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-light text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden />
                  </div>
                  <h3 className="mt-4 font-semibold text-foreground">{feature.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{feature.description}</p>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
