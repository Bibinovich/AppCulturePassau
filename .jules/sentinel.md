## 2024-03-20 - [Fix Hardcoded Admin Password]
**Vulnerability:** A hardcoded fallback password `"admin123"` was used for the admin dashboard login in `server/routes.ts` if the environment variable was not found. Additionally, a second hardcoded fallback for "admin" existed in the same function.
**Learning:** This existed likely as a developer convenience during early prototyping, but leaving a hardcoded fallback string for administrative authentication creates a critical exposure if environment variables fail to load or are bypassed.
**Prevention:** Strictly enforce required environment variables (`process.env.ADMIN_USER_PASSWORD`) by returning a clear 500 error if missing, rather than defaulting to an insecure known string.
