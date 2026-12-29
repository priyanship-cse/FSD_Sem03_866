import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { env } from './config/env';
import { errorHandler } from './middleware/error.middleware';
import { getExternalSourcesStatus } from './services/govtAdapter.service';

import authRoutes from './routes/auth.routes';
import userRoutes from './routes/user.routes';
import schemeRoutes from './routes/scheme.routes';
import jobRoutes from './routes/job.routes';
import serviceRoutes from './routes/service.routes';
import applicationRoutes from './routes/application.routes';
import complaintRoutes from './routes/complaint.routes';
import notificationRoutes from './routes/notification.routes';
import adminRoutes from './routes/admin.routes';

const app = express();

app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  })
);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api', limiter);

app.use('/uploads', express.static(env.UPLOAD_DIR));

app.get('/api/health', (_req, res) => {
  res.json({
    success: true,
    service: 'GOVT TRACK API',
    status: 'healthy',
    timestamp: new Date().toISOString(),
    externalSources: getExternalSourcesStatus(),
  });
});

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/schemes', schemeRoutes);
app.use('/api/jobs', jobRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/complaints', complaintRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/admin', adminRoutes);

app.use(errorHandler);

if (require.main === module) {
  app.listen(env.PORT, () => {
    console.log(`GOVT TRACK Server running on http://localhost:${env.PORT}`);
  });
}

export default app;
