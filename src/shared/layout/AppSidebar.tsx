import { NavLink } from 'react-router-dom';

import { LogoIcon } from '../icons/LogoIcon';
import { cn } from '../utils/cn';

const mainNav = [
  { label: 'Dashboard', to: '/app/dashboard' },
  { label: 'Projetos', to: '/app/projects' },
  { label: 'Relatórios', to: '/app/reports' },
  { label: 'Configurações', to: '/app/settings' },
  { label: 'Faturamento', to: '/app/billing' },
];

const adminNav = [
  { label: 'Visão geral', to: '/admin/overview' },
  { label: 'Usuários', to: '/admin/users' },
  { label: 'Assinaturas', to: '/admin/subscriptions' },
  { label: 'Uso', to: '/admin/usage' },
  { label: 'Templates', to: '/admin/templates' },
  { label: 'Logs', to: '/admin/logs' },
];

export function AppSidebar() {
  return (
    <nav className="flex w-full flex-1 flex-col gap-9">
      <div className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-primary-600">
        <LogoIcon className="h-9 w-9" />
        Relatórios IA
      </div>
      <div className="flex flex-col gap-6">
        <SidebarSection title="Aplicação" items={mainNav} />
        <SidebarSection title="Admin" items={adminNav} />
      </div>
      <p className="mt-auto text-xs text-neutral-400">
        v0.1.0 • Base inicial para autenticação, faturamento e paywall.
      </p>
    </nav>
  );
}

type SidebarSectionProps = {
  title: string;
  items: Array<{ label: string; to: string }>;
};

function SidebarSection({ title, items }: SidebarSectionProps) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-semibold uppercase tracking-wide text-neutral-400">{title}</p>
      <ul className="space-y-1">
        {items.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                cn(
                  'block rounded-lg px-3 py-2 text-sm font-medium text-neutral-600 transition hover:bg-primary-50 hover:text-primary-600',
                  isActive && 'bg-primary-100 text-primary-700',
                )
              }
            >
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
