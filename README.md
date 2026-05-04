# ToDoList MERN App Deployment

This repository contains a simple MERN-style app with:
- `client/` — React + Vite frontend
- `server/` — Express + TypeScript backend

## Azure deployment setup

### Root deployment entry
The root `package.json` is configured so Azure can:
- install client and server dependencies
- build the React app in `client/dist`
- compile the server into `server/dist`
- start the Node server from `server/dist/index.js`

### Environment variables
Add the following in Azure Web App configuration:
- `MONGODB_URI` — your MongoDB Atlas connection string
- `PORT` — optional, Azure provides one automatically

### Run locally
From the root:
```bash
npm install
npm run build
npm start
```

### Azure Web App deployment
1. Create a Web App in Azure with Node 18+ runtime.
2. Set deployment source to GitHub or Local Git.
3. Push this repository.
4. In Azure Portal, add `MONGODB_URI` under Configuration.
5. Browse the app URL when deployment completes.

### Notes
- The server serves the built React app from `client/dist`.
- If you add API routes, keep them before the `app.get('*')` wildcard.
