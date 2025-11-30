# Arcade Arena

Онлайн платформа за мини игри и гейминг предизвикателства.

## Технологии

- Frontend: React + Vite, React Router, Context API, Hooks
- Backend: Node.js + Express, файлово съхранение (JSON)
- Автентикация: JWT токени, AuthContext на клиента
- Основна колекция: `challenges` (CRUD + лайкове)

## Структура

- `client/` – React SPA
- `server/` – REST API (автентикация + challenges)

## Стартиране локално

### 1. Backend

```bash
cd server
npm install
npm start
```

API: `http://localhost:5050/api`

### 2. Frontend

В друг терминал:

```bash
cd client
npm install
npm run dev
```

Приложението ще е достъпно на `http://localhost:5173/`.

## Основни страници (routing)

- `/` – Home (публична)
- `/games` – списък с игри (публична)
- `/challenges` – каталог с всички предизвикателства (динамична, публична)
- `/challenges/:challengeId` – детайли за конкретно предизвикателство (динамична, публична)
- `/play/:gameType` – игра (напр. `guess-number`) – публична
- `/play/:gameType/:challengeId` – игра в контекста на конкретно предизвикателство
- `/login` – вход (само за гости)
- `/register` – регистрация (само за гости)
- `/create-challenge` – създаване на предизвикателство (само за логнати)
- `/edit-challenge/:challengeId` – редакция (само авторът)
- `/my-challenges` – мои предизвикателства (само за логнати)

## Архитектура (client)

- `src/contexts/AuthContext.jsx` – състояние за потребителя + токена
- `src/api/authApi.js`, `src/api/challengesApi.js` – комуникация с бекенда
- `src/components` – общи компоненти (Header, Footer, guards и др.)
- `src/pages` – странични компоненти (view-та)
- `src/styles/global.css` – базови стилове

## Архитектура (server)

- `server.js` – Express приложение
- `data/users.json` – потребители
- `data/challenges.json` – предизвикателства

## Забележка

Бекендът е семпъл, лесна валидация и без база данни – достатъчен за демонстрация на функционалност.