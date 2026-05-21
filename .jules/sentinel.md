## 2025-02-13 - Hardcoded Credential Fallbacks Shadowing Environment Variables
**Vulnerability:** A fallback for hardcoded admin login used `"admin123"`, and redeclared the `adminPassword` variable.
**Learning:** Providing insecure hardcoded fallback credentials undermines the secure configuration (environment variables) and can introduce both security risks (default passwords in production) and application errors (variable redeclaration).
**Prevention:** Ensure that authentication strictly relies on securely managed environment variables or database records. Never provide hardcoded fallback credentials in source code.
