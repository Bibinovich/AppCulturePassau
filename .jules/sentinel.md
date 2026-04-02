## 2024-04-01 - Hardcoded Admin Password Fallback
**Vulnerability:** A hardcoded password fallback (`"admin123"`) was included for the dashboard login route in `server/routes.ts` (`const adminPassword = process.env.ADMIN_USER_PASSWORD || "admin123";`).
**Learning:** Developers may introduce hardcoded fallback passwords for testing or when environment variables are missing. This is a critical security vulnerability as it allows unauthenticated access to the admin dashboard.
**Prevention:** Always rely strictly on environment variables for sensitive secrets and passwords. Do not provide fallback defaults in the codebase. Implement robust configuration validation to fail fast if required secrets are missing.
