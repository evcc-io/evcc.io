# Audit-Follow-ups (nicht in `feature/a11y-html-validity` behoben)

Befunde aus dem Prüfbericht vom 2026-12-11 (`pruefung-evcc.io-audit_20261211_170234_f4cb4636.html`,
Datei nicht im Repo), die bewusst **nicht** behoben wurden — teils wegen Scope, teils weil ein Fix
anderes kaputt machen würde.

## Out of Repo (brauchen DNS / Hosting-Konfiguration)

GitHub Pages kann keine eigenen HTTP-Header setzen; folgende Befunde sind extern/läuft über die
Domain-Voreinstellungen:

- **E-Mail**: fehlende/unklare SPF-, DKIM- und DMARC-Policies, MX-Einträge prüfen.
- **DNS**: DNSSEC aus, mehrere (teils verwaiste) CNAMEs für subdomains evcc.io.
- **TLS**: MTA-STS und TLS-RPT fehlen (bei Pages nur als TXT-Eintrag möglich, kein SMTP-Testbar).
- **Security-Header**: CSP, `X-Frame-Options`, `X-Content-Type-Options: nosniff` und
  `Referrer-Policy` — bei GitHub Pages nicht einstellbar; nötig wäre einen eigenen Server oder
  Edge-Proxy (z. B. Cloudflare).

## Behoben werden können, aber mit eigenem Ticket

### Horizontaler Scroll auf schmalen Viewports (~320 px)

Ursache lokalisiert: `.community-entry__imgs { width: 300px }` (`assets/css/main.css`) plus
fester `scrollBy = 330` in `assets/js/main.js`. Beides ist auf das Carousel-Layout ausgelegt;
responsives Umstellen (breite aus Container, Scroll-Distanz dynamisch) würde das Carousel-Verhalten
beeinträchtigen und braucht eigenes Testen/Messen. Nicht Teil der Kontrast-/Validitätsrunde.

### Fehlende `:focus-visible` Stile global

Es gibt aktuell keine expliziten Fokuskreise für Tastatur-Navigation (Browser-Default, aber uneinheitlich
über dunkles/helliges Theme hinweg). Kein Befund des Audits; als eigene Barrierefreiheits-Runde
vorgesehen.

## Bewusstdeferred (Token-Housekeeping)

- **Spacing-Tokens**: px/rem/em sind gemischt — ohne Token-Layer droht Layoutdrift; Separater Umbau.
- **Nah-verwandte Farben** `#0fdd42` / `#0fde41` (Header-SVG bzw. andere Vorkommen): nicht zusammengeführt,
  weil ein Merge sichtbare Mini-Differenzen erzeugen könnte — erst mit Design-Freigabe.

## Nur beobachten

- **itemprop-Metas** aus dem Prüfbericht: im Repo keine Quelle gefunden — stammen vermutlich aus einem
  älteren Build (CMS). Nicht hinterherjagen; nach Deploy neu audited werden.
- **Sprach-Mismatch-Dialog**: hat kein `role="dialog"`/`aria-live` und keinen Fokus-Trapping. Kleiner Bug
  außerhalb des auditierten Befundkatalogs; als A11y-Follow-up markiert (Datei:
  `assets/js/languageMismatch.js`).