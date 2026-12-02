# Christmas Double-Clean Deal — owner review

Prepared 3 December 2026 (Australia/Brisbane). Draft commercial terms; no professional legal approval is claimed. Do not merge or release to production without the business owner's explicit approval.

## Confirmed project and scope

- Public website: `nopressurewash/nopressure-website`, based on main `d94cc6d378d79d8ecbdb77ca78cb234ae90e9c7e`. No Pressure Pro is untouched.
- Existing Vercel project: `nopressure-website`, `prj_wy5RGnM992JG6n6jruhmNeF4sWJR`, team `team_cdw36bUcQvxTSuGMdRDaBkNQ`. Confirmed by Vercel's GitHub deployment comment and successful commit status.
- Feature branch: `feature/christmas-double-clean-terms`. PR: https://github.com/nopressurewash/nopressure-website/pull/12.
- Route: `/christmas-double-clean-terms`. Existing shared shell, official logo, sans typography, black/gold/purple tokens and Button component. No new campaign banner or popup.
- Two upfront package cards, first/second-clean breakdown, savings basis, three steps and 11 visible terms. Existing footer gets one discreet link.
- Primary enquiry links use `/contact?promotion=christmas-double-clean#quote`; only this recognized, open promotion prefills an editable message. The same form, photo preparation, API, provider and validation remain in use. No new payment, booking or database system.
- Page and social image use request-time expiry. At `2026-12-22T14:00:00Z` (midnight starting 23 December in Brisbane), new purchase CTAs disappear, the ended notice appears, contact enquiries stop prefilling promotion interest and sharing metadata switches to ended wording. A tab already open also checks expiry. Terms remain accessible indefinitely.
- Earlier sell-out is explicitly owner-managed through `CHRISTMAS_SOLD_OUT` in `src/lib/christmas-promotion.ts`, based on actual fully paid bookings. No fabricated counter or timer. The page does not claim a verified number remains.

## Commercial decisions requiring approval before publication

1. **Cancellation/refund policy (term 9):** full refund before either clean; after a correctly completed first clean, refund the unused $84.50 single / $124.50 double second clean. No cancellation, rescheduling or transfer fees, and no retrospective discount clawback. This is a proposed voluntary change-of-mind policy, broader than the ACL minimum.
2. **Unused service window:** 31 December 2027 is the scheduled service-window end, not automatic loss of unused payment. Proposed remedy is an agreed alternative date or a refund for the unperformed clean. This creates an ongoing unused-payment obligation; confirm it is commercially acceptable. No indefinite service-date commitment is imposed.
3. **Transfers:** written agreement permits a new responsible person at the same property/area without a fee. Different properties require a separate agreement; unused-payment refunds remain available.
4. **Supply/capacity:** confirm capacity for up to 25 December 2026 first cleans and 25 November–December 2027 second cleans before taking payment, and the ability to honour refunds if supply becomes impossible. Record both obligations in existing booking records; arrange follow-up with customers well before the second service window ends.
5. **Price and eligibility:** confirm the advertised $253.50/$373.50 are the total prices for eligible agreed areas, inclusive of any applicable tax and unavoidable charges. Confirm that $169/$249 are genuine first-clean price bases supporting the saving. No 2027 future standard price is assumed. Assess and record the area and any separately agreed extras before payment; do not advertise the offer where customers cannot actually obtain it at the stated total.
6. **Package rather than gift voucher:** the draft concerns two identified services at one agreed property. That suggests an ordinary prepaid service booking, but this is an inference, not a settled legal classification. Before selling it as a gift, voucher, credit, redeemable code or transferable instrument, obtain advice on gift-card applicability and the proposed 2027 window. The discounted-voucher exception must not be assumed merely because the campaign is promotional. No hard forfeiture is implemented.

The campaign prices, 25-package cap, purchase close and service periods supplied by the owner are unchanged. The proposed refund, unused-payment and transfer promises above must be approved or revised before release. Marketing must state that two cleans are paid upfront; 50% is off the second clean, not the full package.

## ACL / ACCC review

Reviewed current ACCC guidance and the current Federal Register entry. This is a practical issue review, not advice from a qualified Australian lawyer.

