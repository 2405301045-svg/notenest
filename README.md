# NoteNest
Simple notes app. React + Vite frontend, Node/Express + MongoDB (Mongoose) backend.
Features: add, list, delete notes. See DEPLOYMENT.md.
# NoteNest

NoteNest is a simple full-stack notes app. You can write a note, see all your notes, and delete the ones you no longer need. Notes are saved in a database, so they are still there after you refresh.

**Live website:** https://notenest-f15.pages.dev

## Tech stack

- **Frontend:** React + Vite (hosted on Cloudflare Pages)
- **Backend:** Node.js + Express (hosted on Render)
- **Database:** MongoDB Atlas (using Mongoose)

## Features

- Add a note with a title and content
- View all notes, newest first
- Delete a note
- Works on mobile and desktop

## Project structure

```
notenest/
  backend/    Express API (server.js)
  frontend/   React app (src/App.jsx)
```

## API routes

| Method | Route | What it does |
|---|---|---|
| GET | /api/notes | Get all notes |
| POST | /api/notes | Add a note |
| DELETE | /api/notes/:id | Delete a note |

## How to run it on your computer

You need Node.js and a free MongoDB Atlas database.

**1. Backend**

```
cd backend
npm install
```

Create a file named `.env` inside `backend/` (see `.env.example`) with:

```
MONGODB_URI=your_mongodb_connection_string
PORT=5000
CORS_ORIGIN=*
```

Then start it:

```
npm start
```

**2. Frontend** (in a second terminal)

```
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Environment variables

| Where | Name | Purpose |
|---|---|---|
| Backend | MONGODB_URI | MongoDB connection string |
| Backend | PORT | Server port (default 5000) |
| Backend | CORS_ORIGIN | Allowed frontend address |
| Frontend | VITE_API_URL | Address of the backend API |

## Deployment

- Backend on Render: root directory `backend`, build `npm install`, start `npm start`.
- Frontend on Cloudflare Pages: root directory `frontend`, build `npm run build`, output `dist`.

See `DEPLOYMENT.md` for the full steps.

## Author

(name kartik roll no 2405301045)
