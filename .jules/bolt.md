## 2024-05-24 - Parallelize database seeding
**Learning:** Database seeding scripts with sequential `await` inside loops suffer from N+1 query latency. `generateCpid` is safe for concurrent execution.
**Action:** Always use `Promise.all` for batch inserting independent records or batch operations unless order strictly matters.
