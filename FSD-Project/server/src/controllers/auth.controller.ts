import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { prisma } from '../config/prisma';
import { signToken } from '../utils/jwt';
import { logAudit } from '../utils/audit';
import { AuthRequest } from '../middleware/auth.middleware';

export async function register(req: Request, res: Response): Promise<void> {
  const { fullName, email, phone, password, state, district } = req.body;

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    res.status(409).json({ success: false, message: 'Email already registered' });
    return;
  }

  let citizenRole = await prisma.role.findUnique({ where: { name: 'CITIZEN' } });
  if (!citizenRole) {
    citizenRole = await prisma.role.create({
      data: { name: 'CITIZEN', description: 'Standard citizen user' },
    });
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const user = await prisma.user.create({
    data: {
      fullName,
      email,
      phone: phone || null,
      passwordHash,
      state,
      district,
      roleId: citizenRole.id,
    },
    include: { role: true },
  });

  await prisma.notification.create({
    data: {
      userId: user.id,
      title: 'Welcome to GOVT TRACK',
      message: 'Your citizen account is ready. Explore schemes, jobs, and track applications.',
      type: 'SYSTEM',
      link: '/dashboard',
    },
  });

  await logAudit({
    userId: user.id,
    action: 'USER_REGISTERED',
    entityType: 'User',
    entityId: user.id,
    ipAddress: req.ip,
  });

  const token = signToken({ userId: user.id, email: user.email, role: user.role.name });

  res.status(201).json({
    success: true,
    message: 'Registration successful',
    data: {
      token,
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        state: user.state,
        district: user.district,
        role: user.role.name,
      },
    },
  });
}

export async function login(req: Request, res: Response): Promise<void> {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({
    where: { email },
    include: { role: true },
  });

  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    res.status(401).json({ success: false, message: 'Invalid email or password' });
    return;
  }

  if (!user.isActive) {
    res.status(403).json({ success: false, message: 'Account is deactivated. Contact support.' });
    return;
  }

  await logAudit({
    userId: user.id,
    action: 'USER_LOGIN',
    entityType: 'User',
    entityId: user.id,
    ipAddress: req.ip,
  });

  const token = signToken({ userId: user.id, email: user.email, role: user.role.name });

  res.json({
    success: true,
    message: 'Login successful',
    data: {
      token,
      user: {
        id: user.id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        state: user.state,
        district: user.district,
        role: user.role.name,
      },
    },
  });
}

export async function forgotPassword(req: Request, res: Response): Promise<void> {
  const { email } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    res.json({
      success: true,
      message: 'If an account exists with this email, a reset token has been generated.',
    });
    return;
  }

  const resetToken = crypto.randomBytes(24).toString('hex');
  const resetTokenExpiry = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

  await prisma.user.update({
    where: { id: user.id },
    data: { resetToken, resetTokenExpiry },
  });

  res.json({
    success: true,
    message: 'Password reset token generated (Demo mode: use this token on Reset Password page).',
    data: { demoResetToken: resetToken },
  });
}

export async function resetPassword(req: Request, res: Response): Promise<void> {
  const { token, newPassword } = req.body;

  const user = await prisma.user.findFirst({
    where: {
      resetToken: token,
      resetTokenExpiry: { gt: new Date() },
    },
  });

  if (!user) {
    res.status(400).json({ success: false, message: 'Invalid or expired reset token' });
    return;
  }

  const passwordHash = await bcrypt.hash(newPassword, 12);
  await prisma.user.update({
    where: { id: user.id },
    data: {
      passwordHash,
      resetToken: null,
      resetTokenExpiry: null,
    },
  });

  res.json({ success: true, message: 'Password has been reset successfully' });
}

export async function getMe(req: AuthRequest, res: Response): Promise<void> {
  const user = await prisma.user.findUnique({
    where: { id: req.user!.userId },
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
      isActive: true,
      createdAt: true,
      role: { select: { name: true } },
    },
  });

  if (!user) {
    res.status(404).json({ success: false, message: 'User not found' });
    return;
  }

  res.json({
    success: true,
    data: { ...user, role: user.role.name },
  });
}
