## 2024-04-03 - Hardcoded Admin Password Removal
**Vulnerability:** A hardcoded fallback password `"admin123"` was used for the `adminPassword` variable when `process.env.ADMIN_USER_PASSWORD` was missing, bypassing secure configuration, and another redeclaration caused TS syntax errors (redeclaration of block-scoped variable `adminPassword`).
**Learning:** Hardcoded secrets override proper configuration and violate core security principles. The redeclaration of block-scoped variables in `server/routes.ts` indicates overlapping or poorly merged logic.
**Prevention:** Strictly rely on the `ADMIN_USER_PASSWORD` environment variable for administrative authentication in the dashboard login route. Fail securely if it's missing rather than providing a default password.
