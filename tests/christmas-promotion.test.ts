import assert from "node:assert/strict";
import test from "node:test";
import { CHRISTMAS_CLOSES_AT, CHRISTMAS_PACKAGES, christmasDescription, isChristmasClosed } from "../src/lib/christmas-promotion.ts";

test("Christmas promotion ends at midnight after 22 December in Brisbane", () => {
  assert.equal(new Date(CHRISTMAS_CLOSES_AT).toISOString(), "2026-12-22T14:00:00.000Z");
  assert.equal(isChristmasClosed(Date.parse("2026-12-22T23:59:59.999+10:00")), false);
  assert.equal(isChristmasClosed(Date.parse("2026-12-23T00:00:00+10:00")), true);
  assert.equal(isChristmasClosed(Date.parse("2027-11-01T00:00:00+10:00")), true);
});

test("confirmed sell-out can close new enquiries early without a counter", () => {
  assert.equal(isChristmasClosed(Date.parse("2026-12-10T12:00:00+10:00"), true), true);
});

test("starting first-clean and optional second-clean prices are exactly half", () => {
  assert.deepEqual(CHRISTMAS_PACKAGES.map(({ first, second }) => [first, second]), [[16900, 8450], [24900, 12450]]);
  for (const pack of CHRISTMAS_PACKAGES) {
    assert.equal(pack.first / 2, pack.second);
  }
});

test("expired social descriptions stop encouraging promotional purchases", () => {
  assert.match(christmasDescription(false), /First 25 qualifying paid bookings/);
  assert.match(christmasDescription(false), /within six months/);
  assert.match(christmasDescription(true), /has ended/);
  assert.match(christmasDescription(true), /Existing customers can still book/);
  assert.doesNotMatch(christmasDescription(true), /50% off|First 25/);
});
