import React from 'react';
import { requireRolePage } from '@/lib/rbac';
import PortfolioManagerClient from '@/components/admin/PortfolioManagerClient';

export const dynamic = 'force-dynamic';

export default async function AdminPortfolioPage() {
  const user = await requireRolePage(['ADMIN', 'EDITOR'], '/admin/portfolio');
  const role = user.role === 'ADMIN' ? 'ADMIN' : 'EDITOR';
  return <PortfolioManagerClient userRole={role} />;
}
