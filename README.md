# Lab 10 Web

CSE343 Web Development, Lab 10: Docker, Railway and GitHub Actions.

Marawan Ayman Khattab - 24P0364

A small todo app with an Express and MongoDB backend (`server/`) and a React frontend (`client/`).

## Live app

- Frontend: https://frontend-production-2d338413.up.railway.app
- Backend: https://backend-production-d675a48c.up.railway.app/api/health

## Run the backend with Docker

```sh
docker build -t first-time ./server
docker run -p 5000:5000 first-time
```

Open http://localhost:5000/api/health. The todo routes also need `MONGO_URI`. Copy
`server/.env.example` to `server/.env` and add `--env-file server/.env` to `docker run`.

## Run everything with Docker Compose

```sh
docker compose up --build
```

- Frontend: http://localhost:3000
- Backend: http://localhost:5000/api/health

## Environment variables

| Variable | Used by | Purpose |
| --- | --- | --- |
| `PORT` | server | Port to listen on (default 5000) |
| `MONGO_URI` | server | MongoDB connection string |
| `CLIENT_URL` | server | Frontend address allowed by CORS |
| `VITE_API_URL` | client | Backend address, set before the build |

## Tests and CI

Run `npm ci` and `npm test` inside `server/`. The workflow in `.github/workflows/ci.yml` runs the
tests on every push to `main`. `.github/workflows/docker.yml` can be started by hand from the Actions
tab. It builds and runs the Docker image, then starts the Compose stack and saves a todo in MongoDB.

## Railway

| Service | Root directory | Variables |
| --- | --- | --- |
| backend | `/server` | `PORT=5000`, `MONGO_URI=${{MongoDB.MONGO_URL}}`, `CLIENT_URL=<frontend URL>` |
| MongoDB | Railway database | |
| frontend | `/client` | `PORT=3000`, `VITE_API_URL=<backend URL>` |

**Wait for CI** is on for both app services, so a failing test stops the deployment.
