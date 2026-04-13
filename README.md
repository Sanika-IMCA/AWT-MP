<div align="center">

# 🖥️ Portfolio OS

### *An interactive operating system — as a portfolio.*

<br/>

[![React](https://img.shields.io/badge/React-18.2-61dafb?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-5.1-646cff?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4-06b6d4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Replit_DB-336791?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org)
[![Ably](https://img.shields.io/badge/Ably-Realtime-e3134c?style=for-the-badge&logo=ably&logoColor=white)](https://ably.com)

<br/>

> *You don't visit this portfolio. You boot into it.*

<br/>

</div>

---

## 🚀 Overview

This is a **browser-based operating system** built as a portfolio. It starts as a fake terminal, boots with `startx`, then drops you into a full desktop with draggable windows, live apps, and real-time multiplayer cursors.

---

## 🔒 Warning

This project is **not** a standard website.

- You must type `startx` on the lock screen to enter the desktop.
- The desktop only works correctly when both the frontend and backend are running.
- Notes, todos, and sticky notes save to the **Replit PostgreSQL database**.
- Multiplayer cursors use **Ably** and need `VITE_ABLY_KEY` set.

---

## ✨ Features

- **Boot terminal** — fake macOS/zsh lock screen
- **Desktop UI** — draggable, layered OS-style windows
- **Live apps** — Notes, Todos, Sticky Notes, Terminal, Projects, About, Settings, and more
- **Realtime cursors** — see other visitors move live
- **Persistent data** — saved to Replit PostgreSQL
- **GitHub data** — live profile stats fetched from GitHub API

---

## 🧠 Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React 18 + Vite + Tailwind CSS |
| Routing | React Router DOM |
| Backend | Node.js + Express |
| Database | Replit PostgreSQL |
| Realtime | Ably |
| Dragging | React Draggable |

---

## 🏗️ How It Works

```text
Browser
  └─ React/Vite app on port 5000
       └─ /api/* proxy
            └─ Express backend on port 3001
                 └─ Replit PostgreSQL
```

### Main Pieces

- `src/components/LockScreen.jsx` — the terminal boot screen
- `src/components/Desktop.jsx` — the desktop shell and app launcher
- `src/components/Notes.jsx` — database-backed notes
- `src/components/Todo.jsx` — database-backed tasks
- `src/components/StickyNotes.jsx` — shared note using the same database
- `src/components/MultiplayerCursors.jsx` — Ably-powered cursors
- `os-backend/server.js` — Express API using PostgreSQL
- `vite.config.js` — frontend proxy to backend

---

## 📂 Project Structure

```text
portfolio-os
├── src/
│   ├── components/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── os-backend/
│   └── server.js
├── vite.config.js
├── README.md
└── CHANGES.md
```

---

## ▶️ Run It

```bash
npm install
cd os-backend && npm install && cd ..
npm run dev
node os-backend/server.js
```

Then open the app and type:

```bash
startx
```

---

## 🗃️ Database Tables

- `notes`
- `todos`
- `sticky_notes`

---

## 🧪 Notes

- Replit PostgreSQL replaced the old MongoDB/Supabase setup.
- The backend is local now, not Render.
- The frontend uses `/api/...` routes through Vite proxy.

---

<div align="center">

Built by **Sanika**

</div>
