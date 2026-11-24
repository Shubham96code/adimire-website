import React from 'react';
import { requireRolePage } from '@/lib/rbac';
import ServicesManagerClient from '@/components/admin/ServicesManagerClient';

export const dynamic = 'force-dynamic';

export default async function AdminServicesPage() {
  const user = await requireRolePage(['ADMIN', 'EDITOR'], '/admin/services');
  const role = user.role === 'ADMIN' ? 'ADMIN' : 'EDITOR';
  return <ServicesManagerClient userRole={role} />;
}
