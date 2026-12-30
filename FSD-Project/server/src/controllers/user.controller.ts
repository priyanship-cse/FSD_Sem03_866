import { Response } from 'express';
import fs from 'fs';
import { prisma } from '../config/prisma';
import { AuthRequest } from '../middleware/auth.middleware';

export async function getDashboardStats(req: AuthRequest, res: Response): Promise<void> {
  const userId = req.user!.userId;

  const [
    totalApplications,
    pendingApplications,
    approvedApplications,
    totalComplaints,
    savedSchemesCount,
    savedJobsCount,
    unreadNotifications,
    recentApplications,
    recentComplaints,
    announcements,
  ] = await Promise.all([
    prisma.application.count({ where: { userId } }),
    prisma.application.count({
      where: {
        userId,
        status: { in: ['SUBMITTED', 'UNDER_VERIFICATION', 'DOCUMENT_REQUIRED', 'PROCESSING'] },
      },
    }),
    prisma.application.count({ where: { userId, status: { in: ['APPROVED', 'COMPLETED'] } } }),
    prisma.complaint.count({ where: { userId } }),
    prisma.savedScheme.count({ where: { userId } }),
    prisma.savedJob.count({ where: { userId } }),
    prisma.notification.count({ where: { userId, isRead: false } }),
    prisma.application.findMany({
      where: { userId },
      orderBy: { updatedAt: 'desc' },
      take: 5,
      include: { department: { select: { name: true } } },
    }),
    prisma.complaint.findMany({
      where: { userId },
      orderBy: { updatedAt: 'desc' },
      take: 5,
      include: { department: { select: { name: true } } },
    }),
    prisma.announcement.findMany({
      where: { isActive: true },
      orderBy: [{ isPinned: 'desc' }, { createdAt: 'desc' }],
      take: 3,
    }),
  ]);

  res.json({
    success: true,
    data: {
      stats: {
        totalApplications,
        pendingApplications,
        approvedApplications,
        totalComplaints,
        savedSchemesCount,
        savedJobsCount,
        unreadNotifications,
      },
      recentApplications,
      recentComplaints,
      announcements,
    },
  });
}

export async function updateProfile(req: AuthRequest, res: Response): Promise<void> {
  const userId = req.user!.userId;
  const { fullName, phone, state, district, address, pincode, gender } = req.body;

  const updated = await prisma.user.update({
    where: { id: userId },
    data: { fullName, phone, state, district, address, pincode, gender },
    select: {
      id: true,
      fullName: true,
      email: true,
      phone: true,
      state: true,
      district: true,
      address: true,
      pincode: true,
      gender: true,
      role: { select: { name: true } },
    },
  });

  res.json({
    success: true,
    message: 'Profile updated successfully',
    data: { ...updated, role: updated.role.name },
  });
}

export async function getDocuments(req: AuthRequest, res: Response): Promise<void> {
  const docs = await prisma.document.findMany({
    where: { userId: req.user!.userId },
    orderBy: { createdAt: 'desc' },
  });
  res.json({ success: true, data: docs });
}

export async function uploadDocument(req: AuthRequest, res: Response): Promise<void> {
  if (!req.file) {
    res.status(400).json({ success: false, message: 'No file uploaded' });
    return;
  }

  const { title, documentType, applicationId, complaintId } = req.body;

  const doc = await prisma.document.create({
    data: {
      title: title || req.file.originalname,
      documentType: documentType || 'Other',
      fileName: req.file.originalname,
      filePath: `/uploads/${req.file.filename}`,
      mimeType: req.file.mimetype,
      fileSize: req.file.size,
      userId: req.user!.userId,
      applicationId: applicationId || null,
      complaintId: complaintId || null,
    },
  });

  res.status(201).json({ success: true, message: 'Document uploaded', data: doc });
}

export async function deleteDocument(req: AuthRequest, res: Response): Promise<void> {
  const doc = await prisma.document.findFirst({
    where: { id: req.params.id as string, userId: req.user!.userId },
  });

  if (!doc) {
    res.status(404).json({ success: false, message: 'Document not found' });
    return;
  }

  const diskPath = doc.filePath.replace('/uploads/', '');
  const fullPath = `${process.cwd()}/../uploads/${diskPath}`;
  if (fs.existsSync(fullPath)) {
    fs.unlinkSync(fullPath);
  }

  await prisma.document.delete({ where: { id: doc.id } });
  res.json({ success: true, message: 'Document deleted' });
}
