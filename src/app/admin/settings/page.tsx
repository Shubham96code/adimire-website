import React from 'react';
import { requireRolePage } from '@/lib/rbac';
import SettingsManagerClient from '@/components/admin/SettingsManagerClient';

export const dynamic = 'force-dynamic';

export default async function AdminSettingsPage() {
  await requireRolePage(['ADMIN'], '/admin/settings');
  return <SettingsManagerClient />;
}
