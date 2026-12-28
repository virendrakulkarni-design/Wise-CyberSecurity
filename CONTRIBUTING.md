# Contributing to Wise-CyberSecurity

Thank you for helping make **Wise-CyberSecurity** a better resource for software developers learning cybersecurity and cryptography!

## High-Impact Ways to Contribute

1. **Add More Languages**: Add verified Vulnerable vs. Fixed snippets and package/import hints (`snippetDeps`) for **Rust**, **Kotlin**, **PHP**, or **Ruby**.
2. **New "Break It" Challenges or Quiz Questions**: Propose realistic PR-review bugs with clear explanations for why wrong options fail.
3. **Accuracy & Primary Source Reviews**: Help keep NIST, RFC, and OWASP references, framework defaults, and benchmark caveats accurate.
4. **Translations**: Help localize explanations for global developer communities.

## Snippet Accuracy & CI Verification

Every pull request to `main` runs [`.github/workflows/verify-snippets.yml`](.github/workflows/verify-snippets.yml), which extracts all multi-language snippets from `index.html` and verifies:
- Syntax/compilation across **Node.js, Python, Go, C# (.NET 8), and Java 21**
- No `{ ... }` placeholders or discarded return values on `timingSafeEqual`, `compare_digest`, `MessageDigest.isEqual`, and `FixedTimeEquals`
- Proper wiring for JWT validation (`ValidateToken` + `ValidIssuer`, Go `err` check) and TLS 1.3 (`SocketsHttpHandler.SslOptions`, `HttpClient.sslParameters`)

## Pull Request Checklist

- Verify `index.html` opens cleanly in a browser with zero console errors.
- Keep explanations plain, concise, and beginner-friendly (avoid unexplained abbreviations).
- Cite primary standards (NIST, RFC, OWASP) when adding new cryptographic guidance.
