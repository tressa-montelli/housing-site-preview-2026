# Proposed production launch plan

The GitHub preview keeps its HTTPS URL, both noindex tags and the preview footer. No production canonical URLs, sitemap, DNS entries or custom domain are activated.

## Before a production switch

1. Resolve the payment, mailing list and audio items in the [Phase 6 audit](phase-6-content-audit.md). Confirm document currency, donor cutoff, image credits/permissions and the official production host and hostname.
2. Preserve and back up the current GoDaddy site. Choose hosting that can serve the pages and issue HTTP 301 redirects. Standard GitHub Pages from a static branch does not provide configurable per-path server redirects. Use host or edge redirects, or keep old routes on the current host until the migration is ready. HTML redirect pages are a fallback and do not return 301.
3. Verify HTTPS and preferred hostname, including the apex/www redirect. Configure DNS only with separate authorization and retain a rollback path.
4. On the production copy, use the existing page titles and descriptions as the starting point. Review each for uniqueness. Add absolute self-canonicals, Open Graph title/description/URL and a rights-cleared social image with alt text. Use the final HTTPS domain only.
5. Generate a sitemap of canonical public HTML URLs after routing is settled. Exclude staging copies and PDFs unless deliberately indexed. Remove the preview protections from production only after approval, then verify HTTP status, headers and indexing directives. Keep the preview noindex tags and label.
6. Recheck donation landing pages, subscribe confirmation with an authorized test address, downloadable forms, document links, and redirects after the switch.

## Proposed redirects

Destinations are paths on the eventual production host, subject to its routing conventions. Percent-encoded and decoded path variants should be tested.

| Original path | Proposed destination |
| --- | --- |
| `/` | `/` |
| `/home-1` | `/news.html` (verify whether to retain an old homepage alias) |
| `/our-directors-%26-officers` | `/about.html#leadership` |
| `/our-history-1` | `/about.html#our-history` |
| `/our-finances-%26-operations`, `/our-irs-tax-exemption`, `/our-licenses` | `/organizational-documents.html` |
| `/91%2C-93%2C-95-north-main-st` | `/project-north-main-rentals.html` |
| `/99-north-main-st` | `/project-99-north-main.html` |
| `/160-silver-lake-shores-rd` | `/project-silver-lake-shores.html` |
| `/our-newsletters`, `/our-press-releases`, `/stories-about-us` | `/news.html` |
| `/sharon-housing-plan`, `/video`, `/audio` | `/housing-in-sharon.html#educational-resources` |
| `/contact-us` | `/get-involved.html#contact` |
| `/apply-for-housing`, legacy `/apply-for-vacancies` | `/apply-for-housing.html` |
| `/donate` | `/donate.html` |
| `/subscribe` | Retain the working route until the existing-list replacement is confirmed. |

Third-party CDN document links are outside the production hostname’s redirect control. Preserve local copies where rights allow and update internal links before switching.
