"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.accountRouter = void 0;
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const store_1 = require("../models/store");
const uuid_1 = require("uuid");
exports.accountRouter = (0, express_1.Router)();
exports.accountRouter.use(auth_1.auth);
exports.accountRouter.get('/balance', (req, res) => {
    res.json({ balance: store_1.db.accounts.get(req.userId) ?? 0 });
});
exports.accountRouter.get('/statement', (req, res) => {
    const uid = req.userId;
    const tx = store_1.db.transactions.filter(t => t.from === uid || t.to === uid);
    res.json(tx);
});
exports.accountRouter.post('/transfer', (req, res) => {
    const uid = req.userId;
    const { toUserId, amount, description } = req.body;
    const fromBal = store_1.db.accounts.get(uid) ?? 0;
    if (amount <= 0 || amount > fromBal)
        return res.status(400).json({ error: 'insufficient' });
    store_1.db.accounts.set(uid, fromBal - amount);
    store_1.db.accounts.set(toUserId, (store_1.db.accounts.get(toUserId) ?? 0) + amount);
    const t = { id: (0, uuid_1.v4)(), from: uid, to: toUserId, amount, description: description || 'transfer', date: new Date().toISOString() };
    store_1.db.transactions.push(t);
    store_1.db.notifications.push({ id: (0, uuid_1.v4)(), userId: uid, message: `Transfer of ${amount} sent`, read: false, date: t.date });
    store_1.db.notifications.push({ id: (0, uuid_1.v4)(), userId: toUserId, message: `Received ${amount}`, read: false, date: t.date });
    res.json(t);
});
