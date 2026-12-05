"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRouter = void 0;
const express_1 = require("express");
const store_1 = require("../models/store");
const auth_1 = require("../middleware/auth");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
exports.authRouter = (0, express_1.Router)();
exports.authRouter.post('/register', (req, res) => {
    const { name, email, password } = req.body;
    if ((0, store_1.findUser)(email))
        return res.status(400).json({ error: 'email exists' });
    const u = (0, store_1.createUser)(name, email, password);
    res.json({ token: (0, auth_1.signToken)(u.id), user: { id: u.id, name: u.name, email: u.email } });
});
exports.authRouter.post('/login', (req, res) => {
    const { email, password } = req.body;
    const u = (0, store_1.findUser)(email);
    if (!u || !bcryptjs_1.default.compareSync(password, u.password))
        return res.status(401).json({ error: 'invalid' });
    res.json({ token: (0, auth_1.signToken)(u.id), user: { id: u.id, name: u.name, email: u.email } });
});
