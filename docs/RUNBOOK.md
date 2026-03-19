# Runbook

## 1) Frontend (Next.js)

### Start in development

```powershell
cd e:\Portfolio\portfolio-site
npm install
npm run dev
```

Visit: `http://localhost:3000`

### Production build check

```powershell
npm run lint
npm run build
npm run start
```

Visit: `http://localhost:3000`

## 2) Database (Local Demo)

This repo uses a local SQLite file for demo persistence.

- Engine: `better-sqlite3`
- DB file: `data/portfolio-demo.db`
- Table auto-created on server start/use: `leads`

### Validate DB is writing

1. Open homepage and submit contact form.
2. Open `http://localhost:3000/demo/leads`.
3. Confirm new row exists.

### Validate with API directly

```powershell
$payload = @{ name = 'Demo User'; email = 'demo@example.com'; message = 'DB check' } | ConvertTo-Json
Invoke-RestMethod -Uri 'http://localhost:3000/api/lead' -Method Post -ContentType 'application/json' -Body $payload
Invoke-RestMethod -Uri 'http://localhost:3000/api/lead' -Method Get | ConvertTo-Json -Depth 4
```

## 3) Backend/Webhook (Optional)

A separate backend service is optional.

If you later deploy backend on Render:

1. Create webhook endpoint in your backend (example: `/api/leads`).
2. In Vercel environment variables, set:

```env
LEAD_WEBHOOK_URL=https://your-render-service.onrender.com/api/leads
```

3. Redeploy frontend.

Now each lead is stored locally (demo DB) and forwarded to Render webhook.

## 4) Deployment

### Vercel

1. Push this repo to GitHub.
2. Import repo into Vercel.
3. Deploy with defaults.
4. Set environment vars if needed.

### Domain setup (`abhijeetkc.com.np`)

- `A` record for `@` -> `76.76.21.21`
- `CNAME` for `www` -> `cname.vercel-dns.com`

## 5) Troubleshooting

### `package.json` not found

You are in wrong folder. Use:

```powershell
cd e:\Portfolio\portfolio-site
```

### Port already used

Use another port:

```powershell
$env:PORT=3001
npm run dev
```

### DB file lock or corruption (local)

1. Stop server.
2. Delete `data/portfolio-demo.db`.
3. Start server and submit form once to recreate table.
