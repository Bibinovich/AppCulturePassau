## $(date +%Y-%m-%d) - Remove Hardcoded Admin Fallback
**Vulnerability:** A fallback hardcoded password ("admin123") was used as a redundant declaration in the login route.
**Learning:** Redeclaring variables with a fallback secret leaves a hardcoded credential in the source code, introduces a syntax error, and creates a potential backdoor if earlier environment checks are modified.
**Prevention:** Never use hardcoded secrets as fallbacks. Rely strictly on environment variables and fail securely.
