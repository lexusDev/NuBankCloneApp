let token = null;
export function setToken(t) { token = t; }
const BASE = 'http://localhost:3000';

export async function request(path, opts = {}) {
  const res = await fetch(BASE + path, {
    ...opts,
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: 'Bearer ' + token } : {}), ...(opts.headers || {}) },
  });
  return res.json();
}

export const api = {
  login: async (email, password) => { const d = await request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }); if (d.token) setToken(d.token); return d; },
  register: async (name, email, password) => { const d = await request('/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) }); if (d.token) setToken(d.token); return d; },
  balance: () => request('/account/balance'),
  statement: () => request('/account/statement'),
  transfer: (toUserId, amount, description) => request('/account/transfer', { method: 'POST', body: JSON.stringify({ toUserId, amount, description }) }),
  cards: () => request('/cards'),
  createCard: (limit) => request('/cards', { method: 'POST', body: JSON.stringify({ limit }) }),
  notifications: () => request('/notifications'),
};
