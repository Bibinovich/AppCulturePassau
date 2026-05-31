## 2026-05-31 - Fix hardcoded admin credentials and execution flow
**Vulnerability:** A fallback of "admin123" was hardcoded for the admin account, bypassing the environment variable protection. Furthermore, the Express route lacked a return statement on successful DB login, leading to header issues and execution fallthrough.
**Learning:** Hardcoded fallbacks undermine environment-based configuration protections, and omitting return statements in Express route handlers can lead to unauthorized secondary execution flow and errors.
**Prevention:** Always rely strictly on environment variables without hardcoded string fallbacks for sensitive data, and strictly enforce the use of `return res...` in Express response branches.
