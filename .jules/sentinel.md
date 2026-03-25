## 2024-03-25 - Hardcoded Admin Credentials
**Vulnerability:** The dashboard login route in `server/routes.ts` contained a hardcoded fallback admin password `const adminPassword = process.env.ADMIN_USER_PASSWORD || "admin123";` which would allow access if the `ADMIN_USER_PASSWORD` environment variable wasn't set or as an alternate password.
**Learning:** Hardcoded credentials are a critical risk, and fallback values like `admin123` can easily be overlooked in error checking structures or when environment variables fail to load properly.
**Prevention:** Never use hardcoded strings as fallbacks for sensitive environment configurations. Use explicit checks that throw errors or block access if the necessary environment variables are missing.
