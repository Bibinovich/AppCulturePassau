## 2026-07-06 - [CRITICAL] Fix hardcoded admin password fallback
**Vulnerability:** Found a hardcoded `|| "admin123"` fallback in the `server/routes.ts` `/api/dashboard/login` handler for the admin password, completely bypassing the environment variable check that happened just before it.
**Learning:** Reassignment or redeclaration with a fallback can nullify previous safety checks and introduce critical authentication bypass vulnerabilities.
**Prevention:** Avoid redeclaring variables with fallbacks after validating them; rely strictly on validated environment variables without hardcoded strings for credentials.
