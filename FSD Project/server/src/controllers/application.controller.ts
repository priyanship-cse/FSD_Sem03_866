import { Response } from 'express';
import { prisma } from '../config/prisma';
import { AuthRequest } from '../middleware/auth.middleware';
import { logAudit } from '../utils/audit';

function generateTrackingNumber(): string {
  const year = new Date().getFullYear();
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `GT-APP-${year}-${rand}`;
}

export async function createApplication(req: AuthRequest, res: Response): Promise<void> {
  const userId = req.user!.userId;
  const { title, applicantName, applicantPhone, referenceNumber, notes, departmentId, schemeId, serviceId } = req.body;

  const trackingNumber = generateTrackingNumber();

  const application = await prisma.application.create({
    data: {
      trackingNumber,
      title,
      applicantName,
      applicantPhone,
      referenceNumber,
      notes,
      userId,
      departmentId: departmentId || null,
      schemeId: schemeId || null,
      serviceId: serviceId || null,
      status: 'SUBMITTED',
      statusHistory: {
        create: {
          status: 'SUBMITTED',
          description: 'Application created and submitted for tracking.',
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
      title: 'Application Submitted',
      message: `Application "${title}" (${trackingNumber}) has been registered.`,
      type: 'APPLICATION_UPDATE',
      link: `/applications/${application.id}`,
    },
  });

  await logAudit({
    userId,
    action: 'APPLICATION_CREATED',
    entityType: 'Application',
    entityId: application.id,
    details: { trackingNumber, title },
  });

  res.status(201).json({ success: true, message: 'Application created', data: application });
}

export async function getMyApplications(req: AuthRequest, res: Response): Promise<void> {
  const { status, search } = req.query;
  const where: any = { userId: req.user!.userId };

  if (status && typeof status === 'string' && status !== 'ALL') {
    where.status = status;
  }
  if (search && typeof search === 'string') {
    where.OR = [
      { title: { contains: search, mode: 'insensitive' } },
      { trackingNumber: { contains: search, mode: 'insensitive' } },
    ];
  }

  const applications = await prisma.application.findMany({
    where,
    include: {
      department: { select: { name: true, code: true } },
      scheme: { select: { title: true } },
      service: { select: { name: true } },
    },
    orderBy: { updatedAt: 'desc' },
  });

  res.json({ success: true, data: applications });
}

export async function getApplicationById(req: AuthRequest, res: Response): Promise<void> {
  const isAdmin = req.user!.role === 'ADMIN';
  const id = req.params.id as string;
  const application = await prisma.application.findFirst({
    where: isAdmin ? { id } : { id, userId: req.user!.userId },
    include: {
      department: true,
      scheme: true,
      service: true,
      documents: true,
      statusHistory: { orderBy: { changedAt: 'desc' } },
    },
  });

  if (!application) {
    res.status(404).json({ success: false, message: 'Application not found' });
    return;
  }

  res.json({ success: true, data: application });
}

export async function updateApplicationStatus(req: AuthRequest, res: Response): Promise<void> {
  const { status, description } = req.body;
  const isAdmin = req.user!.role === 'ADMIN';

  const id = req.params.id as string;
  const existing = await prisma.application.findFirst({
    where: isAdmin ? { id } : { id, userId: req.user!.userId },
  });

  if (!existing) {
    res.status(404).json({ success: false, message: 'Application not found' });
    return;
  }

  const updated = await prisma.application.update({
    where: { id: existing.id },
    data: {
      status,
      statusHistory: {
        create: {
          status,
          description,
          updatedBy: req.user!.fullName,
        },
      },
    },
    include: {
      statusHistory: { orderBy: { changedAt: 'desc' } },
    },
  });

  await prisma.notification.create({
    data: {
      userId: existing.userId,
      title: 'Application Status Updated',
      message: `Application ${existing.trackingNumber} is now ${status.replace(/_/g, ' ')}.`,
      type: 'APPLICATION_UPDATE',
      link: `/applications/${existing.id}`,
    },
  });

  await logAudit({
    userId: req.user!.userId,
    action: 'APPLICATION_STATUS_UPDATED',
    entityType: 'Application',
    entityId: existing.id,
    details: { status, description },
  });

  res.json({ success: true, message: 'Status updated', data: updated });
}

export async function deleteApplication(req: AuthRequest, res: Response): Promise<void> {
  const existing = await prisma.application.findFirst({
    where: { id: req.params.id as string, userId: req.user!.userId },
  });

  if (!existing) {
    res.status(404).json({ success: false, message: 'Application not found' });
    return;
  }

  await prisma.application.delete({ where: { id: existing.id } });
  res.json({ success: true, message: 'Application deleted' });
}
