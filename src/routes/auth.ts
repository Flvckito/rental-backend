import { Router } from 'express';

import { register, login } from '../controllers/authController';

export const auth = Router();

auth.post('/register', register);
auth.post('/login', login);
