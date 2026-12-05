# NuBankCloneApp

[![React Native](https://img.shields.io/badge/React%20Native-Expo-000?logo=expo)](https://expo.dev)
[![Node.js](https://img.shields.io/badge/Node.js-22-339933?logo=node.js)](https://nodejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

Clone do app NuBank com desenvolvimento full-stack mobile: interface React Native (Expo) + API REST em Node.js/TypeScript.

## Estrutura

```
NuBankCloneApp/
├── backend/   # API REST (Node.js + TypeScript + Express + JWT)
└── mobile/    # App React Native (Expo)
```

## Arquitetura

```mermaid
flowchart LR
  M[Mobile App<br/>React Native/Expo] -- HTTP/JSON + JWT --> B[Backend API<br/>Node.js/TypeScript]
  B --> S[(In-memory Store)]
  B --> J[JWT Auth]
```

## Funcionalidades

- Login e autenticação com JWT
- Consulta de saldo e extrato
- Transferências entre contas fictícias
- Cartões virtuais
- Histórico de transações
- Notificações de movimentações
- Armazenamento seguro de credenciais (token)

## Como rodar

### Backend
```bash
cd backend
npm install
npm run dev   # http://localhost:3000
```

### Mobile
```bash
cd mobile
npm install
npx expo start
```

## Deploy

- Backend: pode ser publicado em Render/Railway/Fly.io apontando `npm run build && npm start`.
- Mobile: gerar build via `eas build` (Expo) e publicar nas stores.

## Licença

MIT
