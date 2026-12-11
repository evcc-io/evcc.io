# TODO — Audit follow-ups from the 2026-12-11 review report

Source: `pruefung-evcc.io-audit_20261211_170234_f4cb4636.html` (not in the repo).
The report lists **127 findings across 43 groups** (critical 60 / high 6 / medium 34 / low 27)
plus **44 review hints**. Status mapping:

- ✅ = fixed on `feature/a11y-html-validity` — takes effect only after merge + deploy.
- 🔧 = owner action required (DNS, email, hosting, legal) — not solvable from the repo.
- 📐 = repo work that deliberately needs its own ticket (scope decided in the audit follow-up doc).
- ✍️ = editorial decision of the site owner.
- 👁️ = manual testing/QA — cannot be automated.

Detailed rationale for what was deliberately deferred: [`docs/audit-followups.md`](docs/audit-followups.md).

## ✅ Fixed on the feature branch (deploy pending)

| Audit theme | Fix | Commit |
|---|---|---|
| Contrast "Sonnenanteil", charging power, telemetry values (2.18:1) | `--evcc-dark-yellow` #bbb400 → #757100 | `3727b8a` |
| Contrast fineprint/telemetry subtext (3.01:1) | `--evcc-gray` #93949e → #6b6c76 | `3727b8a` |
| Contrast language dialog "No thanks"/"Switch to English" (3.30:1) | Dialog accent #16a34a → #15803d (≈4.7:1) + `data-lang` rekey in JS | `b7dc4d5` |
| Theme switch as non-functional `<a href="#">` links (WCAG 2.4.4/4.1.2) | `<button type="button">` ×7 locales, CSS reset | `3727b8a`, `4100876` |
| "Link without destination" ×2 | gone via button conversion | `4100876` |
| Icon links without accessible names (GitHub, community caret) | `aria-label` + i18n keys ×7 | `9a45cc2`, `491049b` |
| Screenshots/media cards: empty alt, anchor without name (WCAG h30/1.1.1) | Alt fallbacks in `screenshot-entry.html` and `media-card.html` | `9a45cc2`, `491049b` |
| Region names for `<aside>` (info box, live telemetry, community pagination) | `aria-labelledby` / `aria-label` | `491049b` |
| Validity: duplicate charset meta, X-UA-Compatible, option+hreflang, object+loading, broken end tags (team), h2→h4 jump (step), invalid script type | all fixed | `b7dc4d5`, `491049b` |
| Form element without name: language `<select>` | added `name="language"` | `8e90fc6` |
| Missing `rel=noopener` on external targets | button-cta/youtube/header | `7fcd3ed` |
| security.txt missing | `static/.well-known/security.txt` | `7fcd3ed` |
| Impressum cited TMG (repealed 2024-05-14) | § 5 DDG; §§ 7–10 references removed | `7f50bdc` |
| itemprop metas ×3 | no source in the repo — old build; recheck after deploy | observe only |
| "blue" color reference | no more hits in CSS/JS — likely legacy | observe only |

## 🔧 Owner actions (DNS / email / hosting / legal) — not solvable from the repo

### Email DNS
- [ ] **SPF** missing → set a TXT record for the sending domain.
- [ ] **DMARC** missing → publish a DMARC policy (recommended: `p=quarantine`, later `reject`).
- [ ] **DKIM** key not found under standard selectors → set up with the email provider; check the selector (`default._domainkey` etc.).
- [ ] **MTA-STS** missing → TXT `_mta-sts.evcc.io` (on GitHub Pages only as a TXT record, no SMTP test possible).
- [ ] **TLS-RPT** missing → set a TLS-RPT TXT record.
- [ ] **MX at a US cloud provider** → weigh migration (DSGVO/GDPR decision) or accept it with documentation.

### Domain DNS
- [ ] **DNSSEC inactive** (no DS record) → enable key signing at the registrar; allow for Umbrella propagation delay.
- [ ] **Orphaned CNAMEs ×2** on subdomains → delete or point to valid targets.
- [ ] **CAA missing** (optional, hardening) → set a CAA record for allowed CAs.
- [ ] **RDAP unreachable** → ask the registrar/support; possibly fix the RDAP endpoint in the registrar profile.

### Hosting / HTTP
- [ ] **Security headers missing**: CSP, clickjacking protection (`X-Frame-Options`/CSP `frame-ancestors`), `nosniff`, `Referrer-Policy`, `Permissions-Policy` → GitHub Pages cannot set headers; requires a dedicated server or edge proxy (e.g. Cloudflare) in front of the domain.
- [ ] **CORS wildcard** on one API endpoint (`*`) → check whether intentional (publicly readable) or restrict — server-side, not in the repo.
- [ ] **Cache not reused** (resource fully transferred on repeat requests) → depends on `Cache-Control`/`ETag` of the host; controllable with an edge proxy.

### Legal
- [ ] Impressum content checked and TMG-free, but have the **completeness of mandatory disclosures** (e.g. phone obligation for this GbR, register entries) legally confirmed.
- [ ] Caution: the e-recht24 impressum generator still emits TMG text → when regenerating, do **not** blindly overwrite the DDG version.

## 📐 Repo work with its own ticket (rationale in the audit follow-up doc)

- [ ] **Horizontal scroll at ~320 px** (document width 331 px): cause `.community-entry__imgs {width:300px}` + fixed `scrollBy=330` (`main.css`/`main.js`); a responsive fix would break the carousel → needs its own testing/measuring.
- [ ] **Missing global `:focus-visible` styles**: no explicit focus rings for keyboard navigation, inconsistent across light/dark; own a11y sprint.
- [ ] **Language mismatch dialog** has no `role="dialog"`, no `aria-live`, no focus trapping (`assets/js/languageMismatch.js`) — found outside the finding catalog.
- [ ] **Skip link missing** (WCAG 2.4.1 Bypass Blocks): flagged as a hint in the audit, but relevant to AA criteria → decide + implement in `baseof.html`/CSS.
- [ ] **Spacing tokens**: px/rem/em mixed; without a token layer there is layout-drift risk.
- [ ] **Near-duplicate colors** #0fdd42/#0fde41: not consolidated (needs design sign-off).

## ✍️ Editorial decisions of the site owner

- [ ] Generic link texts on feature cards (`content/_index.*.md`): "Open Source", "§14a-ready", "Demo instance" — icon-supported but WCAG 2.4.4 critical; reword or document as acceptable.
- [ ] Long page titles: de-Home 64 characters, it-Home 71 (lint rule `long-title` deliberately disabled).
- [ ] Meta description of 176 characters on one page — shorten (SEO hint).

## 👁️ Manual QA (human testing, not automatable)

- [ ] Full keyboard run with focus order (audit aborted after 40 focused elements).
- [ ] Text scaling up to 200 % including complex layout at small breakpoints.
- [ ] CSS animations on flash effects / `prefers-reduced-motion` behaviour.
- [ ] Automatic updates: `/slack` redirects via meta-refresh are intentional — check screen reader/user behaviour.
- [ ] Language select with auto-switch via `onchange`: test keyboard operation and unexpected navigation.
- [ ] 3 text spots over background image/gradient were not automatically assessable (contrast) → check manually.
- [ ] Navigation consistency of the 83 links / recurring forms (audit hint 3.2.3).

## 🔁 After deploy

- [ ] Re-run the audit against the live site and compare with this report — all ✅ items must be visible in the live build.
- [ ] itemprop/legacy findings only disappear with the new deploy.