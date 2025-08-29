import { Router } from 'express';

import { findUserByEmail } from '../repositories/userRepo';

export const userTest = Router();

userTest.get('/test-user', async (req, res, next) => {
  try {
    const user = await findUserByEmail('tenant@example.com');
    res.json(user);
  } catch (err) {
    next(err);
  }
});
