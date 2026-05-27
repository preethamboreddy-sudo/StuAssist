import { Quote } from 'lucide-react';
import { FadeIn } from './FadeIn';
import { SectionHeader } from './SectionHeader';

const placeholders = [
  {
    quote: 'StuAssist gave me a clear path when I felt lost between too many online courses.',
    name: 'Student story',
    role: 'Coming soon',
  },
  {
    quote: 'Tracking streaks and daily goals helped me stay consistent through exam season.',
    name: 'Student story',
    role: 'Coming soon',
  },
  {
    quote: 'Connecting skills to career paths made my learning feel purposeful.',
    name: 'Student story',
    role: 'Coming soon',
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-card py-16 sm:py-20">
      <div className="page-container">
        <FadeIn>
          <SectionHeader
            eyebrow="Stories"
            title="Built for students like you"
            description="Real testimonials from our community will appear here soon."
          />
        </FadeIn>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {placeholders.map((item, index) => (
            <FadeIn key={item.quote} delay={index * 0.08}>
              <blockquote className="flex h-full flex-col rounded-card border border-dashed border-border bg-background p-6">
                <Quote className="h-8 w-8 text-primary-light" aria-hidden />
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="mt-4 border-t border-border pt-4">
                  <p className="text-sm font-medium text-foreground">{item.name}</p>
                  <p className="text-xs text-muted">{item.role}</p>
                </footer>
              </blockquote>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
