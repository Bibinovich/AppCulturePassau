## 2026-07-04 - Use SQL count() instead of array lengths
**Learning:** Found multiple instances where entire datasets were fetched just to count records (e.g., `result.length`). This causes severe memory overhead and O(N) data transfer from DB to app server for O(1) information. Also, importing `count` from `drizzle-orm` can shadow local variables named `count`.
**Action:** Always use `db.select({ value: count() })` to aggregate directly in the database. When doing so, ensure local variables named `count` are renamed (e.g., to `updateCount`) to prevent shadowing bugs.
