import { spawn } from "node:child_process";
import { once } from "node:events";
import assert from "node:assert/strict";
import sharp from "sharp";

// Run after npm run build. This child deliberately has no mail credentials.
const port = process.env.QUOTE_SMOKE_PORT || "3085";
const child = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "--hostname", "127.0.0.1", "--port", port], {
  env: { ...process.env, RESEND_API_KEY: "", QUOTE_TO_EMAIL: "", QUOTE_FROM_EMAIL: "" },
  stdio: ["ignore", "pipe", "pipe"],
});
try {
  await new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error("Test server did not become ready")), 10_000);
    child.stdout.on("data", (chunk) => { if (String(chunk).includes("Ready")) { clearTimeout(timer); resolve(); } });
    child.on("error", (error) => { clearTimeout(timer); reject(error); });
    child.on("exit", (code) => { clearTimeout(timer); if (code) reject(new Error(`Test server exited ${code}`)); });
  });
  const base = `http://127.0.0.1:${port}`;
  const body = { name: "Local QA only", phone: "0400000000", email: "qa@example.com", suburb: "Gold Coast", service: "Driveway Pressure Cleaning", message: "Local HTTP test only.", submissionId: crypto.randomUUID(), website: "" };
  async function post(payload, extra = {}, raw = false) {
    return fetch(`${base}/api/quote`, { method: "POST", headers: { "content-type": "application/json", origin: base, "x-vercel-forwarded-for": "192.0.2.1", ...extra }, body: raw ? payload : JSON.stringify(payload) });
  }
  const home = await fetch(base);
  assert.equal(home.status, 200);
  const homeHtml = await home.text();
  assert.equal((homeHtml.match(/<h1(?:\s|>)/g) || []).length, 1);
  for (const id of ["quote", "services", "work", "qf-name", "qf-service", "qf-photos"]) assert.ok(homeHtml.includes(`id="${id}"`));
  assert.ok(homeHtml.includes('href="#quote"'));
  assert.ok(homeHtml.includes('href="/review"'));
  const contact = await fetch(`${base}/contact`);
  assert.equal(contact.status, 200);
  const html = (await contact.text()).toLowerCase();
  for (const id of ["qf-name", "qf-phone", "qf-email", "qf-suburb", "qf-service", "qf-message", "qf-photos"]) assert.ok(html.includes(`id="${id}"`));
  assert.ok(html.includes('type="file"'));
  assert.ok(html.includes("photos are not published"));
  assert.ok(html.includes('autocomplete="tel"'));
  assert.ok(html.includes('maxlength="4000"'));
  assert.equal((await fetch(`${base}/gallery`)).status, 200);
  const promotion = await fetch(`${base}/christmas-double-clean-terms`);
  assert.equal(promotion.status, 200);
  const promotionHtml = await promotion.text();
  assert.equal((promotionHtml.match(/<h1(?:\s|>)/g) || []).length, 1);
  assert.ok(promotionHtml.includes('href="https://nopressure.au/christmas-double-clean-terms"'));
  assert.ok(html.includes('href="/christmas-double-clean-terms"'));
  for (const amount of ["169.00", "249.00", "84.50", "124.50"]) assert.ok(promotionHtml.includes(amount));
  for (const oldClaim of ["253.50", "373.50", "Two cleans paid upfront", "two cleans paid upfront", "Two professional driveway cleans, paid upfront", "Two cleans. One upfront payment."]) assert.ok(!promotionHtml.includes(oldClaim), oldClaim);
  for (const currentCondition of ["Only the first clean is paid upfront", "within six months", "deadline to book, not a deadline to complete", "15 June 2027", "30 June 2027", "Long or oversized driveways", "half the confirmed first-clean driveway", "same agreed driveway area"]) assert.ok(promotionHtml.includes(currentCondition), currentCondition);
  assert.ok(promotionHtml.includes('href="/christmas-double-clean-terms/original-prepaid-terms"'));
  const original = await fetch(`${base}/christmas-double-clean-terms/original-prepaid-terms`);
  assert.equal(original.status, 200);
  const originalHtml = await original.text();
  assert.ok(originalHtml.includes("no longer available for new purchases"));
  assert.ok(originalHtml.includes("253.50"));
  assert.ok(originalHtml.includes("373.50"));
  assert.ok(originalHtml.includes("1 November and 31 December 2027"));
  assert.ok(originalHtml.includes('content="noindex, follow"'));
  assert.ok(!originalHtml.includes("Secure Your Christmas Deal"));
  for (let term = 1; term <= 11; term++) assert.ok(originalHtml.includes(`id="original-term-${term}"`));
  for (let term = 1; term <= 11; term++) assert.ok(promotionHtml.includes(`id="term-${term}"`));
  assert.ok(promotionHtml.includes('href="tel:0411076785"'));
  assert.ok(promotionHtml.includes('href="mailto:hi@nopressure.au"'));
  assert.ok(!promotion.headers.get("cache-control")?.includes("s-maxage"));
  const og = await fetch(`${base}/christmas-double-clean-terms/opengraph-image`);
  assert.equal(og.status, 200);
  assert.ok(og.headers.get("content-type")?.includes("image/png"));
  const ogImage = await sharp(Buffer.from(await og.arrayBuffer())).metadata();
  assert.equal(ogImage.width, 1200);
  assert.equal(ogImage.height, 630);
  const christmasContact = await fetch(`${base}/contact?promotion=christmas-double-clean`);
  assert.equal(christmasContact.status, 200);
  const contactPromotionHtml = await christmasContact.text();
  const campaignOpen = Date.now() < Date.parse("2026-12-23T00:00:00+10:00");
  if (campaignOpen) {
    assert.ok(promotionHtml.includes('href="/contact?promotion=christmas-double-clean#quote"'));
    assert.ok(contactPromotionHtml.includes("Please confirm my driveway"));
  } else {
    assert.ok(promotionHtml.includes("This promotion has ended."));
    assert.ok(!promotionHtml.includes("Secure Your Christmas Deal"));
    assert.ok(!promotionHtml.includes("50% OFF YOUR SECOND CLEAN"));
    assert.ok(promotionHtml.includes("Promotion Ended |"));
    assert.ok(!contactPromotionHtml.includes("Please confirm my driveway"));
  }
  assert.ok(!html.includes("Please confirm my driveway"));
  const landing = await fetch(`${base}/driveway-cleaning-gold-coast?utm_source=google&utm_campaign=driveway-test`);
  assert.equal(landing.status, 200);
  const landingHtml = await landing.text();
  assert.equal((landingHtml.match(/<h1(?:\s|>)/g) || []).length, 1);
  assert.ok(landingHtml.includes('href="https://nopressure.au/driveway-cleaning-gold-coast"'));
  assert.ok(landingHtml.includes('id="quote"'));
  assert.ok(landingHtml.includes('href="#quote"'));
  assert.ok(!landingHtml.includes('href="/contact#quote"'));
  for (const id of ["qf-name", "qf-phone", "qf-email", "qf-suburb", "qf-service", "qf-message", "qf-photos"]) assert.ok(landingHtml.includes(`id="${id}"`));
  for (const stage of ["before", "after"]) {
    assert.ok(landingHtml.includes(`/images/exposed-aggregate-driveway-${stage}.jpg`));
    assert.equal((await fetch(`${base}/images/exposed-aggregate-driveway-${stage}-480.webp`)).status, 200);
  }
  assert.ok(html.includes('href="#quote"'));
  assert.ok(html.includes('id="quote"'));
  assert.equal((await fetch(`${base}/api/quote`)).status, 405);
  assert.equal((await post("{", {}, true)).status, 400);
  const unavailable = await post(body);
  assert.equal(unavailable.status, 503);
  assert.ok((await unavailable.json()).error.includes("0411 076 785"));
  assert.equal((await post({ ...body, website: "spam.example" })).status, 400);
  assert.equal((await post({ ...body, message: "x".repeat(20_000) })).status, 413);
  assert.equal((await post(body, { origin: "https://other.example" })).status, 403);
  assert.equal((await post(body, { "content-type": "text/plain" })).status, 415);
  const limited = await post(body);
  assert.equal(limited.status, 429);
  assert.ok(Number(limited.headers.get("retry-after")) > 0);
  const form = new FormData();
  for (const [key, value] of Object.entries(body)) form.append(key, value);
  const jpeg = await sharp({ create: { width: 20, height: 20, channels: 3, background: "#777" } }).jpeg().toBuffer();
  form.append("photos", new Blob([jpeg], { type: "image/jpeg" }), "test.jpg");
  const photoResponse = await fetch(`${base}/api/quote`, { method: "POST", headers: { origin: base, "x-vercel-forwarded-for": "192.0.2.2" }, body: form });
  assert.equal(photoResponse.status, 503);
  assert.ok((await photoResponse.json()).error.includes("temporarily unavailable"));
  form.set("photos", new Blob(["not an image"], { type: "image/jpeg" }), "fake.jpg");
  assert.equal((await fetch(`${base}/api/quote`, { method: "POST", headers: { origin: base, "x-vercel-forwarded-for": "192.0.2.3" }, body: form })).status, 400);
  console.log("HTTP checks passed: existing pages, Christmas terms/prices/contact links/footer/enquiry/metadata/OG image, driveway landing page/form/anchors/metadata/photos, optional upload controls, multipart validation, and API 405/400/503/413/403/415/429 responses. No real mail credentials loaded.");
} finally {
  if (child.exitCode === null && child.signalCode === null) {
    const stopped = once(child, "exit");
    child.kill("SIGTERM");
    await stopped;
  }
}
