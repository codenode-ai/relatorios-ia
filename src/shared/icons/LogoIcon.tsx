import type { SVGProps } from 'react';

export function LogoIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      {...props}
    >
      <rect x="3" y="5" width="26" height="22" rx="6" className="fill-primary-100" />
      <path
        d="M9 11h14M9 16h9M9 21h6"
        strokeWidth={2}
        strokeLinecap="round"
        className="stroke-primary-600"
      />
      <rect x="20" y="16" width="5" height="9" rx="2" className="fill-accent-200" />
    </svg>
  );
}
