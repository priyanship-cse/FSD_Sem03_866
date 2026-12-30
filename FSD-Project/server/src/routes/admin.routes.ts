import { Router } from 'express';
import { authenticate, authorize } from '../middleware/auth.middleware';
import {
  getAdminAnalytics,
  getAllUsers,
  toggleUserStatus,
  createScheme,
  deleteScheme,
  createJob,
  deleteJob,
  getAllApplications,
  getAllComplaints,
  createDepartment,
  createAnnouncement,
  getAuditLogs,
} from '../controllers/admin.controller';

const router = Router();

router.use(authenticate, authorize('ADMIN'));

router.get('/analytics', getAdminAnalytics);
router.get('/users', getAllUsers);
router.patch('/users/:id/toggle', toggleUserStatus);
router.post('/schemes', createScheme);
router.delete('/schemes/:id', deleteScheme);
router.post('/jobs', createJob);
router.delete('/jobs/:id', deleteJob);
router.get('/applications', getAllApplications);
router.get('/complaints', getAllComplaints);
router.post('/departments', createDepartment);
router.post('/announcements', createAnnouncement);
router.get('/audit-logs', getAuditLogs);

export default router;
