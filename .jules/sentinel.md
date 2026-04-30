## 2025-05-24 - Remove hardcoded admin password and redundant DB fallbacks
**Vulnerability:** A hardcoded default password ("admin123") and hardcoded auth bypass existed in the dashboard login endpoint.
**Learning:** Incomplete fallback logic not only introduces syntax errors (redeclaration of constants) but also leaves critical security gaps by enabling authentication bypass with hardcoded credentials. It also introduced missing early returns leading to redundant DB checks.
**Prevention:** Always rely strictly on database lookups and secure hashing for authentication. Ensure strict early returns after response generation to prevent unintended fallback code execution.
