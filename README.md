# temp_portfolio

Personal portfolio site built with Next.js.

## Stack

- Next.js 16
- TypeScript
- Tailwind CSS
- SQLite demo DB (`better-sqlite3`)

## Quick Start

```powershell
cd e:\Portfolio\portfolio-site
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

- `npm run dev` - run local development server
- `npm run build` - create production build
- `npm run start` - run production server
- `npm run lint` - lint source code

## Demo DB

- DB file: `data/portfolio-demo.db`
- Create lead: `POST /api/lead`
- List leads: `GET /api/lead`
- Demo table page: `/demo/leads`

## Deployment

- Frontend: Vercel
- Optional backend/webhook + managed DB: Render
