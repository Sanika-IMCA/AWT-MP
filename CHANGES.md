# What Mark Did — Migration to Replit

Hey! Here's everything that changed when moving the OS portfolio from the original Render/MongoDB/Supabase/Vercel stack over to Replit.

---

## The Original Stack (Before Replit)

| Thing | What it was |
|---|---|
| Frontend | React + Vite → deployed to **Vercel** |
| Backend | Node.js/Express → hosted on **Render** |
| Database | **MongoDB Atlas** (cloud) |
| Sticky Notes | **Supabase** (separate cloud DB) |
| Multiplayer Cursors | **Ably** (real-time service) |

---

## The New Stack (On Replit)

| Thing | What it is now |
|---|---|
| Frontend | React + Vite → running on **Replit** (port 5000) |
| Backend | Node.js/Express → running on **Replit** (port 3001) |
| Database | **Replit PostgreSQL** (built-in, no external account needed) |
| Sticky Notes | Same Replit PostgreSQL |
| Multiplayer Cursors | Still Ably — just gracefully disabled until you add the key |

---

## Files Changed & Where to Find Them

### `vite.config.js` (root of project)
- Added `host: '0.0.0.0'` and `port: 5000` so Replit's preview pane can see it
- Added a **proxy** rule so any `/api/...` call from the frontend automatically forwards to the backend on port 3001
- This means the frontend never needs to know the backend's full URL

### `os-backend/server.js`
- Ripped out **Mongoose + MongoDB**
- Replaced with **`pg`** (the official PostgreSQL Node.js driver)
- Connects to Replit's database using the `DATABASE_URL` environment variable (auto-set by Replit)
- All the same routes still exist: `/api/notes`, `/api/todos`, `/api/sticky`, `/api/github`

### `src/components/Notes.jsx`
- Changed all `fetch('https://os-backend-sp84.onrender.com/api/notes')` calls
- Now just uses `fetch('/api/notes')` — the proxy handles the rest

### `src/components/Todo.jsx`
- Same deal — all Render URLs replaced with `/api/todos`
- Also fixed the task ID: MongoDB used `_id`, PostgreSQL uses `id` (no underscore)

### `src/components/StickyNotes.jsx`
- Completely removed the **Supabase** import and dependency
- Now calls `/api/sticky` — same Replit database, same backend

### `src/components/MultiplayerCursors.jsx`
- Added a guard: if `VITE_ABLY_KEY` environment variable is not set, it does nothing (no crash)
- When you're ready to enable multiplayer cursors, just add your Ably API key (see below)

---

## The Database (Replit PostgreSQL)

Replit provisions this automatically. Three tables were created:

| Table | What's in it |
|---|---|
| `notes` | id, text, created_at |
| `todos` | id, task, completed, created_at |
| `sticky_notes` | id (key), value |

To find your database in Replit: look in the left sidebar under **"Database"** — it shows you the connection string and lets you run queries directly in the browser.

---

## The Two Workflows Running

In Replit, under the **"Workflows"** tab (the play button panel):

| Workflow | Command | What it does |
|---|---|---|
| `Start application` | `npm run dev` | Runs the React/Vite frontend on port 5000 |
| `Backend API` | `node os-backend/server.js` | Runs the Express API on port 3001 |

Both need to be running for the app to work fully.

---

## To Enable Multiplayer Cursors (Optional)

1. Sign up at [ably.com](https://ably.com) — free tier works
2. Grab your API key from the Ably dashboard
3. In Replit, go to **Secrets** (the lock icon in the sidebar)
4. Add a secret: `VITE_ABLY_KEY` = your key
5. Restart the `Start application` workflow

---

## The "Login" Screen

Not actually a login. It's a fake macOS terminal. Type `startx` and press enter to boot into the desktop. That's it. It just navigates to `/desktop` in the router.

---

*— Mark*
