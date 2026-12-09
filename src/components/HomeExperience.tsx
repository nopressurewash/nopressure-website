"use client";

import { useEffect, useRef, useState } from "react";
import QuoteForm, { type QuoteSelection } from "./QuoteForm";
import { CHRISTMAS_CLOSES_AT, CHRISTMAS_MESSAGE, CHRISTMAS_PACKAGES, CHRISTMAS_PATH, dollars, isChristmasClosed } from "@/lib/christmas-promotion";
import { GOOGLE_REVIEWS_URL } from "@/lib/google-reviews";

const SERVICES = [
  { name: "Driveway pressure cleaning", service: "Driveway Pressure Cleaning", price: "From $169", description: "A fresh start for the front of your home. Lift built-up surface dirt and grime from plain concrete and exposed aggregate.", features: ["Concrete & exposed aggregate", "Pressure chosen for your surface", "Size and condition assessed first"], action: "Quote my driveway" },
  { name: "Footpaths & walkways", service: "Footpaths & Walkways", price: "Quoted for your place", description: "Give your paths, pavers and entryways a tidy-up. Clean, welcoming spaces from the gate to the front door.", features: ["Paths, pavers & entryways", "Porch and outdoor access areas", "Send photos for a clear quote"], action: "Quote my paths" },
  { name: "Exterior house soft wash", service: "Exterior House Soft Wash", price: "Quoted for your place", description: "Low-pressure washing for suitable exterior walls and surfaces, with products chosen for the material and condition.", features: ["Suitable exterior walls", "Low-pressure application", "Treatment tailored to the surface"], action: "Quote my house wash" },
] as const;

function JobImage({ prefix, stage, eager = false }: { prefix: string; stage: "before" | "after"; eager?: boolean }) {
  return <picture>
    <source type="image/webp" srcSet={[480, 800, 1230].map((width) => `/images/${prefix}-${stage}-${width}.webp ${width}w`).join(", ")} sizes="(min-width: 1100px) 620px, (min-width: 768px) 48vw, 94vw" />
    <img src={`/images/${prefix}-${stage}.jpg`} width={prefix.startsWith("exposed") ? 1536 : stage === "before" ? 1228 : 1229} height={1536} alt={`${prefix.startsWith("exposed") ? "Exposed aggregate" : "Concrete"} driveway ${stage} No Pressure cleaned it. Original job photograph.`} loading={eager ? "eager" : "lazy"} fetchPriority={eager ? "high" : "auto"} decoding="async" />
  </picture>;
}

