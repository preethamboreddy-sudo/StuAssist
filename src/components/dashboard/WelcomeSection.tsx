import { useAuthStore } from '@/store/authStore';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}

export function WelcomeSection() {
  const user = useAuthStore((s) => s.user);
  const firstName = user?.name?.split(' ')[0] ?? 'there';

  return (
    <section className="rounded-card border border-border bg-card p-5 shadow-soft sm:p-6">
      <p className="text-sm font-medium text-primary">{getGreeting()}</p>
      <h2 className="mt-1 text-xl font-semibold text-foreground sm:text-2xl">
        Welcome back, {firstName}
      </h2>
      <p className="mt-2 max-w-xl text-sm text-muted">
        You&apos;re making steady progress. Pick up where you left off or set a new goal for today.
      </p>
    </section>
  );
}
