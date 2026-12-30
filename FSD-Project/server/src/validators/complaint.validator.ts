import { z } from 'zod';

export const createComplaintSchema = z.object({
  subject: z.string().min(5, 'Subject must be at least 5 characters'),
  description: z.string().min(10, 'Description must be at least 10 characters'),
  category: z.string().min(2, 'Category is required'),
  location: z.string().optional(),
  priority: z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']).optional(),
  departmentId: z.string().min(1, 'Department is required'),
});

export const updateComplaintStatusSchema = z.object({
  status: z.enum(['SUBMITTED', 'ASSIGNED', 'IN_PROGRESS', 'RESOLVED', 'CLOSED', 'REJECTED']),
  description: z.string().min(3, 'Update description is required'),
  resolutionNotes: z.string().optional(),
  departmentId: z.string().optional(),
});
