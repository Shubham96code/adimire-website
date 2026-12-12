import React from 'react';
import { requireRolePage } from '@/lib/rbac';
import SupportManagerClient from '@/components/admin/SupportManagerClient';

export const dynamic = 'force-dynamic';

export default async function AdminSupportPage() {
  await requireRolePage(['ADMIN'], '/admin/support');
  return <SupportManagerClient />;
}
