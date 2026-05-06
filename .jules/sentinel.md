## 2024-05-18 - Hardcoded Admin Fallback
**Vulnerability:** A fallback admin login mechanism bypassed database lookups using a redeclared password variable (`"admin123"` fallback).
**Learning:** Hardcoded fallbacks undermine primary authentication mechanisms and can be accidentally deployed to production.
**Prevention:** Rely strictly on seeded database accounts or securely managed environment variables for all authentication checks.
