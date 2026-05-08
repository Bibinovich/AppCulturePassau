## 2024-05-08 - Fixed Authentication Vulnerabilities in Login Endpoint
**Vulnerability:** Hardcoded admin fallback password (`admin123`) and missing `return` statements in Express route causing execution fall-through.
**Learning:** In Express, failing to use `return` when sending a response allows subsequent code blocks (like fallbacks) to execute, potentially leading to authentication bypass or 'headers already sent' errors. Additionally, hardcoded fallbacks for admin bypass environment configurations.
**Prevention:** Always use explicit `return res.json(...)` or `return res.status(...)` and never hardcode fallback credentials for authentication mechanisms.
