# The Build Log

A single page that links out to all your kids' Vercel-deployed projects, with a small UI (project cards, tags, live/in-progress status).

## 1. Add your projects

Open `projects.json` and edit the `builders` and `projects` arrays. No code changes needed — the page reads this file at load time.

```json
{
  "name": "Dino Runner Game",
  "description": "A side-scrolling game built with the Phaser engine.",
  "builder": "kid1",
  "status": "live",
  "stack": ["JavaScript", "Phaser", "Vercel"],
  "url": "https://dino-runner.vercel.app",
  "repo": "https://github.com/yourname/dino-runner",
  "entry": "01"
}
```

- `status`: `"live"` or `"in-progress"`
- `url`: the Vercel deployment link
- `repo`: the GitHub repo link (optional — omit the field to hide the "Code" button)

## 2. Push this to a new GitHub repo

```bash
cd project-hub
git init
git add .
git commit -m "Initial build log"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/build-log.git
git push -u origin main
```

(Create the empty repo on GitHub first at github.com/new — don't initialize it with a README so there's no merge conflict.)

## 3. Deploy on Railway

1. Go to [railway.app](https://railway.app) and sign in (GitHub login is easiest).
2. **New Project → Deploy from GitHub repo** → select the `build-log` repo you just pushed.
3. Railway auto-detects Node via `package.json` and runs `npm start`, which launches `server.js`. No build step, no config needed.
4. Once deployed, go to the service's **Settings → Networking** and click **Generate Domain** to get a public `*.up.railway.app` URL. You can later attach a custom domain from the same tab.

That's it — Railway will redeploy automatically every time you push to `main`. To add a new project later, just edit `projects.json` on GitHub (or push a commit) and Railway rebuilds within seconds.

## Local preview (optional)

```bash
node server.js
```
Then open http://localhost:3000
