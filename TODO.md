# TODO — Audit-Follow-ups zum Prüfbericht vom 2026-12-11

Quelle: `pruefung-evcc.io-audit_20261211_170234_f4cb4636.html` (nicht im Repo).
Der Bericht listet **127 Befund-Vorkommen in 43 Gruppen** (kritisch 60 / hoch 6 / mittel 34 /
niedrig 27) plus **44 Prüfhinweise**. Status-Zuordnung:

- ✅ = behoben auf `feature/a11y-html-validity` — wirkt erst nach Merge + Deploy.
- 🔧 = muss der Inhaber selbst machen (DNS, E-Mail, Hosting, juristisch).
- 📐 = Repo-Arbeit, die bewusst ein eigenes Ticket braucht (Scope-Entscheidung fällt im Audit-Follow-up-Dokument).
- ✍️ = redaktionelle Entscheidung des Inhabers.
- 👁️ = manuelles Test/Prüf-QA — kann nicht automatisiert werden.

Detail-Begründungen der bewusst Deferten: [`docs/audit-followups.md`](docs/audit-followups.md).

## ✅ Behoben auf dem Feature-Branch (Deploy ausstehend)

| Audit-Thema | Fix | Commit |
|---|---|---|
| Kontrast „Sonnenanteil", Ladeleistungen, telemetry-Werte (2,18:1) | `--evcc-dark-yellow` #bbb400 → #757100 | `3727b8a` |
| Kontrast Fineprint/Telemetry-Subtext (3,01:1) | `--evcc-gray` #93949e → #6b6c76 | `3727b8a` |
| Kontrast Sprach-Dialog „No thanks"/„Switch to English" (3,30:1) | Dialog-Akzent #16a34a → #15803d (≈4,7:1) + `data-lang`-Rekey in JS | `b7dc4d5` |
| Theme-Switch als unbedienstete `<a href="#">` Links (WCAG 2.4.4/4.1.2) | `<button type="button">` ×7 Locales, CSS-Reset | `3727b8a`, `4100876` |
| „Link ohne Ziel" ×2 | weggefallen durch Button-Umstellung | `4100876` |
| Icon-Links ohne zugänglichen Namen (GitHub, Community-Caret) | `aria-label` + i18n-Keys ×7 | `9a45cc2`, `491049b` |
| Screenshots/Media-Cards: leerer Alt, Anchor ohne Name (WCAG h30/1.1.1) | Alt-Fallbacks in `screenshot-entry.html` und `media-card.html` | `9a45cc2`, `491049b` |
| Regions-Namen für `<aside>` (Infobox, Live-Telemetry, Community-Pagination) | `aria-labelledby` / `aria-label` | `491049b` |
| Validität: doppeltes charset-Meta, X-UA-Compatible, option+hreflang, object+loading, kaputte End-Tags (team), h2→h4-Sprung (step), ungültiger script-type | alle gefixt | `b7dc4d5`, `491049b` |
| Formular-Element ohne name: `<select>` Sprache | `name="language"` ergänzt | *(dieser Commit)* |
| `rel=noopener` fehlend bei externen Zielen | button-cta/youtube/Header | `7fcd3ed` |
| security.txt fehlt | `static/.well-known/security.txt` | `7fcd3ed` |
| Impressum zitiert TMG (außer Kraft seit 2024-05-14) | § 5 DDG; §§ 7–10-Verweise entfernt | `7f50bdc` |
| itemprop-Metas ×3 | im Repo keine Quelle — alter Build; nach Deploy neu prüfen | nur beobachten |
| „Farbreferenz blue" | kein Treffer mehr in CSS/JS — vermutlich Altbau | nur beobachten |

## 🔧 Inhaber-Aktionen (DNS / E-Mail / Hosting / Recht) — repo-seitig nicht lösbare

### E-Mail-DNS
- [ ] **SPF** fehlt → TXT-Record für Absender-Domain setzen.
- [ ] **DMARC** fehlt → DMARC-Policy publizieren (empfohlen: `p=quarantine`, später `reject`).
- [ ] **DKIM**-Schlüssel unter Standard-Selektoren nicht gefunden → E-Mail-Anbieter einrichten; Selector prüfen (`default._domainkey` etc.).
- [ ] **MTA-STS** fehlt → TXT `_mta-sts.evcc.io` (bei GitHub Pages nur als TXT, kein SMTP-Testbar).
- [ ] **TLS-RPT** fehlt → TLS-RPT-TXT-Record setzen.
- [ ] **MX bei US-Cloud-Anbieter** → Migration abwägen (DSGVO-Prioritätsentscheidung) oder dokumentiert akzeptieren.

