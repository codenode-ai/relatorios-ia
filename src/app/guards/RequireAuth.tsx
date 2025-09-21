import type { ReactNode } from 'react';
import { Outlet } from 'react-router-dom';

/**
 * Guard placeholder: substitua por checagens reais de sessão Supabase na Fase 4.
 */
export function RequireAuth({ children }: { children?: ReactNode }) {
  // TODO: Integrar com Supabase Auth e redirecionar para /login quando não autenticado.
  if (children) {
    return <>{children}</>;
  }

  return <Outlet />;
}
