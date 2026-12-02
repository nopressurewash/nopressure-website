"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import Button from "./Button";
import Container from "./Container";
import { CHRISTMAS_CLOSES_AT, CHRISTMAS_ENQUIRY, CHRISTMAS_PACKAGES, dollars, isChristmasClosed } from "@/lib/christmas-promotion";

export default function ChristmasPromotion({ initialClosed, children }: { initialClosed: boolean; children: ReactNode }) {
  const [closed, setClosed] = useState(initialClosed);
  useEffect(() => {
    const check = () => setClosed(initialClosed || isChristmasClosed(Date.now()));
    check();
    const remaining = CHRISTMAS_CLOSES_AT - Date.now();
    const timer = remaining > 0 ? setTimeout(check, Math.min(remaining, 2_147_483_647)) : undefined;
    const interval = setInterval(check, 60_000);
    document.addEventListener("visibilitychange", check);
    return () => { clearTimeout(timer); clearInterval(interval); document.removeEventListener("visibilitychange", check); };
  }, [initialClosed]);

  return (
    <>
      <a href="#promotion-terms" className="skip-link">Skip to promotion terms</a>
      <section aria-labelledby="promotion-title" className="border-b border-white/10 bg-[radial-gradient(ellipse_at_top_right,rgba(111,43,255,0.12),transparent_60%)]">
        <Container>
          <div className="py-12 md:py-20 max-w-3xl">
            <Image src="/brand/hero-wordmark-web.png" alt="No Pressure Exterior Specialists" width={1400} height={229} className="mb-9 h-auto w-full max-w-[340px]" priority />
            <p className="text-sm font-semibold tracking-widest text-np-gold uppercase">Christmas promotion · Gold Coast</p>
            <h1 id="promotion-title" className="mt-3 text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.08]">Christmas<br className="hidden sm:block" /> Double-Clean Deal</h1>
            <p className="mt-5 text-xl md:text-2xl font-semibold text-white/85">{closed ? "Terms for purchased packages" : "Clean now. Save later."}</p>
            <div className="mt-7 border-l-2 border-np-gold pl-5">
              <p className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-np-gold">{closed ? "This promotion has ended." : "50% OFF YOUR SECOND CLEAN"}</p>
              <p className="mt-3 max-w-2xl text-base md:text-lg text-white/80 leading-relaxed">{closed ? "The purchased package covers two driveway cleans: the first in December 2026 and the second between November and December 2027. Refer to your booking confirmation and the terms below." : "Two professional driveway cleans, paid upfront. Your first clean in December 2026, then your second between November and December 2027."}</p>
              <p className="mt-3 text-base text-white/70">Single $253.50 · Double $373.50 AUD total upfront.</p>
            </div>
            <div className="mt-7" role="status" aria-live="polite">
              {closed ? (
                <div className="rounded-2xl border border-np-gold/40 bg-np-gold/10 p-5">
                  <p className="text-xl font-bold text-np-gold">Purchased a package?</p>
                  <p className="mt-2 text-white/80">No new promotional packages are available. Purchased package terms remain below. Contact us to arrange an existing clean or request a regular quote.</p>
                </div>
              ) : (
                <>
                  <p className="font-semibold">First 25 customers only — one of 25 fully paid packages.</p>
                  <p className="mt-2 text-base text-white/75">Closes 22 December 2026 at 11:59 pm AEST (Australia/Brisbane), or earlier if all 25 packages sell out. Availability confirmed when booking.</p>
                </>
              )}
            </div>
            <div className="mt-7 flex flex-col sm:flex-row gap-3 sm:items-center">
              <Button href={closed ? "/contact#quote" : CHRISTMAS_ENQUIRY} size="lg">{closed ? "Request a Free Quote" : "Secure Your Christmas Deal"}</Button>
              <a href="#promotion-terms" className="inline-flex min-h-11 items-center justify-center px-4 text-np-gold underline underline-offset-4">Read the full terms</a>
            </div>
            {!closed && <p className="mt-4 text-sm text-white/70">Enquire first. Eligibility, availability and the agreed area are confirmed before payment.</p>}
          </div>
        </Container>
      </section>

      <Container>
        <section aria-labelledby="packages-title" className="py-12 md:py-16">
          <p className="text-sm text-white/65 tracking-widest">{closed ? "PURCHASED PACKAGE REFERENCE" : "TWO CLEANS. ONE UPFRONT PAYMENT."}</p>
          <h2 id="packages-title" className="mt-2 text-3xl md:text-4xl font-extrabold tracking-tight">{closed ? "Your driveway package" : "Choose your driveway package"}</h2>
          <p className="mt-3 text-white/75 leading-relaxed max-w-2xl">The total covers both cleans of the same agreed driveway area at the same property.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {CHRISTMAS_PACKAGES.map((pack) => (
              <article key={pack.name} className="rounded-3xl border border-np-gold/30 bg-white/[0.03] p-6 sm:p-8">
                <h3 className="text-2xl font-bold">{pack.name}</h3>
                <p className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight text-np-gold">{dollars(pack.total)}</p>
                <p className="mt-2 font-medium text-white/80">Total upfront package price · AUD</p>
                <p className="mt-4 text-lg">Two driveway cleans. <span className="font-semibold text-np-gold">Save {dollars(pack.saving)}.</span></p>
                <dl className="mt-6 border-t border-white/10 pt-5 space-y-4 text-white/80">
                  <div className="flex justify-between gap-4"><dt>First clean <span className="block text-sm text-white/65">December 2026</span></dt><dd className="font-semibold">{dollars(pack.first)}</dd></div>
                  <div className="flex justify-between gap-4"><dt>Second clean <span className="block text-sm text-white/65">1 November–31 December 2027</span></dt><dd className="font-semibold">{dollars(pack.second)}</dd></div>
                </dl>
              </article>
            ))}
          </div>
          <p className="mt-5 max-w-3xl text-base text-white/75 leading-relaxed">The second clean costs 50% of the first-clean package price ($169 single / $249 double). Savings compare two cleans at that same first-clean price; this is not a claim about future 2027 prices. The discount applies to the second clean only.</p>
          <p className="mt-3 text-base text-white/75 leading-relaxed">Driveway size, condition, access and suitability must be confirmed. Any additional work or costs must be disclosed and agreed before purchase. See terms 5 and 6.</p>
        </section>

        <section aria-labelledby="how-title" className="border-t border-white/10 py-12 md:py-16">
          <h2 id="how-title" className="text-3xl md:text-4xl font-extrabold tracking-tight">{closed ? "How purchased packages work" : "How it works"}</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              closed ? ["Your confirmed package", "Your written booking and payment confirmation records the package purchased, eligible property and agreed cleaning area."] : ["Secure your package", "Enquire about the Christmas Double-Clean Deal. Once eligibility and dates are agreed, pay for both cleans upfront and receive your booking and payment confirmation."],
              ["Clean now", "Have your driveway professionally cleaned during December 2026."],
              ["Save later", "Receive your second clean between 1 November and 31 December 2027 at half the first-clean package price."],
            ].map(([title, detail], index) => (
              <li key={title} className="flex items-start gap-4">
                <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-np-purple/20 text-np-gold font-bold">{index + 1}</span>
                <div><h3 className="text-lg font-bold">{title}</h3><p className="mt-2 text-base text-white/75 leading-relaxed">{detail}</p></div>
              </li>
            ))}
          </ol>
        </section>

        {children}

        <section aria-labelledby="enquiry-title" className="my-12 md:my-16 rounded-3xl border border-np-gold/30 bg-white/[0.03] p-6 sm:p-9">
          <h2 id="enquiry-title" className="text-2xl md:text-3xl font-extrabold tracking-tight">{closed ? "Need help with your booking?" : "Ready for a cleaner driveway?"}</h2>
          <p className="mt-3 max-w-2xl text-base text-white/80 leading-relaxed">{closed ? "Contact No Pressure about your purchased package, arrange your second clean, or ask for a regular driveway quote." : "Tell us your suburb and driveway details. We’ll confirm the right package, availability and appointment before you pay."}</p>
          <div className="mt-6 flex flex-col sm:flex-row sm:flex-wrap gap-3">
            {!closed && <Button href={CHRISTMAS_ENQUIRY}>Secure Your Christmas Deal</Button>}
            <Button href="/contact#quote" variant={closed ? "gold" : "outline"}>Request a Free Quote</Button>
            <Button href="tel:0411076785" variant="outline">Call No Pressure</Button>
          </div>
        </section>
      </Container>
    </>
  );
}
