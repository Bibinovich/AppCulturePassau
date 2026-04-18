## 2024-05-18 - Hardcoded Credentials and Fallback Vulnerability
**Vulnerability:** A hardcoded `admin123` password fallback was found in `/api/dashboard/login`, bypassing proper DB authentication.
**Learning:** Hardcoded credentials and fallback auth checks should be avoided. The duplicate `adminPassword` declaration was also causing a TypeScript build failure, and missing early returns on `res.json()` were risking `ERR_HTTP_HEADERS_SENT` crashes.
**Prevention:** Always rely strictly on the database for authentication, remove unused hardcoded fallbacks, ensure environment variables are safely referenced, and ensure `res.json()` calls have `return` statements to prevent continuing execution of redundant blocks.
