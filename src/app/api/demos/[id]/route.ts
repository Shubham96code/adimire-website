import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const { errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  try {
    const body = await req.json();
    const { status, notes } = body;

    const updated = await prisma.demoRequest.update({
      where: { id: params.id },
      data: {
        ...(status !== undefined && { status }),
        ...(notes !== undefined && { notes }),
      },
    });

    return NextResponse.json({ success: true, demo: updated });
  } catch {
    return NextResponse.json({ error: 'Failed to update demo request.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const { errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  try {
    await prisma.demoRequest.delete({ where: { id: params.id } });
    return NextResponse.json({ success: true, message: 'Demo request removed.' });
  } catch {
    return NextResponse.json({ error: 'Failed to delete demo request.' }, { status: 500 });
  }
}
