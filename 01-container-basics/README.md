# Stage 01: Container Basics

**Goal:** run, inspect, debug and clean up any container.

## Task 1: Run a container

**Commands:**

```bash
docker run --rm hello-world                       # run once, then remove the container
docker run -d --name my-nginx -p 8080:80 nginx    # run in the background
docker ps                                         # list running containers
curl -I http://localhost:8080                     # check that it answers
```

**Result:** nginx answers with HTTP 200 on port 8080 of my Mac.

## Task 2: Inspect and debug it

**Commands:**

```bash
docker logs my-nginx                                      # what the app printed
docker logs -f my-nginx                                   # follow the logs live (Ctrl+C to stop)
docker exec -it my-nginx sh                               # open a shell inside
docker inspect --format '{{.State.Status}}' my-nginx      # read one detail
docker stats --no-stream my-nginx                         # CPU and memory use
```

## Task 3: Clean up

**Commands:**

```bash
docker stop my-nginx     # stop it, but keep the container
docker ps -a             # stopped containers show up here
docker start my-nginx    # start the same container again
docker rm -f my-nginx    # stop and remove it
```

## What broke and how I fixed it

| Problem or error | Cause | Fix |
|---|---|---|
|  |  |  |

## What I learned

- **An image is the template; a container is a running copy of it.** One image can start many containers.
- **Stopped is not removed.** `docker ps` hides stopped containers; `docker ps -a` shows them.
- **Ports are `host:container`.** `-p 8080:80` means 8080 on my Mac and 80 inside the container.
- **Logs first, then `exec`.** Logs still work after a container has stopped. `exec` needs it running.

## Where I would use this at work

- Read a failed service's logs before raising a bug.
- Try a tool or a specific version without installing it.
