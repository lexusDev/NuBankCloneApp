import { Router } from 'express';
import { auth } from '../middleware/auth';
import { db } from '../models/store';
import { v4 as uuid } from 'uuid';
export const accountRouter = Router();
accountRouter.use(auth);

accountRouter.get('/balance', (req, res) => {
  res.json({ balance: db.accounts.get((req as any).userId) ?? 0 });
});

accountRouter.get('/statement', (req, res) => {
  const uid = (req as any).userId;
  const tx = db.transactions.filter(t => t.from === uid || t.to === uid);
  res.json(tx);
});

accountRouter.post('/transfer', (req, res) => {
  const uid = (req as any).userId;
  const { toUserId, amount, description } = req.body;
  const fromBal = db.accounts.get(uid) ?? 0;
  if (amount <= 0 || amount > fromBal) return res.status(400).json({ error: 'insufficient' });
  db.accounts.set(uid, fromBal - amount);
  db.accounts.set(toUserId, (db.accounts.get(toUserId) ?? 0) + amount);
  const t = { id: uuid(), from: uid, to: toUserId, amount, description: description || 'transfer', date: new Date().toISOString() };
  db.transactions.push(t);
  db.notifications.push({ id: uuid(), userId: uid, message: `Transfer of ${amount} sent`, read: false, date: t.date });
  db.notifications.push({ id: uuid(), userId: toUserId, message: `Received ${amount}`, read: false, date: t.date });
  res.json(t);
});
