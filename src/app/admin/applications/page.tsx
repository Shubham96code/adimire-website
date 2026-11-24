import React from 'react';
import { requireRolePage } from '@/lib/rbac';
import ApplicationsManagerClient from '@/components/admin/ApplicationsManagerClient';

export const dynamic = 'force-dynamic';

export default async function AdminApplicationsPage() {
  await requireRolePage(['ADMIN'], '/admin/applications');
  return <ApplicationsManagerClient />;
}
