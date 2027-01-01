# Docker for SDETs

My hands-on Docker learning log, focused on what I can use in day-to-day test engineering: disposable databases, one-command test environments, and containerised test suites.

Each folder holds the commands and files I used, what broke, and what I learned.

## Progress

| Stage | Topic | Outcome | Status |
|---|---|---|---|
| 01 | Container basics | Run, inspect, debug and clean up any container | In progress |
| 02 | Local databases | A seeded test database I can reset in seconds | Not started |
| 03 | Docker Compose | A one-command local test environment | Not started |
| 04 | Building images | My test suite packaged as an image | Not started |
| 05 | SDET toolkit | UI and API tests against throwaway dependencies | Not started |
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
