# Docker for SDETs

My hands-on Docker learning log, focused on what I can use in day-to-day test engineering: disposable databases, one-command test environments, and containerised test suites.

Each folder holds the commands and files I used, what broke, and what I learned.

## Progress

| Stage | Topic | Outcome | Status |
|---|---|---|---|
| 01 | [Container basics](01-container-basics/README.md) | Run, inspect, debug and clean up any container | Done |
| 02 | Local databases | A seeded test database I can reset in seconds | Done |
| 03 | [Docker Compose](03-docker-compose/README.md) | A one-command local test environment | Done |
| 04 | [Building images](04-building-images/README.md) | My test suite packaged as an image | Done |
| 05 | [SDET toolkit](05-sdet-toolkit/README.md) | UI and API tests against throwaway dependencies | Done |
| 06 | CI and debugging | A working pipeline and a troubleshooting checklist | Not started |
| Final | Capstone project | App, seeded DB, mock API and tests in one command | Not started |

## Repository layout

Folders are added as I reach each stage.

```text
.
├── README.md
├── NOTES-TEMPLATE.md
├── 01-container-basics/
├── 02-local-databases/
├── 03-docker-compose/
├── 04-building-images/
├── 05-sdet-toolkit/
├── 06-ci-and-debugging/
└── final-project/
```

## Prerequisites

- Docker Engine or Docker Desktop
- Docker Compose v2 (`docker compose version`)

## Cheat sheet

Commands I have used and understood, added as I go.

| Command | What I use it for |
|---|---|
| `docker version` | Check that the client can reach the Docker server |
| `docker compose up -d` | Start all services in the background |
| `docker compose up -d --wait` | Start all services and return only when they are ready |
| `docker compose ps` | See which services are running and healthy |
| `docker compose exec db <command>` | Run a command inside the running `db` container |
| `docker compose run --rm --build tests` | Rebuild the test image, run the tests, then remove the container |
| `docker compose down` | Stop and remove the containers, but keep the data |
| `docker compose down -v` | Also delete the volumes, so the database is seeded again next time |
| `docker volume ls` | List the volumes that hold my data |
| `docker inspect --format '{{json .State.Health}}' <container>` | See healthcheck results when a container is not healthy |
