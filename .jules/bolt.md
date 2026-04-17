## 2024-05-24 - Async Waterfall Optimization
**Learning:** Found sequential independent database queries in `server/routes.ts` (`getAllTickets`, `getAllUsers`, `getAllPerks`) that delayed endpoint response unnecessarily.
**Action:** Always combine independent database queries into a `Promise.all` array to execute them concurrently instead of sequentially.
