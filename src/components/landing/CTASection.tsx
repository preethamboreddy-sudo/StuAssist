import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui';
import { APP_TAGLINE } from '@/utils/constants';
import { FadeIn } from './FadeIn';

export function CTASection() {
  return (
    <section id="cta" className="py-16 sm:py-20">
      <div className="page-container">
        <FadeIn>
          <div className="relative overflow-hidden rounded-card border border-border bg-primary-light/50 px-6 py-12 text-center sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-primary/10 blur-2xl" />
            <p className="text-sm font-medium text-primary">{APP_TAGLINE}</p>
            <h2 className="mt-2 text-2xl font-semibold text-foreground sm:text-3xl">
              Ready to grow with structure?
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-muted">
              Join StuAssist and turn scattered learning into a clear, achievable plan for
              academics, skills, and your career.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link to="/signup">
                <Button size="lg">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/login">
                <Button variant="outline" size="lg">
                  Log in
                </Button>
              </Link>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
