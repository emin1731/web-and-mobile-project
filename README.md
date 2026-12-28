# SkillSwap

ADA University, INFT 2302 Web & Mobile I, Project 2.

## Team members

- Emin Dabakhov (lead)
- Musa Aliyev
- Nihat Musazada

## Requirements

- Node.js 24 LTS

## Run the backend

```bash
cd backend
npm ci
cp .env.example .env    # Windows: copy .env.example .env
npm start
```

Make sure `.env` contains `SCENARIO=skill-swap`. The API runs at http://127.0.0.1:3001/api and Swagger at http://127.0.0.1:3001/api-docs/.

## Run the frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173. The backend must be running.

## Project rules

- One branch per task, for example `feature/favourites`.
- Open a pull request; a teammate reviews and merges it.
- Record AI use in [AI_USAGE.md](AI_USAGE.md) on the day it happens.
