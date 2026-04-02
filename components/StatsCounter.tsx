"use client";

interface Stat {
  value: string;
  label: string;
}

interface StatsCounterProps {
  stats: Stat[];
  bgColor?: string;
}

export default function StatsCounter({
  stats = [
    { value: '25K+', label: 'Guests Served Yearly' },
    { value: '18', label: 'Years of Culinary Craft' },
    { value: '4.9', label: 'Average Guest Rating' },
    { value: '120+', label: 'Curated Seasonal Dishes' },
  ],
  bgColor = 'bg-primary text-primary-foreground',
}: Partial<StatsCounterProps>) {
  return (
    <section className={`py-16 ${bgColor}`}>
      <div className="container mx-auto max-w-7xl px-4">
        <div className="animate-fade-in-up grid gap-8 text-center grid-cols-2 md:grid-cols-4">
          {stats.map(function (stat, i) {
            return (
              <div key={i} className="card-hover rounded-xl p-4">
                <p className="text-4xl font-bold md:text-5xl">{stat.value}</p>
                <p className="mt-2 text-sm uppercase tracking-wider opacity-80">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
