# NoteNest deployment guide

## 1. MongoDB Atlas (free M0)
Create a cluster, a database user (letters+numbers password), Network Access -> Allow from anywhere (0.0.0.0/0).
Copy the connection string, add `/notenest` before `?`. Paste it in `backend/.env` as MONGODB_URI.

## 2. Run locally
    cd backend && npm install && npm start
    cd frontend && npm install && npm run dev      (open http://localhost:5173)

## 3. GitHub
Push the whole folder. `.env` is ignored by `.gitignore`.

## 4. Backend on Render
New > Web Service > pick repo. Root Directory: `backend`. Runtime: Node.
Build: `npm install`   Start: `npm start`   Plan: Free.
Environment variables: MONGODB_URI (your string), CORS_ORIGIN (`*` first, later your Cloudflare URL).
Copy the Render URL when live.

## 5. Frontend on Cloudflare (Workers & Pages > Pages > Connect to Git)
Root directory: `frontend`  Build command: `npm run build`  Output directory: `dist`
Variable: `VITE_API_URL` = your Render URL (no trailing slash).  Add `NODE_VERSION` = `20` if the build complains.
Redeploy after adding variables (variables are applied at build time).

## 6. Test
Open the Cloudflare URL, add a note, refresh: it should still be there. Render free sleeps when idle; first load can take ~1 minute.
