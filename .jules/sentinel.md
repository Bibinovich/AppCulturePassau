## 2026-06-30 - Remove insecure admin password fallback
**Vulnerability:** Hardcoded fallback password ('admin123') in admin authentication logic.
**Learning:** Relying on hardcoded secrets for fallback auth defeats the purpose of environment variables and can introduce syntax errors (redeclarations).
**Prevention:** Strictly enforce the presence of security environment variables at runtime and never provide weak hardcoded fallbacks.
