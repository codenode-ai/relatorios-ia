import { forwardRef } from 'react';
import type { ButtonHTMLAttributes } from 'react';

import { cn } from '../utils/cn';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  isFullWidth?: boolean;
};

const baseStyles =
  'inline-flex items-center justify-center gap-2 rounded-lg border border-transparent px-4 py-2 text-sm font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60';

const variantStyles: Record<ButtonVariant, string> = {
  primary: 'bg-primary-600 text-white hover:bg-primary-500',
  secondary: 'border-neutral-200 bg-surface text-neutral-700 hover:border-primary-200 hover:text-primary-600',
  ghost: 'bg-transparent text-neutral-600 hover:text-primary-600 hover:bg-primary-50',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', isFullWidth = false, type = 'button', ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(baseStyles, variantStyles[variant], isFullWidth && 'w-full', className)}
        {...props}
      />
    );
  },
);

Button.displayName = 'Button';
