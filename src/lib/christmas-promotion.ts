// 23 December 2026, 00:00 Australia/Brisbane (UTC+10; no daylight saving).
export const CHRISTMAS_CLOSES_AT = Date.parse("2026-12-23T00:00:00+10:00");

// Set true and deploy once the 25th qualifying paid first-clean booking is confirmed in the
// existing booking records. This is an owner-managed status, not a live counter.
export const CHRISTMAS_SOLD_OUT = false;
export const CHRISTMAS_PATH = "/christmas-double-clean-terms";
export const CHRISTMAS_ENQUIRY = "/contact?promotion=christmas-double-clean#quote";
export const CHRISTMAS_MESSAGE = "I'm interested in the Christmas Double-Clean Deal. Please confirm my driveway's eligibility, agreed cleaning area, first-clean price and December availability before payment. I'd like to book my second clean within six months of my first clean for 50% of the agreed first-clean driveway price.";

export function isChristmasClosed(now: number, soldOut = CHRISTMAS_SOLD_OUT) {
  return soldOut || now >= CHRISTMAS_CLOSES_AT;
}

export const CHRISTMAS_PACKAGES = [
  { name: "Single Driveway", first: 16900, second: 8450 },
  { name: "Double Driveway", first: 24900, second: 12450 },
] as const;

export function dollars(cents: number) {
  return new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" }).format(cents / 100);
}

export function christmasDescription(closed: boolean) {
  return closed
    ? "The 2026 Christmas promotion has ended for new promotional bookings. Existing customers can still book their second clean within six months of their first clean under the agreed terms."
    : "First driveway clean from $169 single / $249 double AUD. Book the second within six months of the first for half the agreed driveway-cleaning price. Pay separately. First 25 qualifying paid bookings; closes 22 December 2026 unless filled earlier. Size and terms apply.";
}
