## 2026-07-03 - [Fix Hardcoded Secret Fallback and Duplicate Declaration in Login Route]
**Vulnerability:** A hardcoded secret fallback ('admin123') was present in the '/api/dashboard/login' route alongside a redeclaration of the same variable.
**Learning:** Hardcoded secrets as fallbacks are a severe security risk. The previous check correctly validated the presence of the environment variable, but the subsequent redeclaration introduced an insecure fallback and a syntax error.
**Prevention:** Remove the redundant redeclaration and the insecure fallback. Rely entirely on the properly validated environment variable.
