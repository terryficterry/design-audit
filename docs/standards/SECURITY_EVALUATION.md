# Security Evaluation

> Status: Draft
> Owner: Chris Stump
> Last updated: 2026-03-18
> Source: VP Engineering prototype-claude.md, Productionization guide

## Purpose

Define security evaluation standards for prototypes and production features. Airspace handles sensitive data — PHI (healthcare shipments), PII (customer/driver info), API credentials, and real-time location data. Security is non-negotiable at every phase, though the depth of review scales with the phase.

---

## Security by Phase

### Phase 1: Rapid Prototyping

During prototyping, the risk surface is small (frontend-only, mock data), but bad habits here carry into production. Follow these rules from day one:

**Always:**
- Store all tokens and API keys in `.env.local` (gitignored) — never in source code
- Use the demo environment (`demo.airspace.com`) for API calls — never production
- Do not embed production database credentials, SSH keys, or internal service URLs
- Do not store or log any real PII, PHI, or patient data — use mock data from `docs/prompts/DATA_MODELS.md`
- Do not create backend API routes that accept user input without validation
- Pin dependency versions in `package.json`

**Before committing:**
- Verify `.env.local` is in `.gitignore`
- Check that no tokens or keys appear in any committed file

### Phase 2: Pre-Deploy (Before Pushing to Vercel)

Before a prototype becomes publicly accessible, run the security review:

```
/security-review
```

This is a Claude Code skill that scans for:
- Hardcoded secrets, API keys, or tokens in source code
- Exposed environment variables in client-side bundles
- Unsafe patterns (XSS vectors, innerHTML usage, unvalidated user input)
- Dependency vulnerabilities

**Do not deploy until the security review passes.** If it flags issues, fix them before pushing.

> **Note:** `/security-review` is a Claude Code skill that may require specific configuration (oh-my-claudecode). If it's not available, use the manual checklist below as your security review.

**Checklist before deploy:**
- [ ] Security review passes (via `/security-review` or manual checklist below)
- [ ] No secrets or API keys in source code (grep for common patterns: `token`, `key`, `secret`, `password`)
- [ ] `.env.local` is gitignored and not committed
- [ ] All API calls use the demo environment, not production
- [ ] No real customer/patient data in mock data files
- [ ] `npm audit` shows no critical vulnerabilities

### Phase 3: Productionization

When a validated prototype is being built for production, the full security standard applies. See `PRODUCTIONIZATION.md` for the complete engineering security requirements. Key additions at this phase:

**API Security:**
- Rate limiting on all endpoints: **Rack::Attack** (Rails) or **express-rate-limit** (Node)
  - Write endpoints: 100 requests/hour
  - Read endpoints: 500 requests/hour
  - Limits configurable via environment variables
- JWT for API authentication
- Explicit cache-control headers (`no-cache, no-store`) on authenticated responses
- Generic error messages to consumers — never expose stack traces, internal class names, or database details
- Full error details logged server-side only, using structured logging

**Data Protection:**
- No PII or PHI in logs
- CSRF protection for all browser-facing endpoints
- `:null_session` for API endpoints using token authentication (not cookies)
- If production data is needed for testing, create a sanitized seed dataset or use public APIs

**Dependency Security:**
- Pin all gem and npm dependency versions
- `bundle audit` and `npm audit` in CI pipeline
- Do not ignore or suppress security warnings without documenting the reason and a remediation timeline

**Production System Access:**
- All interaction with production data or services must go through published, versioned public APIs
- Never embed production database credentials or internal service URLs in prototype or feature repositories

**After Every Change (Production):**
- Run the full test suite
- Run `/security-review`
- Both must pass before merging

---

## Healthcare-Specific Considerations

Airspace handles healthcare logistics (organs, specimens, surgical kits). Be aware of:

- **PHI (Protected Health Information):** Patient names, medical record numbers, or anything that could identify a patient must never appear in prototypes, mock data, or logs. Use fictional hospital names and generic commodity descriptions.
- **Chain of custody:** Some shipments require documented handoff records. Prototype UIs that show chain-of-custody flows should use realistic but fictional data.
- **Temperature-sensitive shipments:** Mock data for temperature monitoring (2-8°C ranges) is fine, but never connect to real tracking devices (like Tive) from prototypes.

---

## Running `/security-review`

The `/security-review` skill is available in Claude Code. It performs a comprehensive scan of:

1. **Secrets detection** — API keys, tokens, passwords, connection strings in source code
2. **OWASP Top 10** — XSS, injection, insecure deserialization, broken auth patterns
3. **Dependency audit** — Known vulnerabilities in npm packages
4. **Unsafe patterns** — `dangerouslySetInnerHTML`, `eval()`, unvalidated redirects, unsanitized user input
5. **Configuration review** — CORS settings, CSP headers, exposed debug endpoints

**When to run it:**
- Before every Vercel deploy (prototypes)
- After every changeset (production code)
- When adding new dependencies
- When adding any form of user input handling

---

## References

- `docs/standards/PRODUCTIONIZATION.md` — Full production engineering standards
- VP Engineering `prototype-claude.md` — Source security requirements
- OWASP Top 10: https://owasp.org/www-project-top-ten/
