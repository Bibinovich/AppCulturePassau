## 2024-05-18 - [Parallelize database seeding]
**Learning:** `generateCpid` utility includes a retry mechanism for unique constraint collisions, making it safe to execute concurrently via `Promise.all`.
**Action:** Can safely map and parallelize independent I/O-bound `generateCpid` DB operations during batch tasks to resolve N+1 latency.