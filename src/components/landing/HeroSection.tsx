import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui';
import { APP_TAGLINE } from '@/utils/constants';
import { DashboardMockup } from './DashboardMockup';
import { FadeInHero } from './FadeIn';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border bg-background">
      <div className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-primary-light/60 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-primary-light/40 blur-3xl" />

      <div className="page-container py-14 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeInHero>
            <p className="text-sm font-medium text-primary">{APP_TAGLINE}</p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem] lg:leading-[1.15]">
              Your Growth Partner for Academics, Skills &amp; Career Success
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              StuAssist helps students follow structured roadmaps, track progress, stay
              consistent, and grow beyond classrooms.
            </p>
            <div className="mt-8 flex flex-col gap-3 xs:flex-row xs:items-center">
              <Link to="/signup">
                <Button size="lg" className="w-full xs:w-auto">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href="#roadmaps">
                <Button variant="outline" size="lg" className="w-full xs:w-auto">
                  Explore Roadmaps
                </Button>
              </a>
            </div>
            <p className="mt-6 text-sm text-muted">
              Free to start · No credit card required
            </p>
          </FadeInHero>

          <FadeInHero className="relative lg:pl-4">
            <div className="absolute -inset-4 rounded-2xl bg-primary-light/30 sm:-inset-6" />
            <div className="relative">
              <DashboardMockup />
            </div>
          </FadeInHero>
        </div>
      </div>
    </section>
  );
}
