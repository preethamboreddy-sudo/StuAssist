import { Link } from 'react-router-dom';
import { Flame, Target } from 'lucide-react';
import { Button } from '@/components/ui';
import { FadeIn } from './FadeIn';
import { SectionHeader } from './SectionHeader';

const weekDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const weekActive = [true, true, false, true, true, true, true];

export function ProgressShowcase() {
  return (
    <section id="progress" className="py-16 sm:py-20">
      <div className="page-container">
        <FadeIn>
          <SectionHeader
            eyebrow="Progress"
            title="Track growth and build consistency"
            description="Completion percentages, daily goals, and streaks keep you motivated without overwhelm."
          />
        </FadeIn>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <FadeIn className="order-2 lg:order-1">
            <div className="overflow-hidden rounded-card border border-border shadow-card">
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80&auto=format&fit=crop"
                alt="Clean minimal desk setup for focused learning"
                className="h-48 w-full object-cover sm:h-56"
                loading="lazy"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.1} className="order-1 lg:order-2">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-card border border-border bg-card p-5 shadow-soft sm:col-span-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-foreground">Learning streak</h3>
                  <Flame className="h-5 w-5 text-amber-500" aria-hidden />
                </div>
                <p className="mt-2">
                  <span className="text-3xl font-semibold text-foreground">12</span>
                  <span className="ml-2 text-sm text-muted">days in a row</span>
                </p>
                <div className="mt-4 flex justify-between gap-1">
                  {weekDays.map((day, i) => (
                    <div key={`${day}-${i}`} className="flex flex-col items-center gap-1.5">
                      <div
                        className={`h-8 w-8 rounded-lg ${weekActive[i] ? 'bg-primary-light' : 'bg-slate-100'}`}
                      />
                      <span className="text-xs text-muted">{day}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-card border border-border bg-card p-5 shadow-soft">
                <div className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-primary" aria-hidden />
                  <h3 className="font-semibold text-foreground">Daily goals</h3>
                </div>
                <p className="mt-2 text-2xl font-semibold text-foreground">1/3</p>
                <p className="text-sm text-muted">completed today</p>
              </div>

              <div className="rounded-card border border-border bg-card p-5 shadow-soft">
                <p className="text-sm text-muted">Weekly hours</p>
                <p className="mt-1 text-2xl font-semibold text-foreground">12.5h</p>
                <div className="mt-3 flex h-12 items-end gap-1">
                  {[40, 55, 20, 70, 35, 90, 60].map((h, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t bg-primary/80"
                      style={{ height: `${h}%` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <Link to="/signup" className="mt-6 inline-block">
              <Button>Track your progress</Button>
            </Link>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
