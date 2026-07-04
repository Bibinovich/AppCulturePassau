## 2026-07-04 - Fix duplicate variable declaration and hardcoded secret fallback
**Vulnerability:** Hardcoded admin fallback password 'admin123' in server/routes.ts and a duplicate 'adminPassword' declaration.
**Learning:** Hardcoded secrets override proper environment variable checks, causing duplicate code and severe security risk for dashboard access.
**Prevention:** Remove hardcoded fallbacks and duplicate variable declarations; enforce environment variable requirement strictly.
