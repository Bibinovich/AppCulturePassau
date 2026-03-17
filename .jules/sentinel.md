## 2024-05-24 - Hardcoded Admin Password Fallback
**Vulnerability:** A hardcoded admin password fallback (`"admin123"`) was present in the `/api/dashboard/login` route due to variable redeclaration.
**Learning:** The `ADMIN_USER_PASSWORD` was checked, but then immediately redeclared and shadowed with a default value. This completely bypassed the strict requirement for the environment variable to be set, potentially leaving the dashboard vulnerable to unauthorized access if the variable was missing in production or staging.
**Prevention:** Never provide fallback values for critical secrets in the code. Ensure any required secrets stop execution or throw an error immediately, and avoid redeclaring variables that hold secrets to prevent accidental shadowing.
