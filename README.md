# Wise-CyberSecurity — Cyber Security Champ Academy

[![Live Academy](https://img.shields.io/badge/Live_Academy-GitHub_Pages-00e5ff?style=for-the-badge)](https://virendrakulkarni-design.github.io/Wise-CyberSecurity/)
[![Verify Snippets](https://github.com/virendrakulkarni-design/Wise-CyberSecurity/actions/workflows/verify-snippets.yml/badge.svg)](https://github.com/virendrakulkarni-design/Wise-CyberSecurity/actions/workflows/verify-snippets.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-00e676?style=for-the-badge)](LICENSE)

![Cyber Security Champ Banner](assets/cyber-champ-banner.png)

> **Master real security tools, cryptography, and AppSec concepts in one interactive workspace.**
> Built for software developers and students—learn the theory and evolution behind core algorithms, see how real code breaks them, and ship production-safe fixes across **Node.js, Python, Go, C# (.NET), and Java**.

---

## Why Wise-CyberSecurity?

- **Holistic Starting Point**: Begins with **Theory, Categories & Evolution** (`#history`)—why 6 distinct algorithm categories exist, how each family works, and why older methods broke—before diving into code.
- **Live Browser Crypto Labs (Zero Install)**: Run real AES-256-GCM encryption + 1-bit tamper detection, AES-GCM nonce-reuse XOR leaks, SHA-256 avalanche, ECDSA P-256 signing, ECDH + Mallory MITM + HKDF-SHA-256, and GitHub/Stripe HMAC webhooks directly in your browser using the Web Crypto API.
- **5-Language Vulnerable vs. Fixed Code**: Side-by-side Vulnerable vs. Fixed snippets in **Node.js, Python, Go, C#, and Java**.
- **Break It CTF Lab + Self-Reported Scoreboard (`#breakit`)**: Exploit HMAC timing leaks, JWT `alg: none` privilege escalation, and AES-GCM nonce-reuse leaks, apply the patches, capture all 3 flags, copy a shareable result, and print a self-reported lab summary.
- **Free Student Toolbelt & Timed Certification Prep Kits (`#tools`)**: Client-side JWT Decoder, Password Entropy Meter, HTTP Security Headers Auditor, plus timed practice exams for **CompTIA Security+ (SY0-701 / V8)**, **ISC2 CC**, **AWS Security (SCS-C02)**, **Azure (AZ-500)**, **CompTIA CySA+**, **EC-Council CEH v13**, and **ISC2 CISSP**.
- **Production Tools You Can Reuse**: 5-Minute Threat Model & CBOM Auditor (`#threat`), Decision Wizard (`#roadmap`), Post-Quantum Cryptography (FIPS 203 / 204 / 205) (`#pqc`), 8-Question PR Review Quiz (`#quiz`), and Searchable Glossary + Anki `.tsv` export (`#glossary`).

---

## Semgrep Ruleset (Scan Your Own Code)

Catch the exact pitfalls taught in the academy—static IVs, ECB mode, weak password hashes, `verify=False`, unpinned JWTs, and non-constant-time HMAC comparisons—with each rule linking directly back to its interactive lab:

```bash
semgrep --config https://raw.githubusercontent.com/virendrakulkarni-design/Wise-CyberSecurity/main/rules/wise-cybersecurity.yml .
```

See [rules/wise-cybersecurity.yml](rules/wise-cybersecurity.yml) for the full rule list and [rules/tests/](rules/tests/) for the positive/negative test suite.

---

## Deep-Link Module Directory

| Step | Module | Direct Link |
| --- | --- | --- |
| Hub | Overview, Insights & Decision Wizard | [#roadmap](https://virendrakulkarni-design.github.io/Wise-CyberSecurity/#roadmap) |
| 1 | **Theory, Categories & Evolution** *(Default Start)* | [#history](https://virendrakulkarni-design.github.io/Wise-CyberSecurity/#history) |
| 2 | AES-256-GCM & Live Nonce Reuse | [#aes](https://virendrakulkarni-design.github.io/Wise-CyberSecurity/#aes) |
| 3 | SHA-256, SHA-3 & BLAKE3 | [#sha](https://virendrakulkarni-design.github.io/Wise-CyberSecurity/#sha) |
| 4 | Argon2id & 95^8 Password Math | [#argon](https://virendrakulkarni-design.github.io/Wise-CyberSecurity/#argon) |
| 5 | Digital Signatures & JWT Pitfalls | [#sig](https://virendrakulkarni-design.github.io/Wise-CyberSecurity/#sig) |
| 6 | Key Exchange (ECDH + MITM + HKDF) | [#ecdh](https://virendrakulkarni-design.github.io/Wise-CyberSecurity/#ecdh) |
| 7 | Webhook Security (HMAC-SHA256) | [#hmac](https://virendrakulkarni-design.github.io/Wise-CyberSecurity/#hmac) |
| 8 | HTTPS (TLS 1.3), Passkeys, PKCE & KMS | [#tls](https://virendrakulkarni-design.github.io/Wise-CyberSecurity/#tls) |
| 9 | Break It CTF Lab & Self-Reported Scoreboard | [#breakit](https://virendrakulkarni-design.github.io/Wise-CyberSecurity/#breakit) |
| 10 | Threat Model & CBOM Auditor | [#threat](https://virendrakulkarni-design.github.io/Wise-CyberSecurity/#threat) |
| 11 | Post-Quantum Cryptography (PQC) | [#pqc](https://virendrakulkarni-design.github.io/Wise-CyberSecurity/#pqc) |
| 12 | 2025–2026 Attacks & Hall of Shame | [#news](https://virendrakulkarni-design.github.io/Wise-CyberSecurity/#news) |
| 13 | 8-Question PR Review Bug Hunt Quiz | [#quiz](https://virendrakulkarni-design.github.io/Wise-CyberSecurity/#quiz) |
| 14 | Searchable Glossary, A–Z & Anki Export | [#glossary](https://virendrakulkarni-design.github.io/Wise-CyberSecurity/#glossary) |
| 15 | Free Security Toolbelt & 7 Certification Prep Kits | [#tools](https://virendrakulkarni-design.github.io/Wise-CyberSecurity/#tools) |

---

## What CI Verifies

Every push to `main` runs [.github/workflows/verify-snippets.yml](.github/workflows/verify-snippets.yml):
1. **5-Language Syntax & Compilation:** `node --check` (Node.js), `py_compile` (Python), `gofmt` (Go), `javac` against JDK crypto APIs + JWT/Argon2 stubs (Java), and `dotnet build` against .NET 8 BCL + JWT/Argon2 stubs (C#).
2. **Security-Logic Assertions:** Line-level checks that constant-time comparison results are inspected, `TokenValidationParameters` invokes `ValidateToken` with `ValidIssuer`, and `SSLParameters`/`SslClientAuthenticationOptions` are wired to `HttpClient`.
3. **Runtime Crypto Invariants & Semgrep CLI:** Executes real Node.js `node:crypto` and Python `hmac`/`hashlib` tests (AES-GCM round-trip, 1-bit tamper rejection, nonce-reuse XOR leak, and constant-time HMAC) and runs `semgrep --validate` + `semgrep --test` against `rules/tests/`.

---

## Contributing & Security

- **License:** MIT — see [LICENSE](LICENSE).
- **Security & Lab Bugs:** See [SECURITY.md](SECURITY.md) or open an issue via our [Issue Templates](.github/ISSUE_TEMPLATE).
- **Contributions:** See [CONTRIBUTING.md](CONTRIBUTING.md) for how to add new language snippets, quiz questions, or translations.

If this helped you ship safer code, **please give the repository a ⭐ star** and share it with your team!
