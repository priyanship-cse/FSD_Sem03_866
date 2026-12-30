import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware';
import { getJobs, getJobById, toggleSaveJob, getSavedJobs } from '../controllers/job.controller';

const router = Router();

router.get('/', getJobs);
router.get('/saved', authenticate, getSavedJobs);
router.get('/:id', getJobById);
router.post('/:id/save', authenticate, toggleSaveJob);

export default router;
