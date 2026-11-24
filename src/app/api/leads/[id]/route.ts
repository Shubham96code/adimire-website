import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { requireApiRole } from '@/lib/rbac';

const VALID_STATUSES = new Set([
  'NEW',
  'CONTACTED',
  'IN_DISCUSSION',
  'PROPOSAL_SENT',
  'WON',
  'CLOSED',
]);

export async function PATCH(req: NextRequest, { params }: { params: { id: string } }) {
  const { user, errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  try {
    const { id } = params;
    const body = await req.json();
    const { status, assignedTo, notes, newActivityNote } = body;

    if (status !== undefined && !VALID_STATUSES.has(status)) {
      return NextResponse.json({ error: 'Invalid inquiry status value.' }, { status: 400 });
    }

    const existingLead = await prisma.lead.findUnique({ where: { id } });
    if (!existingLead) {
      return NextResponse.json({ error: 'Inquiry not found.' }, { status: 404 });
    }

    const updateData: Record<string, unknown> = {};
    if (status !== undefined) updateData.status = status;
    if (assignedTo !== undefined) updateData.assignedTo = assignedTo;
    if (notes !== undefined) updateData.notes = notes;

    const updatedLead = await prisma.lead.update({
      where: { id },
      data: updateData,
    });

    if (newActivityNote || (status && status !== existingLead.status)) {
      await prisma.leadActivity.create({
        data: {
          leadId: id,
          action: status && status !== existingLead.status ? `Status changed to ${status}` : 'Admin Note Added',
          notes: newActivityNote || `Status updated from ${existingLead.status} to ${status}`,
          performedBy: user.name,
        },
      });
    }

    return NextResponse.json({ success: true, lead: updatedLead });
  } catch (error) {
    console.error('Update lead error:', error);
    return NextResponse.json({ error: 'Failed to update inquiry.' }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const { user, errorResponse } = await requireApiRole(req, ['ADMIN']);
  if (errorResponse) return errorResponse;

  try {
    await prisma.lead.delete({ where: { id: params.id } });
    try {
      await prisma.auditLog.create({
        data: {
          action: 'INQUIRY_DELETED',
          entity: 'Lead',
          entityId: params.id,
          performedBy: user.email,
        },
      });
    } catch {
      // ignore
    }
    return NextResponse.json({ success: true, message: 'Inquiry deleted.' });
  } catch {
    return NextResponse.json({ error: 'Failed to delete inquiry.' }, { status: 500 });
  }
}
