## 2024-04-29 - Insecure Fallback and Missing Returns in Express Routes
**Vulnerability:** A hardcoded credentials fallback and missing early returns in the login route allowed potential bypasses and caused ERR_HTTP_HEADERS_SENT crashes when execution leaked into redundant fallback code blocks.
**Learning:** In Express.js route handlers, always use `return` when sending a response if there is subsequent logic in the same scope. Hardcoded fallbacks undermine primary, environment-variable-based authentication mechanisms.
**Prevention:** Strictly target and remove insecure fallback logic without affecting primary authentication. Always return immediately after sending HTTP responses in route handlers to halt execution.
