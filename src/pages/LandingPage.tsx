import {
  HeroSection,
  ProblemsSection,
  FeaturesSection,
  RoadmapShowcase,
  ProgressShowcase,
  CareerPathSection,
  TestimonialsSection,
  CTASection,
  LandingFooter,
} from '@/components/landing';

export function LandingPage() {
  return (
    <>
      <HeroSection />
      <ProblemsSection />
      <FeaturesSection />
      <RoadmapShowcase />
      <ProgressShowcase />
      <CareerPathSection />
      <TestimonialsSection />
      <CTASection />
      <LandingFooter />
    </>
  );
}
