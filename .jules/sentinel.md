## 2024-06-11 - Hardcoded Admin Fallback and Missing Returns
**Vulnerability:** Hardcoded admin password fallback ("admin123") and duplicate adminPassword variable declaration. Also missing return statements after sending res.json/res.status in the login route, which could lead to execution fall-through.
**Learning:** Hardcoded fallbacks are extremely dangerous. Missing returns in Express handlers can cause 'headers already sent' errors or severe authentication bypass vulnerabilities.
**Prevention:** Always rely on proper DB validation or secure environment variables. Always explicitly `return` when sending an Express response.
