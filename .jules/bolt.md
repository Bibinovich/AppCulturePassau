## 2026-07-03 - Variable Shadowing when importing Drizzle's count() aggregation function
**Learning:** When importing the `count` aggregation function from `drizzle-orm` to optimize query performance, verify that it does not shadow existing local variables named `count` (e.g., loop counters) in the same file.
**Action:** Rename such local variables (e.g., to `updateCount`) to prevent bugs.
## 2026-07-03 - Variable Shadowing when importing Drizzle's count() aggregation function
**Learning:** When importing the `count` aggregation function from `drizzle-orm` to optimize query performance, verify that it does not shadow existing local variables named `count` (e.g., loop counters) in the same file.
**Action:** Rename such local variables (e.g., to `updateCount`) to prevent bugs.
