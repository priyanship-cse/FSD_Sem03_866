import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { createComplaintSchema, updateComplaintStatusSchema } from '../validators/complaint.validator';
import {
  createComplaint,
  getMyComplaints,
  getComplaintById,
  trackComplaintByTrackingId,
  updateComplaintStatus,
} from '../controllers/complaint.controller';

const router = Router();

router.get('/track/:trackingId', trackComplaintByTrackingId);

router.use(authenticate);
router.post('/', validate(createComplaintSchema), createComplaint);
router.get('/', getMyComplaints);
router.get('/:id', getComplaintById);
router.patch('/:id/status', authorize('ADMIN'), validate(updateComplaintStatusSchema), updateComplaintStatus);

export default router;
