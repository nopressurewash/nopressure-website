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

test("all package prices and savings match the agreed commercial offer", () => {
  assert.deepEqual(CHRISTMAS_PACKAGES.map(({ first, second, total, saving }) => [first, second, total, saving]), [[16900, 8450, 25350, 8450], [24900, 12450, 37350, 12450]]);
  for (const pack of CHRISTMAS_PACKAGES) {
    assert.equal(pack.first / 2, pack.second);
    assert.equal(pack.first + pack.second, pack.total);
    assert.equal(pack.first * 2 - pack.total, pack.saving);
  }
});

test("expired social descriptions stop encouraging promotional purchases", () => {
  assert.match(christmasDescription(false), /First 25 paid packages/);
  assert.match(christmasDescription(true), /has ended/);
  assert.doesNotMatch(christmasDescription(true), /50% off|First 25/);
});
