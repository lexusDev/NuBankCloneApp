import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
const SECRET = process.env.JWT_SECRET || 'dev-secret';

export function signToken(userId: string) { return jwt.sign({ userId }, SECRET, { expiresIn: '7d' }); }
export function auth(req: Request, res: Response, next: NextFunction) {
  const h = req.headers.authorization;
  if (!h) return res.status(401).json({ error: 'no token' });
  try {
    const payload = jwt.verify(h.replace('Bearer ', ''), SECRET) as { userId: string };
    (req as any).userId = payload.userId;
    next();
  } catch { res.status(401).json({ error: 'invalid token' }); }
}
