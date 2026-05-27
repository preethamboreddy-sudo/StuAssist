import { BookOpen, Flame, Target, TrendingUp } from 'lucide-react';

export function DashboardMockup() {
  return (
    <div
      className="overflow-hidden rounded-card border border-border bg-card shadow-card"
      aria-hidden
    >
      <div className="flex items-center gap-1.5 border-b border-border bg-slate-50 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-primary" />
        <span className="ml-2 text-xs text-muted">StuAssist Dashboard</span>
      </div>

      <div className="flex min-h-[280px] sm:min-h-[320px]">
        <aside className="hidden w-16 shrink-0 border-r border-border bg-slate-50/80 p-2 sm:block">
          <div className="mx-auto mt-2 h-7 w-7 rounded-lg bg-primary" />
          <div className="mt-4 space-y-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="mx-auto h-6 w-6 rounded-md bg-primary-light" />
            ))}
          </div>
        </aside>

        <div className="flex-1 p-4 sm:p-5">
          <div className="rounded-lg bg-primary-light/50 px-3 py-2">
            <p className="text-xs font-medium text-primary">Good afternoon</p>
            <p className="text-sm font-semibold text-foreground">Welcome back, Alex</p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {[
              { icon: BookOpen, label: '42%', sub: 'Roadmap' },
              { icon: TrendingUp, label: '18', sub: 'Skills' },
              { icon: Target, label: '24', sub: 'Goals' },
              { icon: Flame, label: '12', sub: 'Streak' },
            ].map(({ icon: Icon, label, sub }) => (
              <div
                key={sub}
                className="rounded-lg border border-border bg-background p-2.5 sm:p-3"
              >
                <Icon className="h-3.5 w-3.5 text-primary" />
                <p className="mt-1 text-sm font-semibold text-foreground">{label}</p>
                <p className="text-[10px] text-muted">{sub}</p>
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-lg border border-border p-3">
            <p className="text-xs font-medium text-foreground">Continue learning</p>
            <p className="mt-1 text-[10px] text-muted">Full Stack Web Development</p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full w-[42%] rounded-full bg-primary" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
