import { v4 as uuid } from 'uuid';
import bcrypt from 'bcryptjs';

export interface User { id: string; name: string; email: string; password: string; }
export interface Transaction { id: string; from: string; to: string; amount: number; description: string; date: string; }
export interface Card { id: string; userId: string; number: string; limit: number; active: boolean; }
export interface Notification { id: string; userId: string; message: string; read: boolean; date: string; }

export const db = {
  users: [] as User[],
  accounts: new Map<string, number>(),
  transactions: [] as Transaction[],
  cards: [] as Card[],
  notifications: [] as Notification[],
};

export function createUser(name: string, email: string, password: string) {
  const user: User = { id: uuid(), name, email, password: bcrypt.hashSync(password, 10) };
  db.users.push(user);
  db.accounts.set(user.id, 1000);
  return user;
}

export function findUser(email: string) { return db.users.find(u => u.email === email); }
