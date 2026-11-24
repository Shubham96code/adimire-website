import React from 'react';
import { requireRolePage } from '@/lib/rbac';
import UsersManagerClient from '@/components/admin/UsersManagerClient';

export const dynamic = 'force-dynamic';

export default async function AdminUsersPage() {
  const user = await requireRolePage(['ADMIN'], '/admin/users');
  return <UsersManagerClient currentAdminId={user.id} />;
}
