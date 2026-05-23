## 2024-05-23 - Hardcoded Credential Redeclaration and Express Fall-through
**Vulnerability:** Found a hardcoded credential fallback (`|| "admin123"`) bypassing environment variables and missing `return` statements in the Express login handler causing execution fall-through.
**Learning:** Using `||` fallbacks with sensitive variables negates the security of `.env` files. Missing `return` statements in Express lead to "headers already sent" errors and potential authentication bypasses.
**Prevention:** Always rely strictly on environment variables for sensitive auth configuration and enforce proper Express control flow with explicit `return` statements on response termination.
