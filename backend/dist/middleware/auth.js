"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.signToken = signToken;
exports.auth = auth;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const SECRET = process.env.JWT_SECRET || 'dev-secret';
function signToken(userId) { return jsonwebtoken_1.default.sign({ userId }, SECRET, { expiresIn: '7d' }); }
function auth(req, res, next) {
    const h = req.headers.authorization;
    if (!h)
        return res.status(401).json({ error: 'no token' });
    try {
        const payload = jsonwebtoken_1.default.verify(h.replace('Bearer ', ''), SECRET);
        req.userId = payload.userId;
        next();
    }
    catch {
        res.status(401).json({ error: 'invalid token' });
    }
}
