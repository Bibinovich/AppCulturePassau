## 2024-05-20 - Fix Hardcoded Admin Credentials
**Vulnerability:** A hardcoded admin credential bypass existed in the `/api/dashboard/login` route (`const adminPassword = process.env.ADMIN_USER_PASSWORD || "admin123";` and a check against `"admin"`).
**Learning:** Hardcoded fallback passwords for admin accounts can lead to severe privilege escalation if the environment variable is not set correctly.
**Prevention:** Always rely on proper database-backed authentication and never hardcode fallback credentials in source code. Ensure required environment variables (like `ADMIN_USER_PASSWORD`) result in a safe failure state (e.g., erroring out) rather than defaulting to weak, known credentials.
