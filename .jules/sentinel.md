## 2025-02-21 - Hardcoded Fallback Admin Credentials
**Vulnerability:** A hardcoded admin credential ("admin123") was used as a fallback in `server/routes.ts` along with the redeclaration of `const adminPassword = process.env.ADMIN_USER_PASSWORD || "admin123";`, bypassing normal db authentication and environment variables.
**Learning:** Even when environment variables are checked and enforced (e.g. returning 500 if missing), subsequent insecure fallback logic can completely override the security check.
**Prevention:** Remove insecure fallbacks; only authenticate using secure, hashed credentials fetched from a protected data source, and enforce the environment variable requirement consistently.
