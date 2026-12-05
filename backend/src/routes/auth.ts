import { Router } from 'express';
import { createUser, findUser } from '../models/store';
import { signToken } from '../middleware/auth';
import bcrypt from 'bcryptjs';
export const authRouter = Router();

authRouter.post('/register', (req, res) => {
  const { name, email, password } = req.body;
  if (findUser(email)) return res.status(400).json({ error: 'email exists' });
  const u = createUser(name, email, password);
  res.json({ token: signToken(u.id), user: { id: u.id, name: u.name, email: u.email } });
});

authRouter.post('/login', (req, res) => {
  const { email, password } = req.body;
  const u = findUser(email);
  if (!u || !bcrypt.compareSync(password, u.password)) return res.status(401).json({ error: 'invalid' });
  res.json({ token: signToken(u.id), user: { id: u.id, name: u.name, email: u.email } });
});
