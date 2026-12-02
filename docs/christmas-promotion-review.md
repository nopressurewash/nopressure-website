# Christmas Double-Clean Deal — revised offer review

Prepared 3 December 2026 (Australia/Brisbane). This branch replaces the prepaid two-clean offer for new bookings with a first-clean purchase and an optional return-clean discount. The owner expressly chose booking the second clean within six months, with completion permitted later by agreement. This is an operational and ACCC guidance review, not professional legal approval. Do not merge or publish without the owner's approval of the finished preview.

## Project and scope

- Public repository: `nopressurewash/nopressure-website`; based on main `38719be60ddbb08c900bd3ec59e5518544734ae9`, which merged the original promotion in PR #12.
- Feature branch: `feature/christmas-pay-per-clean`.
- Existing Vercel project: `nopressure-website`, `prj_wy5RGnM992JG6n6jruhmNeF4sWJR`, team `team_cdw36bUcQvxTSuGMdRDaBkNQ`. The signed-in Vercel project dashboard identifies this repository and production domain `nopressure.au`.
- Current route remains `/christmas-double-clean-terms`; existing footer link, shared header/footer, official logo, typography, black/gold/purple tokens and buttons are retained. No homepage, other service pricing, enquiry API, analytics, advertising, payment provider or booking database is changed.
- Hero, price cards, steps, terms, enquiry prefill and social metadata/image describe the same revised offer. The existing contact form remains the enquiry mechanism.

## Revised commercial terms for owner review

1. **Separate purchases:** only the first clean is paid upfront. The optional second clean is paid separately under arrangements confirmed at booking. No prepaid second-clean credit is sold and no obligation to buy the second clean is imposed.
2. **Booking deadline:** book the second clean within six calendar months of the actual completion date of the paid first clean. The second appointment may occur later on an agreed date. No new final service deadline has been invented. Deadline uses Brisbane time, the matching calendar date, or the final day of the month where necessary: 15 December 2026 -> 15 June 2027; 31 December 2026 -> 30 June 2027. A timely booking request is not disqualified solely by business response delays. Record the completion date, deadline, return price and agreed appointment in existing booking records.
3. **Driveway size — proposed choice awaiting owner review:** the owner raised unusually long single/double driveways. This review draft uses first-clean starting prices of **$169 single / $249 double**, with individual written quotes for long or oversized driveways before payment. No unsupported square-metre or length limit is invented. The quoted total must include applicable tax and unavoidable costs. The genuine starting prices must actually be available for suitable driveways; 'from' is not a licence to advertise an unattainable price.
4. **Discount scope:** the second clean is half the confirmed first-clean driveway pressure-cleaning price for the same agreed property and area, including individually quoted driveway work. At the starting prices, examples are $84.50 / $124.50. Separately itemised extra services do not qualify unless expressly included. The owner must ensure the return price is commercially viable when accepting the initial quote. No future standard price or price inflation is assumed.
5. **Campaign availability:** retain the 25-place cap, December 2026 first cleans and 22 December 2026 closing date. Places are secured through confirmed, fully paid qualifying first-clean bookings. Any original prepaid packages already sold count towards the same limit. Business records remain the source of truth. Set `CHRISTMAS_SOLD_OUT` and deploy when the actual cap is reached; there is no live remaining counter.
6. **Cancellations:** retain no automatic change-of-mind refunds, rescheduling first, no new fixed penalty or blanket forfeiture. Any retention is limited to properly supplied work and reasonable evidenced unavoidable cancellation losses, accounting for saved costs/replacement work and without double recovery. Retention remains fact-dependent. The unused optional discount has no cash value; deciding not to return does not itself refund a properly supplied first clean. Business inability to deliver a paid job and mandatory consumer remedies remain covered.
7. **Existing purchasers:** the entire original published numbered terms are preserved verbatim at `/christmas-double-clean-terms/original-prepaid-terms`, clearly labelled no longer available for new purchases and noindexed. The current page links to them. The revised offer does not retrospectively replace an existing agreement.
8. **Marketing still needs revision:** the previously approved external poster/caption describe both-clean upfront totals and a November–December 2027 return window. They must be updated to this offer before advertising. 'This Christmas. Next Christmas. Sorted.' no longer accurately conveys the current booking condition. This website task does not post or modify advertising.

