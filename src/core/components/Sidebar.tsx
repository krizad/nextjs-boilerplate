'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { LayoutDashboard, Users, Settings, Zap } from 'lucide-react';
import { ThemeToggle } from '@/core/components/ThemeToggle';
import { cn } from '@/core/utils/cn';

export const Sidebar = () => {
  const pathname = usePathname();

  const navItems = [
    {
      name: 'Overview',
      href: '/dashboard',
      icon: LayoutDashboard,
    },
    {
      name: 'Users',
      href: '/users',
      icon: Users,
    },
    {
      name: 'Settings',
      href: '/settings',
      icon: Settings,
    },
  ];

  return (
    <aside className="relative z-10 flex h-full w-64 shrink-0 flex-col border-r border-zinc-200 bg-zinc-50 shadow-sm dark:border-zinc-800 dark:bg-zinc-900/50 dark:backdrop-blur-xl">
      <div className="flex items-center gap-3 border-b border-zinc-200 p-6 text-2xl font-extrabold tracking-tight text-zinc-900 dark:border-zinc-800 dark:text-white">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-blue-500 to-indigo-600 text-white shadow-inner">
          <Zap className="h-4 w-4" />
        </div>
        Nexus
      </div>
      <nav className="flex flex-1 flex-col gap-2 p-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                'relative flex items-center gap-3 rounded-lg px-4 py-2.5 font-semibold transition-colors',
                isActive
                  ? 'text-blue-700 dark:text-blue-400'
                  : 'text-zinc-600 hover:bg-zinc-100 dark:text-zinc-400 dark:hover:bg-zinc-800/50',
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="sidebar-active-indicator"
                  className="absolute inset-0 rounded-lg bg-blue-50 dark:bg-blue-900/30"
                  initial={false}
                  transition={{
                    type: 'spring',
                    stiffness: 400,
                    damping: 30,
                  }}
                />
              )}
              <Icon className="relative z-10 h-5 w-5" />
              <span className="relative z-10">{item.name}</span>
            </Link>
          );
        })}
      </nav>
      <div className="flex items-center justify-between border-t border-zinc-200 p-4 dark:border-zinc-800">
        <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">Theme</span>
        <ThemeToggle />
      </div>
    </aside>
  );
};
