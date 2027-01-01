# Stage 04: Building Images

**Goal:** package my test suite as an image, so it runs the same way on any machine.

The Dockerfile lives next to the tests it packages:

- [Stage 03 tests](../03-docker-compose/tests/Dockerfile)
- [Stage 05 WireMock tests](../05-sdet-toolkit/wiremock/tests/Dockerfile)

## Task 1: Write the Dockerfile

```dockerfile
# Node, the browsers and their system packages
FROM mcr.microsoft.com/playwright:v1.55.0-noble
WORKDIR /tests

# Dependencies first, so this slow step is cached
COPY package.json ./
RUN npm install

# Test code last, because it changes most often
COPY . .
CMD ["npx", "playwright", "test"]
```

## Task 2: Build and check the image

**Commands:** run from the repository root.

```bash
docker build -t shop-tests 05-sdet-toolkit/wiremock/tests
docker images shop-tests                                # check its size
docker history shop-tests                               # see what each step added
docker run --rm shop-tests npx playwright test --list   # list the tests without running them
```

**Result:**

```text
Total: 4 tests in 1 file
```

## Task 3: See the build cache work

**What I had to do:** change only a spec file, then build again.

**Result:** `npm install` is reused, and only the last step runs again.

```text
[2/5] WORKDIR /tests          CACHED
[3/5] COPY package.json ./    CACHED
[4/5] RUN npm install         CACHED
[5/5] COPY . .                runs again
```

## What broke and how I fixed it

| Problem or error | Cause | Fix |
|---|---|---|
|  |  |  |

## What I learned

- **Order matters.** When one step changes, every step after it runs again. Put what changes least at the top.
- **Specs are copied in at build time.** After editing a test, I must rebuild, or the old version runs.
- **`RUN` happens while building; `CMD` happens when the container starts.** I can replace `CMD` by adding a command to `docker run`.
- **Browser images are big.** This one is about 3.6 GB on disk, mostly from the Playwright base image.

## Where I would use this at work

- Run the same test image on my Mac and in CI.
- Avoid "works on my machine" browser and Node version differences.

## Next improvements

- Commit a `package-lock.json` and use `npm ci`, so every build installs the same versions.
- Add a `.dockerignore` for `node_modules` and reports, to keep them out of the image.
