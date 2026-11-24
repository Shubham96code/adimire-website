import React from 'react';
import { requireRolePage } from '@/lib/rbac';
import CareersManagerClient from '@/components/admin/CareersManagerClient';

export const dynamic = 'force-dynamic';

export default async function AdminCareersPage() {
  await requireRolePage(['ADMIN'], '/admin/careers');
  return <CareersManagerClient />;
}
