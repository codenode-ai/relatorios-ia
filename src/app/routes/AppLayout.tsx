import { Outlet } from 'react-router-dom';

import { AppShell } from '@/shared/layout/AppShell';
import { AppSidebar } from '@/shared/layout/AppSidebar';
import { AppTopbar } from '@/shared/layout/AppTopbar';

export function AppLayout() {
  return (
    <AppShell sidebar={<AppSidebar />} topbar={<AppTopbar />}>
      <Outlet />
    </AppShell>
  );
}
