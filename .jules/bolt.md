## 2026-07-07 - Optimize Single Record Retrieval
**Learning:** In high-traffic routes (like checkout), fetching all user records and filtering them in-memory (O(N) operation) creates a significant bottleneck and unnecessary memory overhead. This is a common anti-pattern in Express/Drizzle applications.
**Action:** Always use targeted database queries with `.limit(1)` (e.g., `getPendingTicketForEvent`) for existence checks or single-record retrieval to minimize DB I/O and prevent scaling issues.
