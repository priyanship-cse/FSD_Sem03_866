import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware';
import {
  getSchemes,
  getSchemeById,
  getSchemeCategories,
  toggleSaveScheme,
  getSavedSchemes,
} from '../controllers/scheme.controller';

const router = Router();

router.get('/', getSchemes);
router.get('/categories', getSchemeCategories);
router.get('/saved', authenticate, getSavedSchemes);
router.get('/:id', getSchemeById);
router.post('/:id/save', authenticate, toggleSaveScheme);

export default router;