export default function HomeExperience({ initialPromotionClosed }: { initialPromotionClosed: boolean }) {
  const [stage, setStage] = useState<"before" | "after">("after");
  const [driveway, setDriveway] = useState(0);
  const [extras, setExtras] = useState<string[]>([]);
  const [closed, setClosed] = useState(initialPromotionClosed);
  const [selection, setSelection] = useState<QuoteSelection>();
  const sequence = useRef(0);
  const pack = CHRISTMAS_PACKAGES[driveway];

  useEffect(() => {
    const check = () => setClosed(initialPromotionClosed || isChristmasClosed(Date.now()));
    check();
    const remaining = CHRISTMAS_CLOSES_AT - Date.now();
    const timer = remaining > 0 ? setTimeout(check, Math.min(remaining, 2_147_483_647)) : undefined;
    const interval = setInterval(check, 60_000);
    document.addEventListener("visibilitychange", check);
    return () => { clearTimeout(timer); clearInterval(interval); document.removeEventListener("visibilitychange", check); };
  }, [initialPromotionClosed]);

  function requestQuote(service: string, message?: string) {
    setSelection({ service, message, sequence: ++sequence.current });
    const nameField = document.getElementById("qf-name");
    (nameField?.closest("form") ?? document.getElementById("quote"))?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
    nameField?.focus({ preventScroll: true });
  }

  return <div className="home-experience" id="top">
    <a className="skip-link" href="#quote">Skip to the quote form</a>
    <section className="home-hero home-width" aria-labelledby="home-title">
      <div className="home-hero-copy home-paper">
        <p className="home-eyebrow">GOLD COAST &amp; SURROUNDS</p>
        <h1 id="home-title">A cleaner driveway.<br /><em>A fresh first impression.</em></h1>
        <p className="home-intro">Driveways, footpaths and house washing across the Gold Coast. Local service, care for your surfaces, and a result you can see.</p>
        <div className="home-actions"><a className="home-button" href="#quote">Get a free quote</a><a className="home-call" href="tel:0411076785">Call 0411 076 785</a></div>
        <div className="home-prices"><div><span>Single driveways from</span><strong>$169</strong></div><div><span>Double driveways from</span><strong>$249</strong></div><p>Final quote depends on size, condition, access and treatment. Long or oversized driveways are quoted individually.</p></div>
      </div>
      <div className="home-hero-work">
        <div className="home-hero-photo" id="hero-job-photo"><JobImage prefix="exposed-aggregate-driveway" stage={stage} eager /><span className="home-photo-label" aria-hidden="true">{stage === "after" ? "AFTER CLEANING" : "BEFORE CLEANING"}</span></div>
        <div className="home-photo-tools"><div className="home-segment" role="group" aria-label="Choose driveway photograph"><button type="button" aria-pressed={stage === "before"} aria-controls="hero-job-photo" onClick={() => setStage("before")}>Before</button><button type="button" aria-pressed={stage === "after"} aria-controls="hero-job-photo" onClick={() => setStage("after")}>After</button></div><p aria-live="polite">{stage === "after" ? "After cleaning." : "Before cleaning."} Our real work.</p></div>
        <p className="home-caption">Same driveway, photographed from different positions. Original photos, shown without retouching.</p>
      </div>
    </section>

    <div className="home-assurance home-width" aria-label="Our approach"><span>Gold Coast local</span><span>Care for your surfaces</span><span>Clear quotes before work</span><span>No-obligation enquiries</span></div>

    <section className="home-services home-width home-section home-paper" id="services" aria-labelledby="services-title">
      <div className="home-section-intro"><div><p className="home-eyebrow">WHAT WE CLEAN</p><h2 id="services-title">A fresh start for<br /><em>your outdoor spaces.</em></h2></div><p>Tell us what needs cleaning and send a few photos. We’ll assess the surface, condition and access, then give you a clear quote.</p></div>
      <div className="home-service-grid">{SERVICES.map((service, index) => <article className="home-service-card" key={service.name}>
        <div className="home-service-top"><span className="home-number">0{index + 1}</span><span>{service.price}</span></div>
        <h3>{service.name}</h3><p>{service.description}</p><ul>{service.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
        <button type="button" className="home-text-button" onClick={() => requestQuote(service.service)}>{service.action}</button>
      </article>)}</div>
      <div className="home-service-note"><p>Pressure and products chosen for the surface. We don’t offer roof cleaning at this time.</p><a href="/services">Explore our services</a></div>
    </section>

    {!closed && <section className="home-promotion home-width home-section" id="christmas" aria-labelledby="christmas-title">
      <div className="home-section-intro"><div><p className="home-eyebrow">DECEMBER CHRISTMAS SPECIAL</p><h2 id="christmas-title">Clean now.<br /><em>Save on your next clean.</em></h2></div><div><p>Pay for your first driveway clean this December. Book your optional second clean within six months of your first, for half the agreed driveway-cleaning price.</p><p className="home-promotion-detail">The second appointment can be later, on an agreed date. Each clean is paid for separately.</p></div></div>
      <div className="home-promotion-grid">
        <div className="home-promotion-options">
          <fieldset><legend>YOUR DRIVEWAY</legend><div className="home-driveway-options">{CHRISTMAS_PACKAGES.map((option, index) => <label key={option.name} className={index === driveway ? "is-selected" : ""}><input type="radio" name="driveway-size" value={option.name} checked={index === driveway} onChange={() => setDriveway(index)} /><strong>{option.name}</strong><span>From {dollars(option.first)}</span></label>)}</div></fieldset>
          <fieldset className="home-extras"><legend>WHILE WE’RE THERE</legend>{["Footpaths or entryways", "Patio", "House soft wash"].map((extra) => <label key={extra}><input type="checkbox" checked={extras.includes(extra)} onChange={(event) => setExtras((prev) => event.target.checked ? [...prev, extra] : prev.filter((item) => item !== extra))} /><span>{extra}</span><small>Quoted separately</small></label>)}</fieldset>
        </div>
        <div className="home-promotion-summary">
          <p className="home-eyebrow">YOUR CLEANING OPTIONS</p><h3>{pack.name}</h3>
          <div className="home-promotion-prices" aria-live="polite" aria-atomic="true"><div><span>First clean · December</span><strong>From {dollars(pack.first)}</strong><small>Paid upfront after confirmation</small></div><div><span>Optional second clean</span><strong>From {dollars(pack.second)}</strong><small>50% of the agreed first-clean driveway price</small></div></div>
          <p className="home-summary-note">Book again within six months of your first clean. <strong>Only the first clean is paid upfront.</strong></p>
          <p className="home-fine-print">First 25 qualifying, confirmed and paid first-clean bookings. Closes 22 December 2026 at 11:59 pm AEST, or earlier if filled. Same property and agreed driveway area. Size and eligibility confirmed before payment. Extras are excluded unless expressly agreed.</p>
          <div className="home-promotion-actions"><button className="home-button home-button-gold" type="button" onClick={() => requestQuote("Driveway Pressure Cleaning", `${CHRISTMAS_MESSAGE}\nDriveway option: ${pack.name}.${extras.length ? ` Please also quote separately for: ${extras.join(", ")}.` : ""}`)}>Ask about this offer</button><a href={CHRISTMAS_PATH}>Full terms</a></div>
        </div>
      </div>
    </section>}

    <section className="home-work home-width home-section" id="work" aria-labelledby="work-title">
      <div className="home-section-intro"><div><p className="home-eyebrow">REAL JOBS. REAL RESULTS.</p><h2 id="work-title">The difference is<br /><em>in the driveway.</em></h2></div><p>Our own job photos, straight from the phone. Take a look at the work we do.</p></div>
      <div className="home-job-pair">{(["before", "after"] as const).map((photoStage) => <figure key={photoStage}><div className="home-job-image"><JobImage prefix="driveway" stage={photoStage} /><span className="home-photo-label">{photoStage === "before" ? "BEFORE" : "AFTER"}</span></div><figcaption>{photoStage === "before" ? "Before cleaning, with the equipment set up." : "After cleaning, photographed from further back."}</figcaption></figure>)}</div>
      <div className="home-work-bottom"><p>Cleaning lifts surface grime. Existing cracks and permanent marks may remain.</p><a className="home-text-button" href="/gallery">See all job photos</a></div>
      <aside className="home-reviews" aria-label="Google reviews"><div><p className="home-eyebrow">FROM OUR CUSTOMERS</p><h3>A local business.<br /><em>Your word makes a difference.</em></h3><p>Read our Google reviews, or leave an honest review if we’ve cleaned your place.</p></div><div className="home-review-actions"><a className="home-button" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">Read Google reviews<span className="sr-only"> (opens in a new tab)</span></a><a className="home-call" href="/review" target="_blank" rel="noopener noreferrer">Leave a review<span className="sr-only"> (opens in a new tab)</span></a></div></aside>
    </section>

    <section className="home-quote home-width home-section" id="quote" aria-labelledby="quote-title">
      <div className="home-quote-copy"><p className="home-eyebrow">LET’S GET IT CLEAN</p><h2 id="quote-title">Ready to freshen up<br /><em>your place?</em></h2><p>Tell us what needs cleaning and your suburb. Add a few photos if you can, or ask us about an inspection. We’ll get back to you to discuss the job.</p>
        <ol className="home-steps"><li><span>1</span>Send your details and any photos.</li><li><span>2</span>We assess the job and confirm your quote.</li><li><span>3</span>Agree a time, and we’ll get it clean.</li></ol>
        <div className="home-direct"><a href="tel:0411076785">0411 076 785</a><a href="mailto:hi@nopressure.au">hi@nopressure.au</a><span>Gold Coast &amp; surrounding suburbs</span></div>
        <a className="home-messenger" href="https://m.me/61588346376881" target="_blank" rel="noopener noreferrer">Prefer Messenger? Message us<span className="sr-only"> (opens in a new tab)</span></a>
      </div>
      <QuoteForm appearance="light" selection={selection} />
    </section>
  </div>;
}
