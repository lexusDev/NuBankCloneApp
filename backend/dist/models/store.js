"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.db = void 0;
exports.createUser = createUser;
exports.findUser = findUser;
const uuid_1 = require("uuid");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
exports.db = {
    users: [],
    accounts: new Map(),
    transactions: [],
    cards: [],
    notifications: [],
};
function createUser(name, email, password) {
    const user = { id: (0, uuid_1.v4)(), name, email, password: bcryptjs_1.default.hashSync(password, 10) };
    exports.db.users.push(user);
    exports.db.accounts.set(user.id, 1000);
    return user;
}
function findUser(email) { return exports.db.users.find(u => u.email === email); }
