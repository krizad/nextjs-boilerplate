import React from 'react';

export const OverviewStats = () => {
  const stats = [
    {
      title: 'Total Revenue',
      value: '$45,231.89',
      change: '+20.1%',
      trend: 'up',
      icon: (
        <svg
          className="h-6 w-6 text-emerald-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
          />
        </svg>
      ),
    },
    {
      title: 'Active Users',
      value: '2,350',
      change: '+15.2%',
      trend: 'up',
      icon: (
        <svg
          className="h-6 w-6 text-blue-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
      ),
    },
    {
      title: 'Churn Rate',
      value: '1.2%',
      change: '-0.4%',
      trend: 'down', // good because it's churn
      icon: (
        <svg
          className="h-6 w-6 text-rose-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6"
          />
        </svg>
      ),
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {stats.map((stat, idx) => (
        <div
          key={idx}
          className="group relative overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm transition-all hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900"
        >
          {/* Subtle gradient background effect on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-zinc-50 to-transparent opacity-0 transition-opacity group-hover:opacity-100 dark:from-zinc-800/50" />

          <div className="relative z-10 flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{stat.title}</p>
              <h3 className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                {stat.value}
              </h3>
            </div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-zinc-50 transition-transform group-hover:scale-110 dark:bg-zinc-800">
              {stat.icon}
            </div>
          </div>

          <div className="relative z-10 mt-4 flex items-center text-sm">
            <span
              className={`font-semibold ${
                stat.trend === 'up' && stat.title !== 'Churn Rate'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : stat.trend === 'down' && stat.title === 'Churn Rate'
                    ? 'text-emerald-600 dark:text-emerald-400'
                    : 'text-rose-600 dark:text-rose-400'
              }`}
            >
              {stat.change}
            </span>
            <span className="ml-2 text-zinc-500 dark:text-zinc-400">from last month</span>
          </div>
        </div>
      ))}
    </div>
  );
};
