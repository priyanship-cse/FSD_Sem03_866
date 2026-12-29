import { Response } from 'express';
import { prisma } from '../config/prisma';
import { AuthRequest } from '../middleware/auth.middleware';
import { logAudit } from '../utils/audit';

export async function getAdminAnalytics(_req: AuthRequest, res: Response): Promise<void> {
  const [
    totalUsers,
    totalSchemes,
    totalJobs,
    totalApplications,
    totalComplaints,
    applicationsByStatus,
    complaintsByStatus,
  ] = await Promise.all([
    prisma.user.count(),
    prisma.governmentScheme.count(),
    prisma.governmentJob.count(),
    prisma.application.count(),
    prisma.complaint.count(),
    prisma.application.groupBy({ by: ['status'], _count: { status: true } }),
    prisma.complaint.groupBy({ by: ['status'], _count: { status: true } }),
  ]);

  res.json({
    success: true,
    data: {
      counts: {
        totalUsers,
        totalSchemes,
        totalJobs,
        totalApplications,
        totalComplaints,
      },
      applicationsByStatus: applicationsByStatus.map((a) => ({
        status: a.status,
        count: a._count.status,
      })),
      complaintsByStatus: complaintsByStatus.map((c) => ({
        status: c.status,
        count: c._count.status,
      })),
    },
  });
}

export async function getAllUsers(_req: AuthRequest, res: Response): Promise<void> {
  const users = await prisma.user.findMany({
    select: {
      id: true,
      fullName: true,
      email: true,
      phone: true,
      state: true,
      isActive: true,
      createdAt: true,
      role: { select: { name: true } },
    },
    orderBy: { createdAt: 'desc' },
  });
  res.json({ success: true, data: users });
}

export async function toggleUserStatus(req: AuthRequest, res: Response): Promise<void> {
  const user = await prisma.user.findUnique({ where: { id: req.params.id as string } });
  if (!user) {
    res.status(404).json({ success: false, message: 'User not found' });
    return;
  }

  const updated = await prisma.user.update({
    where: { id: user.id },
    data: { isActive: !user.isActive },
    select: { id: true, isActive: true, fullName: true },
  });

  await logAudit({
    userId: req.user!.userId,
    action: updated.isActive ? 'USER_ACTIVATED' : 'USER_DEACTIVATED',
    entityType: 'User',
    entityId: updated.id,
  });

  res.json({ success: true, message: 'User status updated', data: updated });
}

export async function createScheme(req: AuthRequest, res: Response): Promise<void> {
  const { title, summary, description, benefits, eligibility, requiredDocuments, state, categoryId, departmentId } = req.body;
  const slug = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`;

  const scheme = await prisma.governmentScheme.create({
    data: {
      title,
      slug,
      summary,
      description,
      benefits,
      eligibility,
      requiredDocuments: Array.isArray(requiredDocuments) ? requiredDocuments : [],
      state: state || 'All India',
      categoryId,
      departmentId,
    },
  });

  await logAudit({
    userId: req.user!.userId,
    action: 'SCHEME_CREATED',
    entityType: 'GovernmentScheme',
    entityId: scheme.id,
  });

  res.status(201).json({ success: true, data: scheme });
}

export async function deleteScheme(req: AuthRequest, res: Response): Promise<void> {
  await prisma.governmentScheme.delete({ where: { id: req.params.id as string } });
  await logAudit({
    userId: req.user!.userId,
    action: 'SCHEME_DELETED',
    entityType: 'GovernmentScheme',
    entityId: req.params.id as string,
  });
  res.json({ success: true, message: 'Scheme deleted' });
}

export async function createJob(req: AuthRequest, res: Response): Promise<void> {
  const { title, organization, category, qualification, vacancies, salaryRange, location, description, lastDate } = req.body;
  const slug = `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`;

  const job = await prisma.governmentJob.create({
    data: {
      title,
      slug,
      organization,
      category,
      qualification,
      vacancies: Number(vacancies) || 1,
      salaryRange,
      location: location || 'All India',
      description,
      lastDate: new Date(lastDate),
    },
  });

  await logAudit({
    userId: req.user!.userId,
    action: 'JOB_CREATED',
    entityType: 'GovernmentJob',
    entityId: job.id,
  });

  res.status(201).json({ success: true, data: job });
}

export async function deleteJob(req: AuthRequest, res: Response): Promise<void> {
  await prisma.governmentJob.delete({ where: { id: req.params.id as string } });
  res.json({ success: true, message: 'Job deleted' });
}

export async function getAllApplications(_req: AuthRequest, res: Response): Promise<void> {
  const applications = await prisma.application.findMany({
    include: {
      user: { select: { fullName: true, email: true } },
      department: { select: { name: true } },
    },
    orderBy: { updatedAt: 'desc' },
  });
  res.json({ success: true, data: applications });
}

export async function getAllComplaints(_req: AuthRequest, res: Response): Promise<void> {
  const complaints = await prisma.complaint.findMany({
    include: {
      user: { select: { fullName: true, email: true } },
      department: { select: { name: true } },
    },
    orderBy: { updatedAt: 'desc' },
  });
  res.json({ success: true, data: complaints });
}

export async function createDepartment(req: AuthRequest, res: Response): Promise<void> {
  const { name, code, ministry, description, contactEmail, contactPhone } = req.body;
  const department = await prisma.department.create({
    data: { name, code: code.toUpperCase(), ministry, description, contactEmail, contactPhone },
  });
  res.status(201).json({ success: true, data: department });
}

export async function createAnnouncement(req: AuthRequest, res: Response): Promise<void> {
  const { title, content, category, isPinned } = req.body;
  const announcement = await prisma.announcement.create({
    data: {
      title,
      content,
      category: category || 'General',
      isPinned: Boolean(isPinned),
      createdBy: req.user!.fullName,
    },
  });
  res.status(201).json({ success: true, data: announcement });
}

export async function getAuditLogs(_req: AuthRequest, res: Response): Promise<void> {
  const logs = await prisma.auditLog.findMany({
    include: { user: { select: { fullName: true, email: true } } },
    orderBy: { createdAt: 'desc' },
    take: 100,
  });
  res.json({ success: true, data: logs });
}
