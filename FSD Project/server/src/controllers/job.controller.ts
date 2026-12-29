import { Request, Response } from 'express';
import { prisma } from '../config/prisma';
import { AuthRequest } from '../middleware/auth.middleware';

export async function getJobs(req: Request, res: Response): Promise<void> {
  const { search, category } = req.query;

  const where: any = { isActive: true };
  if (search && typeof search === 'string') {
    where.OR = [
      { title: { contains: search, mode: 'insensitive' } },
      { organization: { contains: search, mode: 'insensitive' } },
      { qualification: { contains: search, mode: 'insensitive' } },
    ];
  }
  if (category && typeof category === 'string' && category !== 'All') {
    where.category = category;
  }

  const jobs = await prisma.governmentJob.findMany({
    where,
    orderBy: { lastDate: 'asc' },
  });

  res.json({ success: true, data: jobs });
}

export async function getJobById(req: Request, res: Response): Promise<void> {
  const job = await prisma.governmentJob.findUnique({ where: { id: req.params.id as string } });
  if (!job) {
    res.status(404).json({ success: false, message: 'Job not found' });
    return;
  }
  res.json({ success: true, data: job });
}

export async function toggleSaveJob(req: AuthRequest, res: Response): Promise<void> {
  const userId = req.user!.userId;
  const jobId = req.params.id as string;

  const existing = await prisma.savedJob.findUnique({
    where: { userId_jobId: { userId, jobId } },
  });

  if (existing) {
    await prisma.savedJob.delete({ where: { id: existing.id } });
    res.json({ success: true, saved: false, message: 'Removed from saved jobs' });
    return;
  }

  await prisma.savedJob.create({ data: { userId, jobId } });
  res.json({ success: true, saved: true, message: 'Job saved' });
}

export async function getSavedJobs(req: AuthRequest, res: Response): Promise<void> {
  const saved = await prisma.savedJob.findMany({
    where: { userId: req.user!.userId },
    include: { job: true },
    orderBy: { createdAt: 'desc' },
  });
  res.json({ success: true, data: saved.map((s) => s.job) });
}
