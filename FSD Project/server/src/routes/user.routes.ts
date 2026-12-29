import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware';
import { upload } from '../middleware/upload.middleware';
import {
  getDashboardStats,
  updateProfile,
  getDocuments,
  uploadDocument,
  deleteDocument,
} from '../controllers/user.controller';

const router = Router();

router.use(authenticate);
router.get('/dashboard', getDashboardStats);
router.put('/profile', updateProfile);
router.get('/documents', getDocuments);
router.post('/documents', upload.single('file'), uploadDocument);
router.delete('/documents/:id', deleteDocument);

export default router;
