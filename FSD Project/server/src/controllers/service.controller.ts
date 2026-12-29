import { Request, Response } from 'express';
import { prisma } from '../config/prisma';

export async function getServices(req: Request, res: Response): Promise<void> {
  const { search, category } = req.query;

  const where: any = { isActive: true };
  if (search && typeof search === 'string') {
    where.OR = [
      { name: { contains: search, mode: 'insensitive' } },
      { description: { contains: search, mode: 'insensitive' } },
    ];
  }
  if (category && typeof category === 'string' && category !== 'All') {
    where.category = category;
  }

  const services = await prisma.governmentService.findMany({
    where,
    include: { department: { select: { id: true, name: true, code: true } } },
    orderBy: { name: 'asc' },
  });

  res.json({ success: true, data: services });
}

export async function getDepartments(_req: Request, res: Response): Promise<void> {
  const departments = await prisma.department.findMany({
    where: { isActive: true },
    orderBy: { name: 'asc' },
  });
  res.json({ success: true, data: departments });
}
