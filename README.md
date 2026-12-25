# CreditAccess Life website

A static site: no build step. Open `index.html` in a browser.

- `index.html`: home page
- `about.html`: story, promoters, board, management, governance
- `disclosures.html`: public disclosures (tables and tabs)
- `member-portal.html`: member login prototype, sample data only
- `products.html`, `partner.html`, `knowledge.html`: content pages
- `contact.html`, `grievance.html`: forms that open the visitor's email app, no server needed
- `unclaimed-amount.html`: prototype, the search is not connected
- `privacy.html`, `terms.html`, `security.html`: layouts waiting for approved text
- `careers.html`: open positions and job descriptions
- `review/`: feedback response and sitemap, for reviewers only
- `assets/site.css`: shared styles. The font is set at the top, in `--font-heading` and `--font-body`.

## Publish with GitHub Pages
1. Create a repository and upload everything inside this folder to its root.
2. Open Settings, then Pages.
3. Choose "Deploy from a branch", pick `main` and `/ (root)`, and save.

## Before going live
- Delete the `review/` folder.
- Connect `member-portal.html` to the policy system, or remove its links.
- Add real links for the "Apply for this role" buttons in `careers.html`.
- Copy the `pdf` folder from the current website into this folder, keeping the same folder names. Then delete the line marked TEMPORARY in `assets/site.js`. Until then, PDFs open from the current website.
- Finish the items listed at the end of `review/sitemap.html`.
- Confirm the Olsen licence covers website use.
