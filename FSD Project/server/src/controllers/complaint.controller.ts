import { Request, Response } from 'express';
import { prisma } from '../config/prisma';
import { AuthRequest } from '../middleware/auth.middleware';
import { logAudit } from '../utils/audit';

function generateComplaintTrackingId(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `GT-CMP-${year}-${rand}`;
}

export async function createComplaint(req: AuthRequest, res: Response): Promise<void> {
  const userId = req.user!.userId;
  const { subject, description, category, location, priority, departmentId } = req.body;

  const trackingId = generateComplaintTrackingId();

  const complaint = await prisma.complaint.create({
    data: {
      trackingId,
      subject,
      description,
      category,
      location,
      priority: priority || 'MEDIUM',
      departmentId,
      userId,
      status: 'SUBMITTED',
      statusHistory: {
        create: {
          status: 'SUBMITTED',
          description: 'Complaint registered by citizen.',
          updatedBy: req.user!.fullName,
        },
      },
    },
    include: {
      department: true,
      statusHistory: true,
    },
  });

  await prisma.notification.create({
    data: {
      userId,
      title: 'Complaint Registered',
      message: `Your complaint (${trackingId}) has been submitted to ${complaint.department.name}.`,
      type: 'COMPLAINT_UPDATE',
      link: `/complaints/${complaint.id}`,
    },
  });

  await logAudit({
    userId,
    action: 'COMPLAINT_CREATED',
    entityType: 'Complaint',
    entityId: complaint.id,
    details: { trackingId, subject },
  });

  res.status(201).json({ success: true, message: 'Complaint registered', data: complaint });
}

export async function getMyComplaints(req: AuthRequest, res: Response): Promise<void> {
  const complaints = await prisma.complaint.findMany({
    where: { userId: req.user!.userId },
    include: { department: { select: { name: true, code: true } } },
    orderBy: { updatedAt: 'desc' },
  });
  res.json({ success: true, data: complaints });
}

export async function getComplaintById(req: AuthRequest, res: Response): Promise<void> {
  const isAdmin = req.user!.role === 'ADMIN';
  const id = req.params.id as string;
  const complaint = await prisma.complaint.findFirst({
    where: isAdmin ? { id } : { id, userId: req.user!.userId },
    include: {
      department: true,
      documents: true,
      statusHistory: { orderBy: { changedAt: 'desc' } },
    },
  });

  if (!complaint) {
    res.status(404).json({ success: false, message: 'Complaint not found' });
    return;
  }

  res.json({ success: true, data: complaint });
}

export async function trackComplaintByTrackingId(req: Request, res: Response): Promise<void> {
  const complaint = await prisma.complaint.findUnique({
    where: { trackingId: req.params.trackingId as string },
    select: {
      id: true,
      trackingId: true,
      subject: true,
      category: true,
      priority: true,
      status: true,
      createdAt: true,
      updatedAt: true,
      department: { select: { name: true } },
      statusHistory: { orderBy: { changedAt: 'desc' } },
    },
  });

  if (!complaint) {
    res.status(404).json({ success: false, message: 'No complaint found with that Tracking ID' });
    return;
  }

  res.json({ success: true, data: complaint });
}

export async function updateComplaintStatus(req: AuthRequest, res: Response): Promise<void> {
  const { status, description, resolutionNotes, departmentId } = req.body;

  const existing = await prisma.complaint.findUnique({ where: { id: req.params.id as string } });
  if (!existing) {
    res.status(404).json({ success: false, message: 'Complaint not found' });
    return;
  }

  const updated = await prisma.complaint.update({
    where: { id: existing.id },
    data: {
      status,
      resolutionNotes: resolutionNotes ?? existing.resolutionNotes,
      departmentId: departmentId ?? existing.departmentId,
      resolvedAt: status === 'RESOLVED' || status === 'CLOSED' ? new Date() : existing.resolvedAt,
      statusHistory: {
        create: {
          status,
          description,
          updatedBy: req.user!.fullName,
        },
      },
    },
    include: {
      department: true,
      statusHistory: { orderBy: { changedAt: 'desc' } },
    },
  });

  await prisma.notification.create({
    data: {
      userId: existing.userId,
      title: 'Complaint Status Updated',
      message: `Complaint ${existing.trackingId} is now ${status.replace(/_/g, ' ')}.`,
      type: 'COMPLAINT_UPDATE',
      link: `/complaints/${existing.id}`,
    },
  });

  await logAudit({
    userId: req.user!.userId,
    action: 'COMPLAINT_STATUS_UPDATED',
    entityType: 'Complaint',
    entityId: existing.id,
    details: { status, description },
  });

  res.json({ success: true, message: 'Complaint updated', data: updated });
}
