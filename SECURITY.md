# Security Policy

## Scope

**Wise-CyberSecurity** is a 100% client-side, static educational application hosted on GitHub Pages. It does not store user credentials, process real secrets, or send telemetry to third-party servers.

- **Deliberately vulnerable examples ("Break It" labs & vulnerable code snippets):** These are intentional educational demonstrations of common cryptographic pitfalls (such as `alg: "none"` JWTs, AES-GCM nonce reuse, and non-constant-time comparisons). They are not security vulnerabilities in the site itself unless they execute unintended client-side code or misrepresent a safe fix.
- **In-scope issues:**
  - Cross-Site Scripting (XSS) or DOM injection bugs in interactive labs or tools
  - Inaccurate "Fixed" code snippets that could mislead developers into writing insecure production code
  - Broken or unsafe GitHub Actions workflows

## Reporting a Vulnerability or Lab Bug

1. **For technical/accuracy bugs in labs or code snippets:** Open a GitHub Issue using the **Lab / Snippet Bug Report** template.
2. **For sensitive security issues (e.g., XSS on the live Pages site):** Please use GitHub's **Private Vulnerability Reporting** (Security tab -> *Report a vulnerability*) or contact the repository maintainer directly before public disclosure.

Please include:
- The module/step name and language tab (Node.js, Python, Go, C#, or Java)
- Exact reproduction steps or compiler/runtime output
- Expected vs. actual behavior
