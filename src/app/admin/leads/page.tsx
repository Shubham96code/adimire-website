import React from 'react';
import { requireRolePage } from '@/lib/rbac';
import InquiriesManagerClient from '@/components/admin/InquiriesManagerClient';

export const dynamic = 'force-dynamic';

export default async function AdminLeadsPage() {
  await requireRolePage(['ADMIN'], '/admin/leads');
  return <InquiriesManagerClient />;
}
