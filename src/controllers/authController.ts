import { Request, Response, NextFunction } from 'express';

import { prisma } from '../config/prisma';
import { hashPassword, comparePassword, generateToken } from '../utils/auth';

export async function register(req: Request, res: Response, next: NextFunction) {
  try {
    const { name, email, password, role } = req.body;

    // check if user already exists
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // hash password
    const hashed = await hashPassword(password);

    // save user with passwordHash field
    const user = await prisma.user.create({
      data: { name, email, passwordHash: hashed, role },
    });

    // issue JWT
    const token = generateToken({ id: user.id, role: user.role });

    res.status(201).json({
      token,
      user: { id: user.id, name: user.name, role: user.role },
    });
  } catch (err) {
    next(err);
  }
}

export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const { email, password } = req.body;

    // find user
    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // compare given password with stored passwordHash
    const valid = await comparePassword(password, user.passwordHash);
    if (!valid) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    // issue JWT
    const token = generateToken({ id: user.id, role: user.role });

    res.json({
      token,
      user: { id: user.id, name: user.name, role: user.role },
    });
  } catch (err) {
    next(err);
  }
}
