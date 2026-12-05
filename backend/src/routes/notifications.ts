import { Router } from 'express';
import { auth } from '../middleware/auth';
import { db } from '../models/store';
export const notificationsRouter = Router();
notificationsRouter.use(auth);

notificationsRouter.get('/', (req, res) => {
  res.json(db.notifications.filter(n => n.userId === (req as any).userId));
});

notificationsRouter.patch('/:id/read', (req, res) => {
  const n = db.notifications.find(x => x.id === req.params.id && x.userId === (req as any).userId);
  if (!n) return res.status(404).json({ error: 'not found' });
  n.read = true;
  res.json(n);
});
