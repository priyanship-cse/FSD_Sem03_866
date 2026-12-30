import { Router } from 'express';
import { getServices, getDepartments } from '../controllers/service.controller';

const router = Router();

router.get('/', getServices);
router.get('/departments', getDepartments);

export default router;
