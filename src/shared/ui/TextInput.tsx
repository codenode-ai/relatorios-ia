import type { InputHTMLAttributes, ReactNode } from 'react';

import { cn } from '../utils/cn';

type TextInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: ReactNode;
  hint?: ReactNode;
  error?: ReactNode;
};

export function TextInput({
  className,
  label,
  hint,
  error,
  id,
  required,
  ...props
}: TextInputProps) {
  const inputId = id ?? (typeof label === 'string' ? label.toLowerCase().replace(/\s+/g, '-') : undefined);
  const hasError = Boolean(error);

  return (
    <label className="flex w-full flex-col gap-1 text-sm font-medium text-neutral-700" htmlFor={inputId}>
      {label}
      <input
        id={inputId}
        required={required}
        className={cn(
          'w-full rounded-lg border border-neutral-200 bg-surface px-3 py-2 text-neutral-900 shadow-sm transition focus:border-primary-300 focus:outline-none focus:ring-2 focus:ring-primary-200 disabled:cursor-not-allowed disabled:bg-neutral-100',
          hasError && 'border-danger-400 focus:ring-danger-200',
          className,
        )}
        {...props}
      />
      <span className={cn('text-xs font-normal text-neutral-500', hasError && 'text-danger-500')}>
        {error ?? hint ?? '\u00A0'}
      </span>
    </label>
  );
}
