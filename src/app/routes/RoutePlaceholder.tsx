import type { ReactNode } from 'react';

import { Button } from '@/shared/ui/Button';
import { cn } from '@/shared/utils/cn';

type RoutePlaceholderProps = {
  title: string;
  description?: ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  className?: string;
  children?: ReactNode;
};

export function RoutePlaceholder({
  title,
  description,
  actionLabel,
  onAction,
  className,
  children,
}: RoutePlaceholderProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4 rounded-2xl border border-dashed border-neutral-200 bg-surface/70 p-10 text-center shadow-card',
        className,
      )}
    >
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary-100 text-primary-600">
        <span className="text-2xl font-semibold">🚧</span>
      </div>
      <div className="space-y-2">
        <h1 className="text-xl font-semibold text-neutral-900">{title}</h1>
        {description ? <p className="text-sm text-neutral-500">{description}</p> : null}
      </div>
      {children}
      {actionLabel ? (
        <div className="flex justify-center">
          <Button onClick={onAction} variant="primary">
            {actionLabel}
          </Button>
        </div>
      ) : null}
    </div>
  );
}
