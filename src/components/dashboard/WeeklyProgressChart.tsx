import { Card, CardHeader, CardTitle } from '@/components/ui';

const weekData = [
  { day: 'Mon', hours: 1.5 },
  { day: 'Tue', hours: 2 },
  { day: 'Wed', hours: 0.5 },
  { day: 'Thu', hours: 2.5 },
  { day: 'Fri', hours: 1 },
  { day: 'Sat', hours: 3 },
  { day: 'Sun', hours: 2 },
];

const maxHours = Math.max(...weekData.map((d) => d.hours));

export function WeeklyProgressChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly progress</CardTitle>
        <p className="text-sm text-muted">Learning hours this week</p>
      </CardHeader>

      <div
        className="flex h-40 items-end justify-between gap-2 sm:gap-3"
        role="img"
        aria-label="Bar chart of weekly learning hours"
      >
        {weekData.map(({ day, hours }) => {
          const height = maxHours > 0 ? (hours / maxHours) * 100 : 0;
          return (
            <div key={day} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex h-32 w-full items-end justify-center">
                <div
                  className="w-full max-w-[2.5rem] rounded-t-md bg-primary/80 transition-all duration-300 hover:bg-primary"
                  style={{ height: `${height}%`, minHeight: hours > 0 ? '4px' : 0 }}
                  title={`${hours}h`}
                />
              </div>
              <span className="text-xs text-muted">{day}</span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
