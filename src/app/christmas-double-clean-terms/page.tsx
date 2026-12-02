import type { Metadata } from "next";
import ChristmasPromotion from "@/components/ChristmasPromotion";
import { CHRISTMAS_PATH, christmasDescription, isChristmasClosed } from "@/lib/christmas-promotion";

// Expiry must use request time, never a cached build-time date.
export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  const closed = isChristmasClosed(Date.now());
  const title = `${closed ? "Promotion Ended | " : ""}Christmas Double-Clean Deal | No Pressure`;
  const description = christmasDescription(closed);
  return {
    title, description,
    alternates: { canonical: `https://nopressure.au${CHRISTMAS_PATH}` },
    openGraph: { title, description, type: "website", locale: "en_AU", siteName: "No Pressure", url: `https://nopressure.au${CHRISTMAS_PATH}`, images: [{ url: `${CHRISTMAS_PATH}/opengraph-image`, width: 1200, height: 630, alt: closed ? "No Pressure Christmas promotion ended — package terms remain available" : "No Pressure Christmas Double-Clean Deal — two cleans paid upfront" }] },
    twitter: { card: "summary_large_image", title, description, images: [`${CHRISTMAS_PATH}/opengraph-image`] },
  };
}

const TERMS = [
  ["Promotion availability", [
    "The Christmas Double-Clean Deal is limited to the first 25 confirmed and fully paid promotional packages. An enquiry alone does not reserve a package.",
    "The offer closes on 22 December 2026 at 11:59 pm AEST (Australia/Brisbane), or when all 25 packages are sold, whichever occurs first. The closing date applies to new purchases; purchased packages remain subject to the service periods below.",
  ]],
  ["Promotional pricing", [
    "The single driveway package costs $253.50 ($169.00 first clean and $84.50 second clean). The double driveway package costs $373.50 ($249.00 first clean and $124.50 second clean). Both totals are in Australian dollars and payable upfront for two cleans of the agreed area.",
    "The 50% discount applies exclusively to the second driveway clean. Savings of $84.50 single or $124.50 double compare two cleans at the respective first-clean package price. They are not a representation of future 2027 standard prices. The agreed second clean is prepaid at the stated price.",
  ]],
  ["Payment", [
    "Full payment for both driveway cleans is required upfront to secure the package, after eligibility, availability, the agreed cleaning area and any additional costs have been confirmed. Do not pay until No Pressure has confirmed these details.",
    "Customers must receive written booking and payment confirmation identifying the property, cleaning area, package, amount paid and service periods, together with these terms. Keep your confirmation for the second clean.",
  ]],
  ["Service periods", [
    "The first driveway clean is to be scheduled during December 2026. The second is to be scheduled between 1 November and 31 December 2027. Appointments are subject to availability and agreed scheduling arrangements.",
    "Contact No Pressure reasonably in advance to arrange each appointment, including the second clean before the end of its service period. Preferred dates cannot be guaranteed. Rescheduling and cancellation requests are handled under terms 7 and 9.",
  ]],
  ["Property and service eligibility", [
    "Both cleans must relate to the same property and the same agreed driveway cleaning area. The property must be within the No Pressure Exterior Specialists service area on the Gold Coast and surrounding suburbs; confirm your suburb when enquiring.",
    "Driveway size, condition, accessibility and suitability must be confirmed before payment is accepted. Single and double driveway eligibility is assessed and the cleaning area recorded in your booking; the package name alone does not confirm eligibility.",
    "Any applicable additional costs must be disclosed, included in the total quote and agreed before purchase. No additional work or charge is authorised without the customer’s agreement.",
  ]],
  ["Included services", [
    "The package covers standard driveway pressure cleaning of the agreed area on two occasions. Additional surfaces, specialist stain removal, chemical treatments, sealing and other services are not included unless expressly agreed in the booking.",
  ]],
  ["Weather and rescheduling", [
    "Appointments may need to be rescheduled due to unsuitable weather, safety concerns, equipment issues or other circumstances affecting safe service delivery. No Pressure will contact the customer and work with them to arrange a suitable alternative without a rescheduling fee.",
    "If No Pressure cannot provide a clean within its service period, the customer may agree in writing to an alternative date or receive a refund for the unperformed clean. A later date is not imposed automatically. Consumer rights remain unaffected.",
  ]],
  ["Property access", [
    "Customers must provide reasonable access to the agreed cleaning area and any necessary facilities confirmed during booking. Please tell No Pressure promptly if access arrangements change so an alternative appointment can be agreed.",
  ]],
  ["Cancellations, refunds and changes", [
    "This is a prepaid, two-clean promotional package. No Pressure does not offer automatic refunds for change of mind, including a decision not to proceed with the second clean. This policy does not limit any cancellation, refund or other rights under applicable law.",
    "Contact No Pressure by phone or email as soon as possible if you need to change an appointment. Rescheduling is the first option and can be arranged without a rescheduling fee, by agreement and subject to availability within the applicable service period. Dates outside that period require a separate written agreement.",
    "Cancellation requests are assessed individually. To the extent permitted by law, any amount retained will be limited to services already properly supplied at the agreed package prices and reasonable, evidenced losses directly caused by the cancellation that could not reasonably be avoided. We will account for costs saved and replacement bookings, avoid double recovery, explain the calculation and return any balance that must lawfully be refunded. No fixed cancellation penalty or automatic forfeiture of the full payment applies.",
    "Choosing not to use a clean or missing an appointment does not by itself create an automatic change-of-mind refund. If a clean has not been arranged within its service period, contact No Pressure so we can consider the circumstances, available rescheduling options and the cancellation rules above. An extension or cash refund is not automatic; your legal rights remain unaffected.",
    "Transfer requests require written agreement and must relate to the same property and agreed driveway area. Moving house or a change of property ownership does not automatically transfer the package to another property or create an automatic change-of-mind refund. Contact No Pressure to discuss the available options.",
    "If No Pressure cannot deliver a purchased clean, you may choose a refund of the amount paid for that unperformed clean instead of an alternative date. If neither clean can be delivered, the full package payment will be refunded. Any refund due will be processed promptly to the original payment method unless another method is agreed. This does not limit any further remedy available under the Australian Consumer Law.",
    "Material changes to the purchased services or these terms require the customer’s agreement. If No Pressure proposes a change you do not accept, you may cancel the unperformed service and receive the relevant refund. This does not reduce any rights relating to services already performed.",
  ]],
  ["Australian Consumer Law", [
    "Nothing in these promotional terms and conditions excludes, restricts or modifies any consumer rights or guarantees that cannot lawfully be excluded under the Australian Consumer Law. These include guarantees that services are supplied with due care and skill and are fit for any agreed purpose, and rights to remedies where applicable. The promotional discount does not reduce those rights.",
    "Please contact No Pressure if you have a concern about a clean so we can assess it. For a service problem that can be remedied and is not a major failure, No Pressure has the opportunity to put it right within a reasonable time, as provided by law. Depending on the circumstances, a major failure or a failure to remedy a problem within a reasonable time may entitle the customer to cancel, obtain a refund or another remedy, including compensation. Where the law gives the customer a choice of remedy, that choice remains with the customer.",
  ]],
] as const;

