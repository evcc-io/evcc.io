# Audit follow-ups (not fixed on `feature/a11y-html-validity`)

Findings from the 2026-12-11 review report (`pruefung-evcc.io-audit_20261211_170234_f4cb4636.html`,
file not in the repo) that were deliberately **not** fixed — partly due to scope, partly because a fix
would break something else.

## Out of repo (need DNS / hosting configuration)

GitHub Pages cannot set custom HTTP headers; the following findings are external / live via the domain's
default settings:

- **Email**: missing/unclear SPF, DKIM and DMARC policies; check MX entries.
- **DNS**: DNSSEC off; several (partly orphaned) CNAMEs for evcc.io subdomains.
- **TLS**: MTA-STS and TLS-RPT missing (on Pages only possible as TXT records, no SMTP test).
- **Security headers**: CSP, `X-Frame-Options`, `X-Content-Type-Options: nosniff` and
  `Referrer-Policy` — not configurable on GitHub Pages; a dedicated server or edge proxy
  (e.g. Cloudflare) would be needed.

## Fixable, but with their own ticket

### Horizontal scroll on narrow viewports (~320 px)

Cause located: `.community-entry__imgs { width: 300px }` (`assets/css/main.css`) plus a fixed
`scrollBy = 330` in `assets/js/main.js`. Both are tailored to the carousel layout;
making them responsive (width from container, dynamic scroll distance) would affect carousel behaviour
and needs its own testing/measuring. Not part of the contrast/validity round.

### Missing global `:focus-visible` styles

There are currently no explicit focus rings for keyboard navigation (browser default, but inconsistent
across dark/light themes). Not an audit finding; planned as a separate accessibility round.

## Deliberately deferred (token housekeeping)

- **Spacing tokens**: px/rem/em mixed — without a token layer there is layout-drift risk; separate rebuild.
- **Near-duplicate colors** `#0fdd42` / `#0fde41` (header SVG and other occurrences): not merged, because
  a merge could produce visible minor differences — needs design sign-off first.

## Observe only

- **itemprop metas** from the review report: no source found in the repo — likely from an older build
  (CMS). Don't chase them; re-audit after deploy.
- **Language mismatch dialog**: has no `role="dialog"`/`aria-live` and no focus trapping. Small bug
  outside the audited finding catalog; marked as an a11y follow-up (file:
  `assets/js/languageMismatch.js`).