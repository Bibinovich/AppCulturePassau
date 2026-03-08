## 2024-05-28 - Database Seeding Parallelization
**Learning:** Database seeding logic in `server/routes.ts` contains N+1 query patterns within loops. The `generateCpid` utility includes a retry mechanism for unique constraint collisions, making it safe to execute concurrently.
**Action:** Parallelize I/O-bound database calls with `Promise.all` to reduce total execution latency during batch operations like seeding.
