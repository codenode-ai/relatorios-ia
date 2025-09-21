import { useMemo } from 'react';
import { Link } from 'react-router-dom';

import { cn } from '../utils/cn';

const userInitials = (name: string) =>
  name
    .split(' ')
    .map((part) => part.charAt(0))
    .join('')
    .toUpperCase();

export function AppTopbar() {
  const userName = 'Usuário Demo';
  const initials = useMemo(() => userInitials(userName), [userName]);

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div className="flex flex-col">
        <span className="text-xs uppercase tracking-wide text-neutral-400">Organização atual</span>
        <span className="text-base font-semibold text-neutral-800">Acme Inteligência</span>
      </div>
      <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
        <Link
          to="/app/reports/new"
          className={cn(
            'inline-flex items-center justify-center rounded-lg border border-neutral-200 bg-surface px-4 py-2 text-sm font-medium text-neutral-700 shadow-sm transition-colors hover:border-primary-200 hover:text-primary-600',
          )}
        >
          Novo relatório
        </Link>
        <div className="flex items-center gap-3 rounded-full border border-neutral-200 bg-surface px-3 py-2 shadow-sm">
          <div className="flex flex-col leading-tight">
            <span className="text-sm font-medium text-neutral-800">{userName}</span>
            <span className="text-xs text-primary-600">Plano Free (stub)</span>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary-500 text-sm font-semibold text-white">
            {initials}
          </div>
        </div>
      </div>
    </div>
  );
}
