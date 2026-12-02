// 23 December 2026, 00:00 Australia/Brisbane (UTC+10; no daylight saving).
export const CHRISTMAS_CLOSES_AT = Date.parse("2026-12-23T00:00:00+10:00");

// Set true and deploy once the 25th fully paid package is confirmed in the
// existing booking records. This is an owner-managed status, not a live counter.
export const CHRISTMAS_SOLD_OUT = false;
export const CHRISTMAS_PATH = "/christmas-double-clean-terms";
export const CHRISTMAS_ENQUIRY = "/contact?promotion=christmas-double-clean#quote";
export const CHRISTMAS_MESSAGE = "I'm interested in the Christmas Double-Clean Deal. Please confirm my driveway's eligibility, package availability and December booking before payment.";

export function isChristmasClosed(now: number, soldOut = CHRISTMAS_SOLD_OUT) {
  return soldOut || now >= CHRISTMAS_CLOSES_AT;
}

export const CHRISTMAS_PACKAGES = [
  { name: "Single Driveway", first: 16900, second: 8450, total: 25350, saving: 8450 },
  { name: "Double Driveway", first: 24900, second: 12450, total: 37350, saving: 12450 },
] as const;

export function dollars(cents: number) {
  return new Intl.NumberFormat("en-AU", { style: "currency", currency: "AUD" }).format(cents / 100);
}

export function christmasDescription(closed: boolean) {
  return closed
    ? "The 2026 Christmas Double-Clean Deal has ended. View package terms, December 2026 and November–December 2027 service dates, and contact No Pressure."
    : "50% off your second driveway clean. Two cleans paid upfront: Single $253.50 or Double $373.50 AUD. First 25 paid packages; closes 22 December 2026 unless sold out earlier. Terms apply.";
}
