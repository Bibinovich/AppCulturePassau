## 2026-05-07 - Remove Hardcoded Admin Fallback
**Vulnerability:** A hardcoded admin password fallback ('admin123') and dynamic DB fallback logic were present in the authentication flow.
**Learning:** Hardcoded fallbacks undermine environment-based secret configurations and create authentication bypass vectors.
**Prevention:** Rely strictly on validated environment variables or secure database lookups without fallback paths.
