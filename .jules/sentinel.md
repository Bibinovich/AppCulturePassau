## 2024-05-18 - Hardcoded Admin Password Fallback
**Vulnerability:** A hardcoded admin password fallback (`"admin123"`) was found in the dashboard login endpoint (`/api/dashboard/login`).
**Learning:** Hardcoded credentials represent a critical security vulnerability as they allow unauthorized access if the application defaults to them when environment variables are missing.
**Prevention:** Rely strictly on proper secret management (e.g., environment variables) for administrative authentication. Avoid defining hardcoded secrets as fallback values in code.