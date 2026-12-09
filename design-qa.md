# Homepage redesign review

final result: blocked

The desktop design and interactions have been reviewed in the rendered Vercel preview. Mobile browser verification remains blocked by the execution environment; keep PR #17 in draft until the mobile layout is inspected on a real phone or an available browser at phone width. Nothing has been merged to main by this work.

## Visual target and implementation

- Source: https://no-pressure-exterior.pages.dev/#top and the supplied `1000007864.mp4` mobile recording.
- Implementation: https://nopressure-website-git-feature-41ea98-nopressurewashs-projects.vercel.app/
- Desktop evidence: `/tmp/np-design-evidence/source-desktop.png`, `home-desktop.png`, `quote-desktop.png`, and `desktop-comparison.png` in the cloud browser's temporary filesystem.
- Desktop CSS viewport observed: 1363px wide, with 1348px content width excluding the scrollbar. Screenshots were captured from the same browser surface and combined into one comparison image; no device frame was involved. The combined image was scaled to 2000px wide for inspection.
- State: homepage opening, explicit before/after states, service-selected enquiry, Christmas package and extras selected, repeated package changes, and form focus.
- Mobile source pixels: 1080 × 2400, including Android/browser chrome. This is reference material, not an implementation screenshot or a matching-density mobile comparison.
- Mobile implementation screenshot: unavailable. The separate browser check was authorised by the owner, but the installed Chromium launcher points to a missing binary. The official Playwright browser download was denied with HTTP 403. No viewport or mobile-pass claim is made.

## Findings and changes

- [Resolved P2] The existing navbar icon has a dark square backing that stood out against the new white header. The final CSS clips the actual supplied icon to a circle. Recheck on the final deployment.
- [Resolved P2] Service/offer buttons originally scrolled to the quote section heading, which precedes the form on narrow layouts. They now target the form itself, with sticky-header clearance and focus on the name field. Desktop selection and focus were verified; mobile scroll/keyboard behaviour still needs visual confirmation.
- [Resolved P2] The shared image helper initially supplied square intrinsic dimensions for the portrait concrete photos. It now uses the original dimensions to reserve the correct space.
- [Blocker] No valid mobile implementation capture exists. Mobile overflow, navigation, image switching, uploads and submission feedback cannot be marked as passed.

## Required visual surfaces

- Typography: the reference's sans-serif headings and italic serif emphasis are reflected using existing system fonts and Georgia. The No Pressure headline and original business wording are intentional adaptations. Desktop wrapping and hierarchy were inspected.
- Layout: split photograph/paper hero, roomy light sections, service cards, gold seasonal offer, original job pairs, review invitation and embedded form. The layout uses the selected reference while keeping existing detailed service and gallery destinations.
- Colours: white and warm paper for reading surfaces; charcoal, existing gold and purple for the brand and controls. Form fields and feedback receive a scoped light appearance; existing dark contact/landing forms retain their appearance.
- Images: the original No Pressure photos and supplied brand assets are used. Before/after photographs disclose the different camera positions. No generated replacement job photography or fabricated reviews.
- Copy: existing confirmed prices and promotion terms drive the offer. Six months is the booking deadline; the appointment may be later. Extras are quoted separately, with no unlimited-area promise.

## Browser interaction checks completed

1. Before/after buttons update the selected state and image source.
2. “Quote my paths” selects “Footpaths & Walkways” and focuses the name field.
3. Double driveway pricing changes to $249.00 / $124.50.
4. Selected Patio extras and package choice reach the existing enquiry form.
5. User-entered job details remain when selecting an offer.
6. Changing back to Single replaces the previous generated offer message rather than duplicating it.
7. Phone, Messenger, Google review and detail-page destinations are present.
8. Browser error logs were checked: errors observed belonged to the browser extension metadata bridge, not the site application.

## Automated validation

