# APS Group · Delhi NCR developer projects

A private property-sales preview powered by Lionvest Realty Pvt. Ltd. and Teravaas Realty. To build, run `node scripts/preview.mjs` (or `npm run build` in the GitHub handoff). The static HTML, CSS and script in `dist/` have no runtime framework dependency.

## Replace preview cards with approved inventory

Edit `src/aps/collection.mjs`. Set `sample: false` only for projects APS is authorised to market. Use a stable lowercase URL slug (letters, digits and hyphens); include project name, developer, locality/sector, city, Residential or Commercial type, description and features. Put the licensed WebP in `public/images/` and set the image to its basename. Fill only confirmed fields: starting price as a number of rupees, configuration (e.g. 3 BHK), carpet area with units, stage (New launch, Under construction, Ready to move), possession and applicable project-phase RERA registration. Search matches project name, locality, developer and configuration. Budget and stage filters only appear when confirmed inventory supports them.

The enquiry captures the selected project in a local text download. It sends and stores nothing. Confirm the APS sales destination before enabling a real lead form. No seller logins, rent/resale workflows, saved-property widget or EMI calculator are part of this pass. The existing `/advisory/` URL remains available, and the buyer checklist keeps the RERA register links.
