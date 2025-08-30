import express from 'express';
import helmet from 'helmet';
import cors from 'cors';

import { env } from './config/env';
import { errorHandler } from './middleware/errorHandler';
import { health } from './routes/health';
import { userTest } from './routes/userTest';
import { auth } from './routes/auth';
import { protectedRoutes } from './routes/protected';

const app = express();

// core middleware
app.use(helmet());
app.use(cors());
app.use(express.json({ limit: '1mb' }));

// routes
app.use('/api/v1', health);
app.use('/api/v1', userTest);
app.use('/api/v1/auth', auth);
app.use('/api/v1', protectedRoutes);

// 404 handler
app.use((_req, res) => {
  res.status(404).json({ error: 'Not Found' });
});

// error handler
app.use(errorHandler);

app.listen(env.PORT, () => {
  console.log(`API running on http://localhost:${env.PORT}`);
});
