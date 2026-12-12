import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';
import { demoPatchSchema } from '@/lib/validation';

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const { errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  try {
    const raw = await req.json();
    const parsed = demoPatchSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid demo update payload.' },
        { status: 400 }
      );
    }

    const { status, notes } = parsed.data;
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
