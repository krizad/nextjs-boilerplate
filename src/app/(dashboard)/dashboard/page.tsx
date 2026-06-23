import React from 'react';
import { OverviewStats } from '@/features/dashboard/components/OverviewStats';

export const metadata = {
  title: 'Dashboard | Nexus',
};

export default function DashboardPage() {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 flex flex-col gap-8 duration-500">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
          Overview
        </h1>
        <p className="mt-2 text-lg text-zinc-600 dark:text-zinc-400">
          Welcome back! Here&apos;s what&apos;s happening with your projects today.
        </p>
      </div>

      <OverviewStats />

      {/* Placeholder for future charts/content */}
      <div className="mt-4 rounded-2xl border border-dashed border-zinc-200 bg-white p-8 text-center dark:border-zinc-800 dark:bg-zinc-900/50">
        <h3 className="text-lg font-semibold text-zinc-900 dark:text-white">Recent Activity</h3>
        <p className="mt-2 text-zinc-500 dark:text-zinc-400">
          Connect your API to load real-time analytics data here.
        </p>
      </div>
    </div>
  );
}