| Issue | Guidance and draft treatment |
| --- | --- |
| Prepaid future services | [ACCC: services paid for but not supplied](https://www.accc.gov.au/consumers/buying-products-and-services/not-receiving-products-or-services-that-are-paid-for). A business must not accept payment when it knows or should know it cannot meet promised supply dates. Confirm capacity first; confirm dates/area in writing; notify delays and offer an alternative by agreement or an unused-service refund. |
| Consumer guarantees | [ACCC: repair, replace, refund, cancel](https://www.accc.gov.au/consumers/problem-with-a-product-or-service-you-bought/repair-replace-refund-cancel). Remedies depend on the failure; prepaid-service refunds can reflect work properly supplied. Terms 9–10 preserve statutory remedies, including remedies beyond the specified unused-payment refunds. No blanket non-refundable clause. The voluntary cancellation policy needs owner approval. |
| Discount claims | [ACCC: false or misleading claims](https://www.accc.gov.au/business/advertising-and-promotions/false-or-misleading-claims). Savings must be genuine; fine print cannot reverse the main offer. Show total upfront prices near the offer, explicit second-clean-only discount, exact price breakdown and stated comparison basis. Owner must substantiate the price basis and cap. |
| Full prices and extra costs | [ACCC: price displays](https://www.accc.gov.au/consumers/pricing/price-displays). Consumer-facing totals include applicable tax and unavoidable fees; total price must be sufficiently prominent. Cards prominently display both-clean totals. Eligibility and any extra work/cost must be settled before purchase. Owner confirms totals and inclusions. |
| Gift cards / vouchers | [ACCC: gift cards and discount vouchers](https://www.accc.gov.au/business/advertising-and-promotions/gift-cards-and-discount-vouchers) describes a general three-year minimum and exceptions including genuinely discounted gift cards, with clear expiry conditions and post-supply-fee restrictions. Whether this transaction is a gift card depends on its actual form and sale arrangements. Do not treat a label as an exemption; seek specific advice before voucher/gift sales or any hard expiry. |
| Legislation reference | [Competition and Consumer Act 2010, current text](https://www.legislation.gov.au/C2004A00109/latest/text), displayed compilation C2026C00486, 27 October 2026; Schedule 2 includes consumer guarantees, misleading conduct, pricing and gift-card provisions. Detailed application to a future voucher product remains unresolved and is not declared legally approved. |

## Verification

- Existing baseline: 44 tests passed; lint had six image warnings and no errors before this change.
- Current: 48 unit/integration tests passed, production build and TypeScript passed. No new lint errors or warnings; the same six image warnings remain. Existing Browserslist, npm proxy and Node module-type advisories were not changed.
- Production HTTP smoke passed: existing pages and enquiry/photo validation; promotional direct URL; all prices; single H1; 11 term sections; canonical and PNG sharing image (1200 × 630); existing phone/email destinations; footer link; promotion-specific prefill with ordinary contact form blank; no shared page cache that could freeze expiry.
- Separate production HTTP run at exact Brisbane expiry passed. Ended page retains terms and pricing reference; promotional purchase links and contact prefill disappear. Four unit tests additionally check boundary milliseconds, later access, early sold-out switch, exact calculations and ended description.
- Reproduce the exact-expiry HTTP check after building with `node tests/christmas-expiry-http.mjs`; its clock override lives only in a temporary test child and is removed afterwards.
- Chromium layout checks passed against local static snapshots rendered by the production build in 320, 390, 768 and 1280 pixel frames. No horizontal overflow; all official logo images loaded; terms text computed to 16px; all labelled sections resolved; cards stack on phones and use two columns at tablet/desktop sizes. The expired snapshot showed an ended notice and zero promotional purchase links.
- In those snapshots, the terms anchor cleared the sticky header, the mobile menu opened and closed with Escape, and the primary CTA reached the existing form with the editable Christmas message, driveway service and optional photo control. There were no application console errors observed; one cloud browser extension metadata error was unrelated to the site. These layout/interaction checks are not a claim of deployed Vercel, real Facebook/Instagram in-app-browser, or inbox testing.
- No real email, SMS or purchase was sent. Existing mail/analytics/advertising configuration was not altered. Inbox delivery is not newly claimed.
- Browser/deployed verification is pending preview access. Vercel GitHub reports **Ready**, but the preview redirects to Vercel sign-in and the current connector cannot access this project to generate a share link. Team authorization has been requested. Do not call the preview publicly verified until the actual page opens and responsive checks pass.
- Local preview tooling passes unsupported `--host` / `--strictPort` flags to the existing Next.js dev command. Application scripts were not altered to compensate. The supported static-preview mode served temporary production-rendered HTML/assets for independent layout QA; real server behaviour was tested through the production HTTP harness. The temporary snapshots are not committed or deployed.

## Release checkpoint

Production URL after explicit approval: https://nopressure.au/christmas-double-clean-terms.

No merge, production deployment, Google Ads or Meta campaign change is authorised by this review branch. Approval of visual design does not resolve the policy questions above by itself. The final handover must include a verified direct Vercel page link and disclose browser/in-app-browser evidence limits.