### Domain-DNS
- [ ] **DNSSEC** inaktiv (kein DS-Record) → beim Registrar mit Key-Signing aktivieren; Umbrella-Verzögerung einplanen.
- [ ] **Verwaiste CNAMEs ×2** auf Subdomains → löschen oder auf gültige Ziele zeigen.
- [ ] **CAA** fehlt (optional, Hardening) → CAA-Record für erlaubte CA setzen.
- [ ] **RDAP nicht erreichbar** → Registrar/Support fragen; evtl. RDAP-Endpoint im Registrar-Profil korrigieren.

### Hosting / HTTP
- [ ] **Security-Header fehlen**: CSP, Clickjacking-Schutz (`X-Frame-Options`/CSP `frame-ancestors`), `nosniff`, `Referrer-Policy`, `Permissions-Policy` → GitHub Pages kann keine Header; nötig: eigener Server oder Edge-Proxy (z. B. Cloudflare) vor die Domain.
- [ ] **CORS-Wildcard** auf einer API-Schnittstelle (`*`) → prüfen, ob Absicht (öffentlich lesbar) oder einschränken — serverseitig, nicht im Repo.
- [ ] **Cache wird nicht wiederverwendet** (Ressource bei Wiederholungsaufruf voll übertragen) → abhängig von `Cache-Control`/`ETag` des Hosts; mit Edge-Proxy steuerbar.

### Rechtlich
- [ ] Impressums-Inhalt geprüft und TMG-frei, aber **Pflichtangaben-Vollständigkeit** (z. B. Telefonpflicht für diese GbR, Registerangaben) juristisch bestätigen lassen.
- [ ] Vorsicht: der e-recht24-Impressum-Generator liefert weiterhin TMG-Texte → bei einem erneuten Generieren die DDG-Fassung **nicht** blind überschreiben.

## 📐 Repo-Arbeit mit eigenem Ticket (im Audit-Follow-up-Dokument begründet)

- [ ] **Horizontaler Scroll bei ~320 px** (Dokumentbreite 331 px): Ursache `.community-entry__imgs {width:300px}` + festes `scrollBy=330` (`main.css`/`main.js`); responsives Umstellen würde das Carousel beeinträchtigen → eigenes Testen/Messen.
- [ ] **Fehlende globale `:focus-visible`-Stile**: keine expliziten Fokuskreise für Tastatur-Navigation, uneinheitlich über Light/Dark; eigener A11y-Sprint.
- [ ] **Sprach-Mismatch-Dialog** hat kein `role="dialog"`, kein `aria-live`, keinen Fokus-Trapping (`assets/js/languageMismatch.js`) — außerhalb des Befundkatalogs gefunden.
- [ ] **Skip-Link fehlt** (WCAG 2.4.1 Bypass Blocks): im Audit als Hinweis markiert, aber AA-kriterienrelevant → Entscheidung + Umsetzung in `baseof.html`/CSS vorsehen.
- [ ] **Spacing-Tokens**: px/rem/em gemischt; ohne Token-Layer Layoutdrift-Risiko.
- [ ] **Nah-verwandte Farben** #0fdd42/#0fde41: nicht zusammengeführt (Design-Freigabe nötig).

## ✍️ Redaktionelle Entscheidungen des Inhabers

- [ ] Generische Linktexte auf Feature-Cards (`content/_index.*.md`): „Open Source", „§14a-ready", „Demo-Instanz ansehen" — ikonengestützt verständlich, aber WCAG 2.4.4 kritisch; umformulieren oder als vertretbar dokumentieren.
- [ ] Lange Seitentitel: de-Home 64 Zeichen, it-Home 71 (Lint-Regel `long-title` ist bewusst deaktiviert).
- [ ] Meta-Beschreibung 176 Zeichen auf einer Seite kürzen (SEO-Hinweis).

## 👁️ Manuelles QA (menschlicher Test, nicht automatisierbar)

- [ ] Kompletter Tastatur-Durchlauf mit Fokus-Reihenfolge (Audit brach nach 40 fokussierten Elementen ab).
- [ ] Textskalierung bis 200 % inkl. komplexem Layout bei kleinen Breakpoints.
- [ ] CSS-Animationen auf Blitzeffekte / `prefers-reduced-motion`-Verhalten.
- [ ] Automatische Aktualisierung: `/slack`-Redirects via meta-refresh sind Absicht — Screenreader-/Nutzer-Verhalten prüfen.
- [ ] Sprach-Select mit Auto-Wechsel per `onchange`: Tastaturbedienung und unexpected-Navigation testen.
- [ ] 3 Textstellen über Hintergrundbild/Verlauf waren nicht automatisch bewertbar (Kontrast) → manuell prüfen.
- [ ] Navigationskonsistenz der 83 Links / wiederkehrender Formulare (Audit-Hinweis 3.2.3).

## 🔁 Nach dem Deploy

- [ ] Audit erneut gegen die live-Site laufen und gegen diesen Bericht vergleichen — alle ✅-Punkte müssen im Live-Build sichtbar sein.
- [ ] itemprop/Altbau-Befunde verschwinden erst mit dem neuen Deploy.