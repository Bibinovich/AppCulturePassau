## 2025-02-12 - Hardcoded Admin Fallback Bypass
**Vulnerability:** A hardcoded `admin123` password fallback for the `admin` username existed in the login route (`/api/dashboard/login`). This allowed an authentication bypass if the `ADMIN_USER_PASSWORD` environment variable wasn't strictly enforced or if the DB lookup was circumvented.
**Learning:** Fallback authentication blocks added for convenience can easily become critical security vulnerabilities in production. The system already has seeded superadmin logic and checking the database is sufficient.
**Prevention:** Always rely on proper seeded database records or securely injected environment variables for authentication. Avoid mixing hardcoded credentials with actual database lookups.
