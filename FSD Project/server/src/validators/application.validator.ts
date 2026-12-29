import { z } from 'zod';

export const createApplicationSchema = z.object({
  title: z.string().min(3, 'Application title is required'),
  applicantName: z.string().min(2, 'Applicant name is required'),
  applicantPhone: z.string().optional(),
  referenceNumber: z.string().optional(),
  notes: z.string().optional(),
  departmentId: z.string().optional(),
  schemeId: z.string().optional(),
  serviceId: z.string().optional(),
});

export const updateApplicationStatusSchema = z.object({
  status: z.enum([
    'SUBMITTED',
    'UNDER_VERIFICATION',
    'DOCUMENT_REQUIRED',
    'PROCESSING',
    'APPROVED',
    'REJECTED',
    'COMPLETED',
  ]),
  description: z.string().min(3, 'Status description is required'),
});
