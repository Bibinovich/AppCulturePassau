## 2024-05-24 - Database Aggregation for High-Traffic Routes
**Learning:** High-traffic summary/dashboard routes calculating totals by loading entire database tables into memory (e.g., `storage.getAllUsers()`, `storage.getAllPerks()`) cause massive memory allocation and CPU overhead.
**Action:** Shift data aggregation logic from the application server memory to the database layer using specialized SQL aggregations (like `COUNT(*)`) with `drizzle-orm` (e.g., `sql\`count(*)\`.mapWith(Number)`). Ensure results are correctly typed as `number` in TypeScript using `.mapWith(Number)`.