- Production build: passed, including the final interaction, logo, dimension and copy adjustments.
- TypeScript and lint: passed (four existing image-element warnings; no lint errors).
- Existing unit tests: 48 passed.
- HTTP smoke tests: passed. Corrected a stale test expectation for the exposed-aggregate photos already used on the driveway landing page; added homepage form/anchor/review checks.
- Enquiry tests use local/no-mail configuration. No real customer enquiry or email was sent. Live inbox delivery is not claimed.
- Separate mobile browser: blocked before page navigation. A pending script is temporary and not shipped as a passing test.

## Remaining owner review

- Open the preview on a phone and inspect the header at narrow width, hero wrapping, service cards, offer selector, original photos and quote form.
- Check the mobile menu opens/closes and that a service button brings the form into view above the keyboard.
- Confirm photo selection/removal and readable success/error feedback using a test setup before production merge.
- Review the light design and seasonal offer presentation. Merge only after approval.

## Gallery and comparison follow-up — 9 December 2026

The gallery now shares the homepage's white/paper/charcoal/purple treatment and matching light header. Its quote buttons return to the homepage form. The homepage real-work section and both gallery jobs show the after photograph by default, with a native range slider revealing the before photograph. The original photographs are unchanged; the note explicitly discloses their different camera positions and imperfect alignment. Full-size originals open in a native dialog on the current page.

Verified against the rendered Vercel preview at commit `f74052e8ed29a1bf825b86da4d07f823c959e558`:

- Gallery matches the homepage colours and header.
- Initial slider value is 0 (after photo only).
- Pointer dragging moved the gallery slider from 0 to 62 and visibly revealed the before layer.
- End sets 100 (before only); Home restores 0 (after only).
- Full after photo opens in the page, loads the original 1536px photograph, and allows switching to before.
- Escape closes the viewer and returns focus to the invoking photo button, with the same gallery URL.
- Homepage real-work section uses the same comparison component; “See all job photos” navigates to the new light gallery.
- No site application errors were observed in the browser logs.
- Lint, TypeScript, production build, and HTTP smoke checks pass. The four pre-existing image warnings remain.

The earlier automated mobile-browser blocker remains; no separate phone-width or touch-browser pass is claimed. PR #17 stays a draft for the owner's review. No merge to main was performed.

## Services and Contact follow-up — 9 December 2026

At the owner's request, Services and Contact now continue the same light visual treatment as the approved homepage/gallery direction. Services uses paper cards and a pale-purple process card. Contact uses the existing validated quote/photo form with its light appearance, plus matching direct-contact and next-step panels. The light header now covers the four main customer pages, with links to the detailed Services, gallery and Contact destinations. The contact-page quote button targets its local #quote anchor.

Verified in the rendered Vercel preview at commit `f6aaadede1449b227f9225907d5c0fe677a7e44d`, desktop viewport 1363 × 936 CSS px:

- Services and Contact were visually inspected and match the shared palette, typography, card radii and spacing. Each page now has a single h1.
- The Services process CTA navigates to `/contact#quote`; the form and direct-contact options remain visible in the light appearance.
- An empty form submission is blocked by browser validation and focuses the required Full Name field. No enquiry was sent.
- The service selector changes to Footpaths & Walkways and back to Driveway Pressure Cleaning.
- Contact-to-gallery-to-Contact navigation works. Gallery comparisons remain after-first (both native ranges at 0), with the matching light header.
- No horizontal overflow was observed at the desktop viewport. No site application errors were reported in the browser logs.
- Production build, TypeScript, lint (four existing image warnings, no errors), all 48 unit tests and HTTP smoke checks pass.
- HTTP checks retain the Christmas-prefilled Contact path, quote/photo validation and failure handling. The smoke assertion for Contact was updated to verify its local #quote link and destination.

The existing mobile verification limitation remains. The preview browser's zoom shortcut did not change the CSS viewport, and no separate phone-width/touch pass is claimed. A narrow-header CSS adjustment hides only the small brand descriptor below 360px, preserving the brand name and touch controls; it still needs the owner's phone inspection. Keep PR #17 unmerged pending review.
