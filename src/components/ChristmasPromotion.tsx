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
            <p className="mt-5 text-xl md:text-2xl font-semibold text-white/85">{closed ? "Terms for existing customers" : "Clean now. Save later."}</p>
            <div className="mt-7 border-l-2 border-np-gold pl-5">
              <p className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-np-gold">{closed ? "This promotion has ended." : "50% OFF YOUR SECOND CLEAN"}</p>
              <p className="mt-3 max-w-2xl text-base md:text-lg text-white/80 leading-relaxed">{closed ? "The offer is closed to new promotional bookings. Existing eligible customers can still book their second clean within six months of their completed first clean, for half the agreed first-clean driveway price. The second appointment can be later, on an agreed date." : "Pay for your first professional driveway clean in December 2026. Book your second clean within six months of your first for half the agreed first-clean driveway price. The appointment itself can be later, on an agreed date."}</p>
              <p className="mt-3 text-base text-white/70">First clean from $169 single / $249 double AUD. Size and eligibility confirmed before payment.</p>
              <p className="mt-3 text-base font-semibold text-white/85">Only the first clean is paid upfront. The optional second clean is paid separately.</p>
            </div>
            <div className="mt-7" role="status" aria-live="polite">
              {closed ? (
                <div className="rounded-2xl border border-np-gold/40 bg-np-gold/10 p-5">
                  <p className="text-xl font-bold text-np-gold">Already joined the promotion?</p>
                  <p className="mt-2 text-white/80">Your six-month second-booking period still applies. Contact us to arrange your return clean. Existing customer terms remain below.</p>
                </div>
              ) : (
                <>
                  <p className="font-semibold">Limited to the first 25 qualifying, confirmed and fully paid first-clean bookings.</p>
                  <p className="mt-2 text-base text-white/75">Closes for new promotional bookings on 22 December 2026 at 11:59 pm AEST (Australia/Brisbane), or earlier if all 25 places are taken. Availability confirmed when booking.</p>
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
          <p className="text-sm text-white/65 tracking-widest">{closed ? "EXISTING CUSTOMER PRICE REFERENCE" : "PAY FOR ONE CLEAN NOW. SAVE ON YOUR NEXT."}</p>
          <h2 id="packages-title" className="mt-2 text-3xl md:text-4xl font-extrabold tracking-tight">{closed ? "Your agreed driveway price" : "Your driveway cleaning options"}</h2>
          <p className="mt-3 text-white/75 leading-relaxed max-w-2xl">Starting prices for the first clean. Both cleans must cover the same agreed driveway area at the same property. A single or double driveway label alone does not determine the price.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {CHRISTMAS_PACKAGES.map((pack) => (
              <article key={pack.name} className="rounded-3xl border border-np-gold/30 bg-white/[0.03] p-6 sm:p-8">
                <h3 className="text-2xl font-bold">{pack.name}</h3>
                <p className="mt-5 text-4xl sm:text-5xl font-extrabold tracking-tight text-np-gold"><span className="text-xl font-semibold">From </span>{dollars(pack.first)}</p>
                <p className="mt-2 font-medium text-white/80">First clean only · AUD · paid upfront</p>
                <p className="mt-4 text-base text-white/80">Long or oversized driveways require an individual quote before payment.</p>
                <dl className="mt-6 border-t border-white/10 pt-5 space-y-4 text-white/80">
                  <div className="flex justify-between gap-4"><dt>First clean <span className="block text-sm text-white/65">December 2026</span></dt><dd className="shrink-0 font-semibold">From {dollars(pack.first)}</dd></div>
                  <div className="flex justify-between gap-4"><dt>Optional second clean <span className="block text-sm text-white/65">Book within six months of your first clean</span></dt><dd className="shrink-0 font-semibold">From {dollars(pack.second)}</dd></div>
                </dl>
                <p className="mt-4 text-sm text-white/70">Second-clean example at the starting first-clean price. Your written quote confirms both prices.</p>
              </article>
            ))}
          </div>
          <p className="mt-5 max-w-3xl text-base text-white/75 leading-relaxed">Your second clean costs 50% of the agreed first-clean driveway pressure-cleaning price for the same area, including where an individual driveway quote applies. Separately itemised extra services are excluded unless expressly included. This is not a claim about future standard prices.</p>
          <p className="mt-3 text-base text-white/75 leading-relaxed">Driveway length, total area, condition, access and suitability are assessed before payment. We confirm the agreed area and full price in writing; no extra work or charge is authorised without your agreement. See terms 5 and 6.</p>
        </section>

        <section aria-labelledby="how-title" className="border-t border-white/10 py-12 md:py-16">
          <h2 id="how-title" className="text-3xl md:text-4xl font-extrabold tracking-tight">{closed ? "How your return booking works" : "How it works"}</h2>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              closed ? ["Check your confirmation", "Your first-clean confirmation records your property, agreed area, price, completion date and second-booking deadline."] : ["Confirm your first clean", "Enquire with your suburb and driveway details. We confirm the area, full price and December appointment before you pay for the first clean only."],
              ["Clean now", "Have your driveway professionally cleaned during December 2026. Your six-month second-booking period runs from the date that clean is completed."],
              ["Book within six months", "Book your optional second clean within six months for half the agreed first-clean driveway price. The second appointment can be later, on an agreed date, and is paid separately."],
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
          <p className="mt-3 max-w-2xl text-base text-white/80 leading-relaxed">{closed ? "Contact No Pressure to arrange your eligible second clean within your booking period, discuss an existing appointment, or request a regular driveway quote." : "Tell us your suburb and driveway details, including its length and approximate size. We’ll confirm eligibility, the agreed area, full first-clean price and appointment before you pay."}</p>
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
