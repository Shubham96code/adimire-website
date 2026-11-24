import React from 'react';
import { requireRolePage } from '@/lib/rbac';
import DemosManagerClient from '@/components/admin/DemosManagerClient';

export const dynamic = 'force-dynamic';

export default async function AdminDemosPage() {
  await requireRolePage(['ADMIN'], '/admin/demos');
  return <DemosManagerClient />;
}
