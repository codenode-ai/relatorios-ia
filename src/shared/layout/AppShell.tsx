import type { ReactNode } from 'react';

import { cn } from '../utils/cn';

type AppShellProps = {
  sidebar?: ReactNode;
  topbar?: ReactNode;
  children: ReactNode;
  className?: string;
};

export function AppShell({ sidebar, topbar, children, className }: AppShellProps) {
  return (
    <div className={cn('flex min-h-screen bg-background text-neutral-900', className)}>
      {sidebar ? (
        <aside className="hidden w-64 flex-shrink-0 border-r border-neutral-200 bg-surface/80 p-6 lg:flex">
          {sidebar}
        </aside>
      ) : null}
      <div className="flex min-h-screen flex-1 flex-col">
        {topbar ? (
          <header className="sticky top-0 z-20 border-b border-neutral-200 bg-surface/80 px-4 py-3 backdrop-blur supports-backdrop-blur:bg-surface/70">
            {topbar}
          </header>
        ) : null}
        <main className="flex-1 px-4 py-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
}
