"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationsRouter = void 0;
const express_1 = require("express");
const auth_1 = require("../middleware/auth");
const store_1 = require("../models/store");
exports.notificationsRouter = (0, express_1.Router)();
exports.notificationsRouter.use(auth_1.auth);
exports.notificationsRouter.get('/', (req, res) => {
    res.json(store_1.db.notifications.filter(n => n.userId === req.userId));
});
exports.notificationsRouter.patch('/:id/read', (req, res) => {
    const n = store_1.db.notifications.find(x => x.id === req.params.id && x.userId === req.userId);
    if (!n)
        return res.status(404).json({ error: 'not found' });
    n.read = true;
    res.json(n);
});
