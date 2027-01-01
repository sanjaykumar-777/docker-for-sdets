# Stage 03: Docker Compose

**Goal:** start a seeded database, a web page to view it, and a Playwright test suite from one file, without installing any of them on my Mac.

| Service | What it is | From my Mac | From another container |
|---|---|---|---|
| `db` | MySQL 8.4 with a seeded `users` table | `localhost:3306` | `db:3306` |
| `adminer` | Web page to view the database | http://localhost:8081 | `http://adminer:8080` |
| `tests` | Playwright tests, run only when asked | - | - |

Run all commands from `03-docker-compose/`.

## Before the first run

The database password and name come from a `.env` file, which Git ignores. Create it from the example, then set your own `DB_PASSWORD`:

```bash
cp -n .env.example .env    # -n keeps an existing .env
```

MySQL sets the password only when the data folder is empty. To change it later, edit `.env`, then run `docker compose down -v` and start again. This deletes the data.

## Task 1: Start MySQL and Adminer together

**What I had to do:** describe both containers in `compose.yaml`, seed the database from `mysql-init/01-seed.sql`, and keep its data in the `dbdata` volume.

**Commands:**

```bash
docker compose up -d       # start everything in the background
docker compose ps          # check what is running
docker volume ls           # the volume is named 03-docker-compose_dbdata
```

**Result:** Adminer opens at http://localhost:8081. Log in with server `db`, user `root`, and the `DB_PASSWORD` and `DB_NAME` values from `.env` (`shop` by default). The `users` table holds:

```text
id  name   role
1   Asha   admin
2   Ravi   customer
3   Meena  customer
```

## Task 2: Wait until the database is really ready

**What I had to do:** add a `healthcheck` to `db`, and make `adminer` wait for `condition: service_healthy`.

**Commands:**

```bash
docker compose down -v         # remove containers AND data, for a clean start
docker compose up -d --wait    # return only when the services are ready
docker inspect --format '{{json .State.Health}}' $(docker compose ps -q db)
```

**Result:**

```text
SERVICE   STATUS
adminer   Up
db        Up (healthy)
```

## Task 3: Run Playwright tests in a container

**What I had to do:** build an image from `tests/Dockerfile`, add a `tests` service, and save the HTML report to my Mac.

**Commands:**

```bash
docker compose run --rm --build tests    # build, run the tests, remove the container
open reports/index.html                  # view the report
```

**Result:** the test logs in to Adminer and checks that the seeded user Asha is visible.

```text
Running 1 test using 1 worker

  ✓  1 specs/users.spec.ts:3:5 › seeded user is visible in Adminer (216ms)

  1 passed (532ms)
```

## What broke and how I fixed it

| Problem or error | Cause | Fix |
|---|---|---|
| The healthcheck could pass even with a wrong password | `mysqladmin ping` only checks that the server answers. It exits with `0` even on `Access denied` | Run a real query instead: `mysql ... shop -e "SELECT 1"`, which exits with `1` if login fails |
| Adminer could start before MySQL was ready | Plain `depends_on: - db` waits for the container to start, not for MySQL to be ready | Add a healthcheck and use `condition: service_healthy` |
| The test report stayed inside the container | Files in a container are lost when it is removed | Turn on the HTML reporter and mount `./reports:/tests/playwright-report` |

## What I learned

- **Started is not ready.** A container can be running while the app inside it is still starting.
- **A healthcheck is only as good as its command.** Docker looks only at the exit code: `0` is healthy, anything else is a failure. Use a command that proves what I need.
- **Containers find each other by service name.** Inside a container, `localhost` means that container. That is why the tests use `http://adminer:8080` and Adminer connects to `db`.
- **Ports are `host:container`.** `8081:8080` means 8081 on my Mac and 8080 between containers.
- **Seed scripts run only when the data folder is empty.** After changing the SQL, I need `docker compose down -v` and then `up` again. Plain `down` keeps the old data.
- **Profiles keep the tests out of a normal `up`.** `tests` has `profiles: ["test"]`, so it runs only when I ask for it.
- **The Playwright versions must match.** The image (`v1.55.0`) and `@playwright/test` (`1.55.0`) need the same version, so the browsers match.
- **Settings belong in `.env`, not in `compose.yaml`.** Compose fills in `${DB_PASSWORD}` from it. Git ignores `.env`, and `.env.example` shows what to set.
- **`BASE_URL` lets the same tests run in both places:** against `localhost:8081` on my Mac, or `adminer:8080` in Docker.

## Where I would use this at work

- Start each test run with a fresh database and known data, so tests don't depend on a shared environment.
- Give a teammate the same test setup with one command.
- Use `--wait` and healthchecks instead of fixed sleeps in CI, to reduce flaky starts.
- Save the HTML report from a containerised run, so failures can be checked afterwards.

## Clean up

```bash
docker compose down       # stop and remove containers, keep the data
docker compose down -v    # also delete the database volume
```
