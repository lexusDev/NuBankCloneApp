import express from 'express';
import cors from 'cors';
import { authRouter } from './routes/auth';
import { accountRouter } from './routes/account';
import { cardsRouter } from './routes/cards';
import { notificationsRouter } from './routes/notifications';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/auth', authRouter);
app.use('/account', accountRouter);
app.use('/cards', cardsRouter);
app.use('/notifications', notificationsRouter);

app.get('/health', (_req, res) => res.json({ ok: true }));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`API running on ${port}`));
