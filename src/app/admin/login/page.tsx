import { redirect } from 'next/navigation';
import { getAuthenticatedUser } from '@/lib/rbac';

export default async function LegacyAdminLoginRedirect() {
  const user = await getAuthenticatedUser();
  if (user) {
    redirect(user.role === 'CLIENT' ? '/dashboard' : '/admin');
  }
  redirect('/login?next=/admin');
}
