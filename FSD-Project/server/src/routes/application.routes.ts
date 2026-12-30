import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware';
import { validate } from '../middleware/validate.middleware';
import { createApplicationSchema, updateApplicationStatusSchema } from '../validators/application.validator';
import {
  createApplication,
  getMyApplications,
  getApplicationById,
  updateApplicationStatus,
  deleteApplication,
} from '../controllers/application.controller';

const router = Router();

router.use(authenticate);
router.post('/', validate(createApplicationSchema), createApplication);
router.get('/', getMyApplications);
router.get('/:id', getApplicationById);
router.patch('/:id/status', validate(updateApplicationStatusSchema), updateApplicationStatus);
router.delete('/:id', deleteApplication);

export default router;
