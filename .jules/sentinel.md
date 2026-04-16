## 2024-05-18 - [Hardcoded Admin Password Bypass]
**Vulnerability:** Hardcoded admin logic and password fallback in `/api/dashboard/login` allowed login bypass if env variables were missing.
**Learning:** Hardcoded logic was implemented as a 'fallback' which completely bypassed the secure database lookup and bcrypt check, causing security vulnerabilities. Also, a missing return statement on the proper secure check would crash the backend (ERR_HTTP_HEADERS_SENT).
**Prevention:** Avoid fallback auth logic, do not use hardcoded passwords, always ensure secure bcrypt/database check flows have early return statements.
