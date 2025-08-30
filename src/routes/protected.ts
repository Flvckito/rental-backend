import { Router } from 'express';

import { authenticate, AuthRequest } from '../middleware/authMiddleware';

export const protectedRoutes = Router();

protectedRoutes.get('/profile', authenticate, (req: AuthRequest, res) => {
  res.json({
    message: 'This is a protected route!',
    user: req.user, // Comes from the JWT
  });
});
