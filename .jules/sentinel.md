## 2024-05-09 - Missing Returns in Express Routes
**Vulnerability:** Express route handlers lacking explicit return statements on res.json/res.status responses.
**Learning:** Failing to explicitly return after sending a response causes execution to fall through to subsequent logic, which can result in severe authentication bypass vulnerabilities and 'headers already sent' errors.
**Prevention:** Always use the return keyword explicitly when sending HTTP responses to terminate control flow in Express handlers.
