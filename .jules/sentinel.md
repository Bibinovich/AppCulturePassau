## 2024-05-24 - Hardcoded Admin Fallback and Missing Return Statements
**Vulnerability:** An insecure hardcoded admin login fallback ("admin123") was present. Additionally, missing `return` statements on `res.json` and `res.status(401)` could cause the execution to fall through to subsequent blocks, leading to potential authentication bypasses or "headers already sent" errors.
**Learning:** Hardcoded fallback logic is dangerous, especially when combined with improper control flow in Express handlers where execution continues after sending a response.
**Prevention:** Always use `return res...` to terminate execution immediately in route handlers and avoid leaving debug/fallback authentication logic in production code.
