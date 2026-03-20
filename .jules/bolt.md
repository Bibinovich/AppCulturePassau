## 2024-05-18 - N+1 Backend Database Query Optimization
**Learning:** The database seeding loop (`server/routes.ts`) contained significant N+1 synchronous database insertion calls mapping over JSON payloads for `profiles`, `sponsors`, `perks`, and their associated `cpid` identifiers.
**Action:** Replaced sequential `for` loops inside the `seed` handler with parallelized `Promise.all` invocations, reducing overall startup and environment provisioning latency.
