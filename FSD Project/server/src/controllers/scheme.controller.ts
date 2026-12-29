import { Request, Response } from 'express';
import { prisma } from '../config/prisma';
import { AuthRequest } from '../middleware/auth.middleware';

export async function getSchemes(req: Request, res: Response): Promise<void> {
  const { search, category, state } = req.query;

  const where: any = { isActive: true };
  if (search && typeof search === 'string') {
    where.OR = [
      { title: { contains: search, mode: 'insensitive' } },
      { summary: { contains: search, mode: 'insensitive' } },
      { benefits: { contains: search, mode: 'insensitive' } },
    ];
  }
  if (category && typeof category === 'string' && category !== 'all') {
    where.category = { slug: category };
  }
  if (state && typeof state === 'string' && state !== 'All') {
    where.state = state;
  }

  const schemes = await prisma.governmentScheme.findMany({
    where,
    include: {
      category: true,
      department: { select: { id: true, name: true, code: true } },
    },
    orderBy: { createdAt: 'desc' },
  });

  res.json({ success: true, data: schemes });
}

export async function getSchemeById(req: Request, res: Response): Promise<void> {
  const scheme = await prisma.governmentScheme.findUnique({
    where: { id: req.params.id as string },
    include: { category: true, department: true },
  });

  if (!scheme) {
    res.status(404).json({ success: false, message: 'Scheme not found' });
    return;
  }
  res.json({ success: true, data: scheme });
}

export async function getSchemeCategories(_req: Request, res: Response): Promise<void> {
  const categories = await prisma.schemeCategory.findMany({
    orderBy: { name: 'asc' },
  });
  res.json({ success: true, data: categories });
}

export async function toggleSaveScheme(req: AuthRequest, res: Response): Promise<void> {
  const userId = req.user!.userId;
  const schemeId = req.params.id as string;

  const existing = await prisma.savedScheme.findUnique({
    where: { userId_schemeId: { userId, schemeId } },
  });

  if (existing) {
    await prisma.savedScheme.delete({ where: { id: existing.id } });
    res.json({ success: true, saved: false, message: 'Removed from saved schemes' });
    return;
  }

  await prisma.savedScheme.create({ data: { userId, schemeId } });
  res.json({ success: true, saved: true, message: 'Scheme saved' });
}

export async function getSavedSchemes(req: AuthRequest, res: Response): Promise<void> {
  const saved = await prisma.savedScheme.findMany({
    where: { userId: req.user!.userId },
    include: {
      scheme: {
        include: { category: true, department: { select: { name: true } } },
      },
    },
    orderBy: { createdAt: 'desc' },
  });
  res.json({ success: true, data: saved.map((s) => s.scheme) });
}