export default function ChristmasTermsPage() {
  return (
    <ChristmasPromotion initialClosed={isChristmasClosed(Date.now())}>
      <section id="promotion-terms" aria-labelledby="terms-title" className="border-t border-white/10 py-12 md:py-16">
        <p className="text-sm tracking-widest text-white/65">CHRISTMAS DOUBLE-CLEAN DEAL</p>
        <h2 id="terms-title" className="mt-2 text-3xl md:text-4xl font-extrabold tracking-tight">Promotion terms &amp; conditions</h2>
        <p className="mt-4 max-w-3xl text-base text-white/75 leading-relaxed">Please read these conditions before purchasing. Your written booking confirms the eligible property and agreed driveway area. These terms remain available after the promotion closes.</p>
        <div className="mt-8 max-w-3xl divide-y divide-white/10">
          {TERMS.map(([title, paragraphs], index) => (
            <section key={title} aria-labelledby={`term-${index + 1}`} className="py-6 first:pt-0">
              <h3 id={`term-${index + 1}`} className="text-lg sm:text-xl font-bold">{index + 1}. {title}</h3>
              {paragraphs.map((paragraph) => <p key={paragraph} className="mt-3 text-base text-white/80 leading-relaxed">{paragraph}</p>)}
            </section>
          ))}
          <section aria-labelledby="term-11" className="pt-6">
            <h3 id="term-11" className="text-lg sm:text-xl font-bold">11. Contact information</h3>
            <p className="mt-3 text-base text-white/80">No Pressure Exterior Specialists · Gold Coast &amp; surrounding suburbs.</p>
            <div className="mt-3 flex flex-col items-start gap-1 text-base">
              <a href="tel:0411076785" className="inline-flex min-h-11 items-center text-np-gold underline underline-offset-4">0411 076 785</a>
              <a href="mailto:hi@nopressure.au" className="inline-flex min-h-11 items-center text-np-gold underline underline-offset-4 break-all">hi@nopressure.au</a>
            </div>
          </section>
        </div>
      </section>
    </ChristmasPromotion>
  );
}
