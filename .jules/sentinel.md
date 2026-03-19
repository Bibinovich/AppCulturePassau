## 2024-05-24 - Hardcoded Admin Fallback
**Vulnerability:** Found a hardcoded fallback password ("admin123") in `/api/dashboard/login` in `server/routes.ts`.
**Learning:** Hardcoded default credentials allow simple bypasses of authentication if the required environment variables are somehow missing or if there is a misconfiguration. It is also an issue to redeclare `const` variables, as it can hide earlier, correct security checks.
**Prevention:** Always fail securely (e.g., return a 500 status code) when critical security environment variables (like `ADMIN_USER_PASSWORD`) are missing, rather than falling back to an insecure default.
