## 2024-05-18 - [Parallelize DB Seeding Calls]
**Learning:** Sequential database insertions and subsequent ID generation in loop structures (like `server/routes.ts` seed logic) create unnecessary N+1 query latency during initialization.
**Action:** Use `Promise.all` with `.map` to run independent database operations concurrently, significantly reducing total initialization time.
