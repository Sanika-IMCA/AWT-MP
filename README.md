<div align="center">
  <h1>Portfolio OS</h1>
  <p>An interactive browser-based operating system portfolio built with a React frontend, an Express backend, and Replit PostgreSQL.</p>
</div>

<br><br>

> [!CAUTION]
> **PROPRIETARY AND CONFIDENTIAL**
>
> This project, along with the associated codebase, constitutes the proprietary and strictly confidential intellectual property of the originating developer.
>
> **UNAUTHORIZED USE IS STRICTLY PROHIBITED.**
> You may not copy, distribute, transmit, reproduce, publish, modify, or create derivative works from this source material without the explicit, documented authorization of the chief developer. Any unauthorized replication, reverse engineering, or dissemination of these proprietary systems will be subject to immediate legal action and aggressive prosecution under applicable intellectual property laws.
>
> *This repository does NOT grant an open-source license. All rights are explicitly reserved.*

<br><br>

---

### Status & Tech
<p align="center">
  <a href="#"><img alt="Maintained" src="https://img.shields.io/badge/Maintained%3F-yes-brightgreen.svg?style=for-the-badge"></a>
  <a href="#"><img alt="License" src="https://img.shields.io/badge/License-Proprietary-red.svg?style=for-the-badge"></a>
</p>

<p align="center">
  <a href="#"><img alt="React" src="https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=black"></a>
  <a href="#"><img alt="Vite" src="https://img.shields.io/badge/Vite-5.1-646cff?style=for-the-badge&logo=vite&logoColor=white"></a>
  <a href="#"><img alt="Tailwind CSS" src="https://img.shields.io/badge/Tailwind-3.4-06b6d4?style=for-the-badge&logo=tailwindcss&logoColor=white"></a>
  <a href="#"><img alt="Node.js" src="https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js&logoColor=white"></a>
  <a href="#"><img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-Replit_DB-336791?style=for-the-badge&logo=postgresql&logoColor=white"></a>
  <a href="#"><img alt="Ably" src="https://img.shields.io/badge/Ably-Realtime-e3134c?style=for-the-badge&logo=ably&logoColor=white"></a>
</p>

---

## About This Project

Portfolio OS is a cinematic portfolio experience that behaves like a desktop operating system. Visitors land on a terminal-style lock screen, type `startx`, and boot into a full draggable desktop with live apps, shared notes, tasks, GitHub data, and multiplayer cursors.

---

## Warning

This is **not** a normal portfolio website.

- You must type `startx` on the lock screen to enter the OS.
- The frontend and backend both must be running.
- Notes, todos, and sticky notes use **Replit PostgreSQL**.
- Multiplayer cursors require `VITE_ABLY_KEY`.

---

## Features

### Desktop OS
- Terminal boot screen
- Real draggable windows
- Dock and taskbar
- Boot sequence flow

### Apps
- Notes
- Todo list
- Sticky notes
- Terminal
- Projects
- About
- Skills
- Settings
- Music player
- Network chat
- Game vault
- Voice assistant

### Live Systems
- Shared database-backed notes and tasks
- GitHub profile data
- Multiplayer cursors in real time

---

## Tech Stack

<p align="center">
  <a href="#"><img alt="React" src="https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=black"></a>
  <a href="#"><img alt="Vite" src="https://img.shields.io/badge/Vite-5.1-646cff?style=for-the-badge&logo=vite&logoColor=white"></a>
  <a href="#"><img alt="Tailwind" src="https://img.shields.io/badge/TailwindCSS-3.4-06b6d4?style=for-the-badge&logo=tailwindcss&logoColor=white"></a>
  <a href="#"><img alt="Express" src="https://img.shields.io/badge/Express-4.x-000000?style=for-the-badge&logo=express&logoColor=white"></a>
  <a href="#"><img alt="PostgreSQL" src="https://img.shields.io/badge/PostgreSQL-Replit-336791?style=for-the-badge&logo=postgresql&logoColor=white"></a>
  <a href="#"><img alt="Ably" src="https://img.shields.io/badge/Ably-Realtime-e3134c?style=for-the-badge&logo=ably&logoColor=white"></a>
</p>

---

## How It Works

```text
Browser
  └─ React/Vite frontend on port 5000
       └─ /api/* proxy
            └─ Express backend on port 3001
                 └─ Replit PostgreSQL
```

### Main Files
- `src/components/LockScreen.jsx` — terminal boot screen
- `src/components/Desktop.jsx` — desktop shell
- `src/components/Notes.jsx` — database notes
- `src/components/Todo.jsx` — database todos
- `src/components/StickyNotes.jsx` — shared note
- `src/components/MultiplayerCursors.jsx` — realtime cursors
- `os-backend/server.js` — backend API
- `vite.config.js` — proxy config

---

## Project Structure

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

## Project Roadmap

### Core Features
- [x] Browser-based OS experience
- [x] Terminal boot screen
- [x] Draggable desktop windows
- [x] PostgreSQL-backed notes and todos
- [x] Shared sticky notes
- [x] Multiplayer cursors
- [x] GitHub live data

### Future Enhancements
- [ ] Add auth for private desktop profiles
- [ ] Add more app persistence controls
- [ ] Add richer multiplayer presence states

---

## Setup Instructions

### Prerequisites
- Node.js 18+
- Replit PostgreSQL
- Ably API key

### 1. Install Dependencies
```bash
npm install
cd os-backend && npm install && cd ..
```

### 2. Run Backend
```bash
node os-backend/server.js
```

### 3. Run Frontend
```bash
npm run dev
```

### 4. Enter the OS
Type:
```bash
startx
```

---

## Contributing

This is a personal portfolio project. Feel free to draw inspiration from the structure and ideas, while respecting the proprietary nature of the work.
