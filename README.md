# APS Group · Delhi NCR real estate

A responsive, static property collection and buyer guide for APS Group, powered by Lionvest Realty Pvt. Ltd. and Teravaas Realty.

## Local development

With Node 18+ and Python 3, run `npm run dev` and open http://localhost:4173. Rebuild after editing source. `npm run build` generates the nine current pages and hashed browser assets in `dist/`. `npm run preview` serves the existing build. Commit regenerated output alongside source changes.

## Add properties

Edit the trusted editorial data in `src/aps/collection.mjs`. Keep a stable, unique URL-safe `slug` on each new entry. Supply the existing required fields (name, type, image, alt, brief, story and features), and place the matching WebP in `public/images/`. The type currently supports Residential or Commercial. Omit unconfirmed details. Use plain text and HTML-escape special characters in editorial content.

| Optional field | Value |
| --- | --- |
| sample | Defaults to an illustrative concept. Set to false only for a confirmed listing. |
| price | Number in rupees. Properties without prices are excluded from capped budget searches. |
| locality, city | Searchable locality and city names. |
| configuration, carpetArea | Bedroom or office configuration and measured carpet area with unit. |
| possession, rera | Confirmed possession details and applicable project-phase registration number. |
| notes | Array of viewing notes, each a title and body pair. |

The static build generates detail URLs from the collection. The files under `src/routes/` are optional TanStack adapters for the existing routes. The runnable site has no framework dependency.

## Buyer experience

The search URL preserves filters and can be shared. Saved properties are stored on the current device. The buyer guide contains a monthly reducing-balance EMI estimate and links to NCR state RERA authorities. The property enquiry downloads a plain-text brief in the browser. It does not send contact details or create a sales lead.

Before a public sales launch, confirm listing details, imagery rights, business contact channels and applicable disclosures with the operator. To enable email enquiries, set `advisoryEmail` in `src/aps/pages.mjs` to the verified inbox and rebuild. The form then prepares an email in the visitor’s mail app for review and sending. The existing private Site configuration is in `.openai/hosting.json`; deployment is separate from building the GitHub branch.
