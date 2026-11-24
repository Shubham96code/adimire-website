import React from 'react';
import { requireRolePage } from '@/lib/rbac';
import ContentManagerClient from '@/components/admin/ContentManagerClient';

export const dynamic = 'force-dynamic';

export default async function AdminContentPage() {
  const user = await requireRolePage(['ADMIN', 'EDITOR'], '/admin/content');
  const role = user.role === 'ADMIN' ? 'ADMIN' : 'EDITOR';
  return <ContentManagerClient userRole={role} />;
}
