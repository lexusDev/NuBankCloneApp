import { Router } from 'express';
import { auth } from '../middleware/auth';
import { db } from '../models/store';
import { v4 as uuid } from 'uuid';
export const cardsRouter = Router();
cardsRouter.use(auth);

cardsRouter.get('/', (req, res) => {
  res.json(db.cards.filter(c => c.userId === (req as any).userId));
});

cardsRouter.post('/', (req, res) => {
  const uid = (req as any).userId;
  const { limit } = req.body;
  const card = { id: uuid(), userId: uid, number: '4' + Math.random().toString().slice(2, 15), limit: limit || 1000, active: true };
  db.cards.push(card);
  res.json(card);
});

cardsRouter.patch('/:id', (req, res) => {
  const c = db.cards.find(x => x.id === req.params.id && x.userId === (req as any).userId);
  if (!c) return res.status(404).json({ error: 'not found' });
  if (req.body.active !== undefined) c.active = req.body.active;
  if (req.body.limit !== undefined) c.limit = req.body.limit;
  res.json(c);
});
