## 2024-05-24 - Remove hardcoded admin login fallback
**Vulnerability:** Hardcoded admin credential fallback (`admin123`) inside the authentication route.
**Learning:** Relying on conditional fallbacks for authentication bypasses database checks and introduces severe security risks.
**Prevention:** Admin authentication should always rely on validating against database records or secure environment configurations, not hardcoded strings.
