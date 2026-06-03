## 2026-06-03 - Insecure Admin Password Fallback

**Vulnerability:** A hardcoded password fallback ("admin123") was used if the environment variable was not loaded properly, and a variable was redeclared which breaks strict TS compilation.
**Learning:** The app uses `ADMIN_USER_PASSWORD` for both seeding the DB and as a fallback in-memory login validation. Removing the hardcoded string requires keeping the env-based fallback block intact because it serves as the primary admin login if DB seeding is skipped.
**Prevention:** Always validate that environment variables are strictly enforced and do not provide weak hardcoded default strings for sensitive credentials.
