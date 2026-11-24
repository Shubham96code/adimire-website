import React from 'react';
import { requireRolePage } from '@/lib/rbac';
import ProductsManagerClient from '@/components/admin/ProductsManagerClient';

export const dynamic = 'force-dynamic';

export default async function AdminProductsPage() {
  const user = await requireRolePage(['ADMIN', 'EDITOR'], '/admin/products');
  const role = user.role === 'ADMIN' ? 'ADMIN' : 'EDITOR';
  return <ProductsManagerClient userRole={role} />;
}