## Current ACCC guidance reviewed

| Topic | Source and treatment |
| --- | --- |
| Discount conditions and expiry | [ACCC: gift cards and discount vouchers](https://www.accc.gov.au/consumers/advertising-and-promotions/gift-cards-and-discount-vouchers). Make conditions and restrictions clear. The draft states the six-month booking requirement prominently beside the offer and separates it from the later agreed appointment. No stored-value card or paid second-clean voucher is being sold; do not assume these terms cover a future gift-card product or a statutory exemption. |
| Genuine discount and starting prices | [ACCC: false or misleading claims](https://www.accc.gov.au/business/advertising-and-promotions/false-or-misleading-claims). State the comparison basis clearly; substantiate the first-clean price and real availability. Avoid representing the optional discount as a prepaid entitlement or discount off both services. |
| Full pricing and extras | [ACCC: price displays](https://www.accc.gov.au/business/pricing/price-displays). The final quote includes applicable tax and unavoidable charges; additional work requires agreement before purchase. Size qualifications are beside the prices as well as in terms 2, 5 and 6. |
| Consumer guarantees and refunds | [ACCC: repair, replace, refund, cancel](https://www.accc.gov.au/business/problem-with-a-product-or-service-you-sold/repair-replace-refund-cancel). No routine change-of-mind promise is added. Mandatory remedies cannot be made discretionary. Preserve a reasonable opportunity to rectify remediable minor service failures and legally available choices for major failures. |
| Cancellation fairness | [ACCC: contracts](https://www.accc.gov.au/business/selling-products-and-services/contracts). No automatic full retention, punitive cancellation fee or unilateral retrospective change. The selected proportionate retention policy is not a universal legal formula; seek advice before enforcing disputed deductions. |

## Verification

- Production build, separate TypeScript check and all 48 existing/revised unit and integration tests passed.
- Lint: zero errors; the same six pre-existing image-element warnings. Existing npm proxy, Node module-type and Browserslist advisories remain unchanged.
- Production HTTP smoke passed for the revised page, correct first/return prices, old upfront totals absent from current terms, six-month booking wording and date examples, size qualifications, all 11 terms, existing phone/email/quote links, footer, enquiry prefill, canonical and 1200 × 630 PNG sharing image. Existing public pages and enquiry/photo validation checks also passed without real mail credentials.
- Separate production HTTP run at the exact Brisbane expiry passed. New-enrolment CTAs and promotional form prefill disappear; existing customers' rolling booking rights and accessible terms remain.
- Original numbered terms were compared directly against main and are exactly unchanged. Their reference route returns 200, has all 11 sections, a noindex directive and no purchase CTA.
- Chromium layout QA passed on freshly captured production-rendered static snapshots at 320, 390, 768 and 1280 pixel widths: no horizontal overflow, all three official logo instances loaded, 16px terms text, one-column phone cards and two-column tablet/desktop cards. An expired 390px snapshot had zero promotional purchase links. The terms anchor was at 96px below a 73px header; mobile menu opened and closed with Escape.
- No application console errors observed in layout QA. A browser-extension metadata error is unrelated to the app. Static snapshots verify layout; deployed server behaviour is verified separately. No real Facebook/Instagram in-app-browser run, call, email, payment or inbox delivery is claimed.
- Live Vercel preview verification is recorded in the pull request and handover after the feature deployment is ready.

## Release checkpoint

Production URL after approval and merge: https://nopressure.au/christmas-double-clean-terms.

Only feature-branch commits, a pull request and preview deployment are authorised. Production remains unchanged until the owner approves and merges. The driveway pricing approach above is a visible commercial proposal for review, not a silent fixed-price change. Browser verification does not establish professional legal approval, real Facebook/Instagram in-app testing or new inbox delivery.
