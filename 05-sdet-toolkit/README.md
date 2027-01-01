# Stage 05: SDET Toolkit

**Goal:** run UI and API-dependent tests against throwaway dependencies that I control.

| Project | Replaces | Use it to |
|---|---|---|
| [`wiremock/`](wiremock) | A real API | Test how the UI handles errors, missing data and slow responses |
| [`testcontainers/`](testcontainers) | A shared database | Give a test run its own fresh MySQL, started from the test code |

## Task 1: Mock an API with WireMock

**What I had to do:** serve a small user page with nginx, send its `/api/` calls to WireMock, and test every outcome with Playwright.

```text
Playwright -> web (nginx) -> /api/ -> mock-api (WireMock)
```

The responses are in `wiremock/mappings/users.json`:

| Request | Mock returns | Page shows |
|---|---|---|
| `/api/users/1` | 200 | Name: Asha |
| `/api/users/99` | 404 | User not found |
| `/api/users/error` | 500 | Something went wrong |
| `/api/users/slow` | 200 after 3 seconds | Loading... then Name: Ravi |

**Commands:** run from `05-sdet-toolkit/wiremock/`.

```bash
docker compose up -d                              # start the page and the mock
curl -i http://localhost:8082/api/users/99        # call the mock directly
curl -i http://localhost:8083/api/users/1         # call it through nginx
docker compose run --rm --build tests             # run the UI tests
open reports/index.html                           # view the report
docker compose down                               # clean up
```

The page is at http://localhost:8083/?user=1. Change `user` to see the other cases.

**Result:** all 4 tests pass.

```text
✓  shows the user name
✓  shows "User not found" for an unknown user
✓  shows an error message when the API fails
✓  shows "Loading..." until a slow API responds
```

## Task 2: Start a database from the test with Testcontainers

**What I had to do:** start MySQL in `beforeAll`, reset the data in `beforeEach`, and stop the container in `afterAll`.

**Commands:** run from `05-sdet-toolkit/testcontainers/`. Docker must be running.

```bash
npm ci
npx playwright test
```

**Result:**

```text
MySQL is on port 55007
  ✓  adds a user
  ✓  deletes a user

  2 passed (5.4s)
```

The port is different on each run, and no MySQL container is left afterwards.

## What broke and how I fixed it

| Problem or error | Cause | Fix |
|---|---|---|
| `Server requested authentication using caching_sha2_password, which needs the server's RSA public key` | `mysql2` won't fetch that key over an unencrypted connection by default | Set `allowPublicKeyRetrieval: true`. Only for a throwaway local database |
| The page showed "Something went wrong" for user 1 | `mock-api` was stopped, so nginx returned a 502 | Start it again with `docker compose up -d` |

## What I learned

- **A mock makes rare cases easy to test.** I can get a 500 or a slow response whenever I need one.
- **A mock proves how the UI behaves, not that the real API works.** If the real API changes, the mock doesn't notice.
- **An error test can pass for the wrong reason.** A stopped mock and a real 500 show the same message, so the success test matters too.
- **Playwright waits for me.** `toHaveText` retries for up to 5 seconds, so a 3-second delay needs no fixed sleep.
- **Never hard-code the Testcontainers port.** It is random, so runs don't clash. Ask with `getPort()` or `getConnectionUri()`.
- **Reset data before each test, not after.** Each test then starts clean, even if the one before it failed.
- **Compose or Testcontainers?** Compose suits a whole environment I keep running. Testcontainers suits one dependency that lives only as long as the tests.

## Where I would use this at work

- Test error and loading states without waiting for a real service to fail.
- Keep testing the UI when a backend isn't ready or is unstable.
- Test database code without sharing a QA database.
