## 2024-05-13 - Hardcoded Admin Fallback Removal
**Vulnerability:** A hardcoded `admin123` fallback login bypassed database authentication, while duplicating variable declaration caused compilation and application failures, and not returning res in fallback block lead to ERR_HTTP_HEADERS_SENT.
**Learning:** Hardcoded credentials should never be utilized for bypassing standard authentication flows. Variable redeclarations in Express handlers introduce bugs. Express.js requires early returns for early responses.
**Prevention:** Always rely strictly on database-backed authentication or correctly initialized environmental variables and properly scope Express route handler variables with required early returns.
