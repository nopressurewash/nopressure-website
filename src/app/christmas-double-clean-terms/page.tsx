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
    openGraph: { title, description, type: "website", locale: "en_AU", siteName: "No Pressure", url: `https://nopressure.au${CHRISTMAS_PATH}`, images: [{ url: `${CHRISTMAS_PATH}/opengraph-image`, width: 1200, height: 630, alt: closed ? "No Pressure Christmas promotion ended — existing customer terms remain available" : "No Pressure Christmas Double-Clean Deal — pay for one clean now, book the second within six months for half the first-clean price" }] },
    twitter: { card: "summary_large_image", title, description, images: [`${CHRISTMAS_PATH}/opengraph-image`] },
  };
}

const TERMS = [
  ["Promotion availability", [
    "The Christmas Double-Clean Deal is limited to the first 25 qualifying, confirmed and fully paid first driveway-cleaning bookings for December 2026. An enquiry alone does not reserve a place. Any original prepaid packages already sold count towards the same 25-customer campaign limit.",
    "The offer closes for new promotional bookings on 22 December 2026 at 11:59 pm AEST (Australia/Brisbane), or when all 25 places are taken, whichever occurs first. This closing date does not end an existing eligible customer's six-month second-booking period.",
  ]],
  ["Promotional pricing", [
    "First-clean prices start from $169.00 for a single driveway and $249.00 for a double driveway. Long or oversized driveways require an individual quote before payment. At those starting prices, the optional second clean costs $84.50 or $124.50 respectively when booked within six months of the first clean. For an individually quoted driveway, the second clean costs half the confirmed first-clean driveway pressure-cleaning price for the same agreed area. All prices are in Australian dollars and include any applicable tax and unavoidable charges for the agreed service.",
    "The 50% discount applies only to the second clean of the same agreed driveway area, calculated against the agreed first-clean driveway pressure-cleaning price. It is not 50% off both cleans or a claim about future standard prices. Additional services itemised separately are outside the discount unless expressly included in the written booking. The customer does not have to purchase a second clean.",
  ]],
  ["Payment", [
    "Only the first clean is paid upfront to secure a promotional place, after eligibility, availability, the agreed cleaning area and the full price have been confirmed. No upfront payment for the second clean is required to join this offer. Do not pay until No Pressure has confirmed these details.",
    "The second clean is optional and paid for separately. Its price, appointment date and payment arrangements are confirmed when it is booked using the existing enquiry and booking process.",
    "Customers must receive written first-clean booking and payment confirmation identifying the property, agreed driveway area, driveway-cleaning price, any separately priced extras and these terms. After the first clean, the confirmation must record its completion date and the second-booking deadline. Keep it for your return booking.",
  ]],
  ["First clean and second-booking deadline", [
    "The first clean is to be scheduled during December 2026. To receive the second-clean discount, arrange a confirmed second booking no later than six calendar months after the date the first clean is completed. The first clean must have been paid for and completed.",
    "The second clean may take place after that six-month booking deadline, on a date agreed with No Pressure and recorded in the booking confirmation. Six months is the deadline to book, not a deadline to complete the second clean. There is no fixed November–December 2027 service window under this revised offer.",
    "The deadline is 11:59 pm AEST (Australia/Brisbane) on the matching calendar date six months after the first clean, or the last day of that month if it has no matching date. For example, a first clean completed on 15 December 2026 has a second-booking deadline of 15 June 2027; a first clean on 31 December 2026 has a deadline of 30 June 2027.",
    "Contact No Pressure reasonably in advance to agree your second appointment. Preferred dates are subject to availability. If you request the discounted booking before your deadline, a delay in No Pressure's response or confirmation will not by itself remove your eligibility. The appointment date must still be agreed and confirmed. Rescheduling and cancellation requests are handled under terms 7 and 9.",
  ]],
  ["Property and service eligibility", [
    "Both cleans must relate to the same property and the same agreed driveway cleaning area. The property must be within the No Pressure Exterior Specialists service area on the Gold Coast and surrounding suburbs; confirm your suburb when enquiring.",
    "Driveway length, total cleaning area, condition, accessibility and suitability must be assessed before payment is accepted. Single and double describe driveway options, not an unlimited length or area at the starting price. Long or oversized driveways are individually quoted. The agreed area and total first-clean price are recorded in writing before purchase; a driveway label alone does not confirm the price or eligibility.",
    "Any applicable additional costs must be disclosed, included in the total quote and agreed before purchase. No additional work or charge is authorised without the customer’s agreement.",
  ]],
  ["Included services", [
    "The offer covers standard driveway pressure cleaning of the agreed area. Additional surfaces, specialist stain removal, chemical treatments, sealing and other services are not included unless expressly agreed in the booking. Any extras and whether they qualify for a discount must be itemised before payment; the customer must agree to them.",
  ]],
  ["Weather and rescheduling", [
    "Appointments may need to be rescheduled due to unsuitable weather, safety concerns, equipment issues or other circumstances affecting safe service delivery. No Pressure will contact the customer and work with them to arrange a suitable alternative without a rescheduling fee.",
    "No Pressure will honour an eligible second-clean discount if it reschedules the appointment beyond the six-month booking deadline. If No Pressure cannot provide a paid clean as agreed, the customer may agree in writing to an alternative date or receive a refund for the unperformed clean. A later date is not imposed automatically. Consumer rights remain unaffected.",
  ]],
  ["Property access", [
    "Customers must provide reasonable access to the agreed cleaning area and any necessary facilities confirmed during booking. Please tell No Pressure promptly if access arrangements change so an alternative appointment can be agreed.",
  ]],
  ["Cancellations, refunds and changes", [
    "Each clean is purchased separately. No Pressure does not offer automatic change-of-mind refunds for an agreed clean. Deciding not to book the optional second clean does not create a refund entitlement for a first clean properly supplied as agreed. This policy does not limit any cancellation, refund or other rights under applicable law.",
    "Contact No Pressure by phone or email as soon as possible if you need to change an appointment. Rescheduling is the first option and can be arranged without a rescheduling fee, by agreement and subject to availability. The original second-booking deadline does not automatically restart after a cancellation or change. If No Pressure reschedules, your eligible discount is retained under term 7.",
    "Cancellation requests are assessed individually. To the extent permitted by law, any amount retained will be limited to services already properly supplied at the agreed prices and reasonable, evidenced losses directly caused by the cancellation that could not reasonably be avoided. We will account for costs saved and replacement bookings, avoid double recovery, explain the calculation and return any balance that must lawfully be refunded. No fixed cancellation penalty or automatic forfeiture of the full payment applies.",
    "The unused promotional discount has no cash value. No second-clean credit or stored-value gift card is sold under this offer. Not taking up the discount, or missing its booking deadline, does not by itself entitle the customer to its cash value or a refund for a properly supplied first clean. This does not remove remedies where the offer or a service has not been supplied as agreed, or any other rights under applicable law.",
    "Transfer requests require written agreement and must relate to the same property and agreed driveway area. Moving house or a change of property ownership does not automatically transfer the offer to another property or create an automatic change-of-mind refund. Contact No Pressure to discuss the available options.",
    "If No Pressure cannot deliver a purchased clean, you may choose a refund of the amount paid for that unperformed clean instead of an alternative date. Any refund due will be processed promptly to the original payment method unless another method is agreed. This does not limit any further remedy available under the Australian Consumer Law.",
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
        <p className="mt-4 max-w-3xl text-base text-white/75 leading-relaxed">Please read these conditions before purchasing. Pay for your first clean now; book the optional second clean within six months of your first clean for half the agreed first-clean driveway price. Your written booking confirms the property, area and price. These terms remain available after the promotion closes.</p>
        <p className="mt-4 max-w-3xl text-base text-white/75 leading-relaxed">Already purchased the original package with both cleans paid upfront? Your agreed terms continue to apply. <a href={`${CHRISTMAS_PATH}/original-prepaid-terms`} className="text-np-gold underline underline-offset-4">View the original prepaid package terms</a>.</p>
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
