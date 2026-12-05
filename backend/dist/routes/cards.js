"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cardsRouter = void 0;
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const store_1 = require("../models/store");
const uuid_1 = require("uuid");
exports.cardsRouter = (0, express_1.Router)();
exports.cardsRouter.use(auth_1.auth);
exports.cardsRouter.get('/', (req, res) => {
    res.json(store_1.db.cards.filter(c => c.userId === req.userId));
});
exports.cardsRouter.post('/', (req, res) => {
    const uid = req.userId;
    const { limit } = req.body;
    const card = { id: (0, uuid_1.v4)(), userId: uid, number: '4' + Math.random().toString().slice(2, 15), limit: limit || 1000, active: true };
    store_1.db.cards.push(card);
    res.json(card);
});
exports.cardsRouter.patch('/:id', (req, res) => {
    const c = store_1.db.cards.find(x => x.id === req.params.id && x.userId === req.userId);
    if (!c)
        return res.status(404).json({ error: 'not found' });
    if (req.body.active !== undefined)
        c.active = req.body.active;
    if (req.body.limit !== undefined)
        c.limit = req.body.limit;
    res.json(c);
});
