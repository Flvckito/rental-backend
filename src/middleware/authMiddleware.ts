import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';

import { env } from '../config/env';

// Extend Express Request type to include `user`
export interface AuthRequest extends Request {
  user?: { id: string; role: string };
}

export function authenticate(req: AuthRequest, res: Response, next: NextFunction) {
  // 1. Look for the `Authorization` header
  const header = req.headers.authorization;
  if (!header) return res.status(401).json({ error: 'Missing token' });

  // 2. Extract token (header looks like: "Bearer <token>")
  const token = header.split(' ')[1];

  try {
    // 3. Verify token using JWT_SECRET
    const decoded = jwt.verify(token, env.JWT_SECRET) as { id: string; role: string };

    // 4. Attach decoded payload to request (so controllers can access `req.user`)
    req.user = decoded;

    // 5. Continue request
    next();
  } catch {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}
