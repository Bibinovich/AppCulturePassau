## 2026-06-02 - Duplicate credential declaration
**Vulnerability:** A duplicate declaration of admin password logic fell back to hardcoded string 'admin123'.
**Learning:** Incomplete removal of legacy fallback logic can introduce critical authentication bypass vulnerabilities and break builds.
**Prevention:** Carefully review and remove redundant fallback patterns instead of just adding a secure config check above them.
