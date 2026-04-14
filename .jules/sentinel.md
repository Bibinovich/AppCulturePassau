## 2026-04-14 - [Hardcoded Backdoor in Admin Login]
**Vulnerability:** A hardcoded backdoor for an 'admin' user with password 'admin123' existed in the dashboard login endpoint.
**Learning:** Hardcoded credentials bypassing database checks pose a critical security risk. Additionally, Express.js routes were missing 'return' statements, which could lead to 'headers already sent' errors or unintended code execution in fallback branches.
**Prevention:** Always verify passwords securely against a stored hash (e.g., using bcrypt). Ensure all response sends (e.g., res.json) are accompanied by a 'return' statement to halt execution.
