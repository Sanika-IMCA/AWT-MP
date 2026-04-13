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

## ✨ What Is This?

This isn't a typical portfolio page with sections and a navbar. It's a **fully interactive desktop operating system**, built entirely in the browser. When you land on the site, you're dropped into a raw macOS-style terminal. To get in, you type one command:

```bash
startx
```

That boots the graphical interface — a real working desktop with a dock, draggable windows, a taskbar, live apps, and even other people's cursors moving around in real time.

---

## 🚀 Live Features

### 🔒 The Boot Sequence
A realistic `zsh` terminal greets you on load. Type `startx` to boot into the OS. Everything else is treated as an unknown command — just like a real shell.

### 🖥️ The Desktop
A fully functional windowed environment. Every app opens as a draggable, resizable, minimizable window. The dock on the left lets you launch apps. The taskbar at the bottom shows active processes.

### 🌐 Multiplayer Cursors
Other people on the site right now? You'll see their cursors moving in real time — colored, labeled, and live — powered by **Ably** WebSockets.

### 🧩 Apps Built Into The OS

| App | Icon | What It Does |
|---|:---:|---|
| **About Me** | 👤 | Who Sanika is — bio, role, links |
| **Stats** | 📊 | Skill bars & GitHub live stats |
| **Projects** | 📂 | Code viewer with real project files |
| **Notes** | 📝 | Text editor that saves to the cloud database |
| **Tasks** | ✅ | Full to-do list — add, check, delete, persisted |
| **Terminal** | 📟 | Interactive shell with real commands |
| **Comms** | 💬 | Network chat room |
| **Vault** | 🎮 | Game vault showcase |
| **Settings** | ⚙️ | OS preferences |
| **Music Player** | 🎵 | Built-in ambient music player |
| **Sticky Notes** | 📌 | Shared cloud notepad — everyone edits the same one |
| **Voice Assistant** | 🎙️ | JARVIS-style voice command interface |
| **Acoustic Kernel** | 🔊 | Web Audio API visualizer |
| **Ghost Cursor** | 👻 | Ambient cursor trail effect |

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────┐
│                   BROWSER                        │
│                                                  │
│   React 18 + Vite + Tailwind CSS (port 5000)    │
│   └── Vite Proxy ──► /api/* → Backend           │
└────────────────────┬────────────────────────────┘
                     │ HTTP
┌────────────────────▼────────────────────────────┐
│           Node.js / Express (port 3001)          │
│                                                  │
│   /api/notes     GET / POST                      │
│   /api/todos     GET / POST / PUT / DELETE       │
│   /api/sticky    GET / POST                      │
│   /api/github    GET  (live GitHub data)         │
└────────────────────┬────────────────────────────┘
                     │ pg driver
┌────────────────────▼────────────────────────────┐
│           Replit PostgreSQL Database             │
│                                                  │
│   notes         id | text | created_at           │
│   todos         id | task | completed | created  │
│   sticky_notes  id | value                       │
└─────────────────────────────────────────────────┘

                   + Ably (WebSockets)
              for real-time multiplayer cursors
```

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **UI Framework** | React 18 |
| **Build Tool** | Vite 5 |
| **Styling** | Tailwind CSS 3 |
| **Routing** | React Router DOM v7 |
| **Drag & Drop** | React Draggable |
| **Backend** | Node.js + Express |
| **Database** | PostgreSQL (Replit built-in) |
| **DB Driver** | `pg` (node-postgres) |
| **Realtime** | Ably WebSockets |
| **GitHub Data** | GitHub REST API |
| **Hosting** | Replit |

---

## 📂 Project Structure

```
📦 portfolio-os
├── 📁 src/
│   ├── App.jsx                    # Router — / (lock screen) → /desktop
│   ├── main.jsx                   # React entry point
│   ├── index.css                  # Global styles
│   └── 📁 components/
│       ├── LockScreen.jsx         # Boot terminal ("type startx")
│       ├── Desktop.jsx            # Main OS shell + dock + taskbar
│       ├── Window.jsx             # Draggable window wrapper
│       ├── MultiplayerCursors.jsx # Real-time cursor sync via Ably
│       ├── Notes.jsx              # Cloud notes (PostgreSQL)
│       ├── Todo.jsx               # Cloud tasks (PostgreSQL)
│       ├── StickyNotes.jsx        # Shared cloud notepad (PostgreSQL)
│       ├── Terminal.jsx           # Interactive shell
│       ├── Skills.jsx             # Skill bars + GitHub stats
│       ├── Projects.jsx           # Code file viewer
│       ├── About.jsx              # Bio card
│       ├── MusicPlayer.jsx        # Ambient music player
│       ├── NetworkChat.jsx        # Chat room
│       ├── GameVault.jsx          # Game showcase
│       ├── BootSequence.jsx       # Animated boot sequence
│       ├── VoiceAssistant.jsx     # JARVIS voice commands
│       ├── AcousticKernel.jsx     # Web Audio API visualizer
│       ├── GhostCursor.jsx        # Cursor trail effect
│       ├── Inspector.jsx          # Live entity inspector panel
│       ├── Settings.jsx           # OS settings panel
│       └── Contact.jsx            # Contact links
│
├── 📁 os-backend/
│   ├── server.js                  # Express API + PostgreSQL routes
│   └── package.json
│
├── vite.config.js                 # Vite + /api proxy to backend
├── package.json
├── tailwind.config.js
├── CHANGES.md                     # Migration notes (MongoDB → Replit PG)
└── README.md                      # You are here
```

---

## ⚡ Getting Started

### Prerequisites
- Node.js 18+
- A [Replit](https://replit.com) account — for the built-in PostgreSQL database
- An [Ably](https://ably.com) account (free tier) — for multiplayer cursors

### Setup

**1. Clone and install**
```bash
git clone <your-repo-url>
cd portfolio-os

npm install
cd os-backend && npm install && cd ..
```

**2. Set environment variables**

| Variable | Where to set it | What it's for |
|---|---|---|
| `DATABASE_URL` | Auto-set by Replit | PostgreSQL connection string |
| `VITE_ABLY_KEY` | Replit Secrets (lock icon) | Ably API key for multiplayer |

**3. Run both servers**

Backend:
```bash
node os-backend/server.js
# Runs on port 3001
```

Frontend (separate terminal):
```bash
npm run dev
# Runs on port 5000
# All /api/* calls are proxied to port 3001
```

**4. Boot the OS**

Open the app → type `startx` → press Enter.

---

## 🗃️ Database Schema

```sql
-- Notes (personal cloud notepad, saves latest)
CREATE TABLE notes (
  id         SERIAL PRIMARY KEY,
  text       TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMP DEFAULT NOW()
);

-- Todos (full task manager with completion state)
CREATE TABLE todos (
  id         SERIAL PRIMARY KEY,
  task       TEXT NOT NULL,
  completed  BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Sticky Notes (one shared note, all visitors see the same)
CREATE TABLE sticky_notes (
  id    VARCHAR(50) PRIMARY KEY,
  value TEXT NOT NULL DEFAULT ''
);
```

---

## 🎯 Design Philosophy

> *"The browser is powerful enough to be an OS. So I made one."*

Every design decision was made to feel like a real operating system:

- **No page reloads** — everything is state-driven, single-page
- **Draggable windows** — real window management with z-index stacking and focus ordering
- **Live data** — notes and tasks save to a real database in real time
- **Multiplayer** — multiple visitors coexist in the same space simultaneously
- **Terminal first** — you have to earn your way into the UI

---

## 🌟 What Makes It Special

- ✅ **Full-stack** — React frontend + Express backend + PostgreSQL database
- ✅ **Real-time multiplayer** — live cursor sync via WebSockets (Ably)
- ✅ **Persistent data** — notes, tasks, and sticky notes survive page refreshes
- ✅ **Voice control** — open apps using your voice (JARVIS Uplink)
- ✅ **Web Audio API** — acoustic visualizer built from scratch
- ✅ **Zero external DB accounts** — runs entirely on Replit's built-in infrastructure
- ✅ **Glassmorphic UI** — every component uses backdrop blur, layered transparency, and ambient glow

---

<div align="center">

Built by **Sanika** — Software Engineer & UX Architect

*"This OS isn't just a design mockup — it's a live demonstration of component architecture,*
*state management, and hardware-level web integrations."*

<br/>

⭐ Star this repo if you think it's cool.

</div>
