import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedUser } from '@/lib/rbac';

export async function GET(req: NextRequest) {
  const user = await getAuthenticatedUser(req);
  if (!user) {
    return NextResponse.json(
      { authenticated: false, user: null },
      { status: 200, headers: { 'Cache-Control': 'no-store' } }
    );
  }

  return NextResponse.json(
    {
      authenticated: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        company: user.company,
        phone: user.phone,
        jobTitle: user.jobTitle,
        emailVerified: user.emailVerified,
      },
    },
    { status: 200, headers: { 'Cache-Control': 'no-store' } }
  );
}
