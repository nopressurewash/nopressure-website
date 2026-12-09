import Link from "next/link";

const SERVICES = [
  {
    title: "Driveway pressure cleaning",
    label: "01 / DRIVEWAYS",
    bullets: ["Deep concrete cleaning", "Mould & grime removal", "Stain reduction where possible", "Fresh, even finish"],
    description: "Lift built-up dirt and grime from plain concrete and exposed aggregate, with pressure chosen for the surface and its condition.",
  },
  {
    title: "Footpaths & entryways",
    label: "02 / PATHS & PAVERS",
    bullets: ["Footpaths, paths and pavers", "High-traffic walkways", "Entry and porch areas", "Clean lines and contrast"],
    description: "Freshen up the spaces you walk through every day, from the front gate to the porch and outdoor access areas.",
  },
  {
    title: "Exterior house soft wash",
    label: "03 / HOUSE WASHING",
    bullets: ["Walls and exterior surfaces", "Low-pressure soft washing", "Mould and built-up dirt reduction", "Gentle on paintwork where suitable"],
    description: "Low-pressure washing for suitable house exteriors, with products and treatment chosen for the material and its condition.",
    note: "We do not offer roof cleaning at this time.",
  },
];

export default function ServicesPage() {
  return <div className="home-experience inner-page services-page">
    <div className="home-width">
      <Link href="/" className="home-text-button inner-page-back">Back to the homepage</Link>
      <section className="inner-page-intro home-paper" aria-labelledby="services-page-title">
        <p className="home-eyebrow">OUR SERVICES</p>
        <h1 id="services-page-title">Gold Coast pressure cleaning.<br /><em>Care for your place.</em></h1>
        <p>Professional cleaning for driveways, paths, patios and suitable house exteriors across Oxenford and the Gold Coast. Local service, quality equipment and free quotes.</p>
      </section>
      <div className="services-page-grid">
        {SERVICES.map(({ title, label, description, bullets, note }) => <article key={title} className="services-detail-card home-paper">
          <p className="home-eyebrow">{label}</p>
          <h2>{title}</h2>
          <p className="services-description">{description}</p>
          <ul>{bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
          {note && <p className="services-surface-note">{note}</p>}
        </article>)}
        <section className="services-process-card" aria-labelledby="services-process-title">
          <p className="home-eyebrow">HOW IT WORKS</p>
          <h2 id="services-process-title">Simple from<br /><em>start to finish.</em></h2>
          <ol className="home-steps">
            <li><span>1</span>Send photos, or ask about an inspection.</li>
            <li><span>2</span>We assess the job and confirm your quote.</li>
            <li><span>3</span>Agree a time, and we’ll get it clean.</li>
          </ol>
          <p className="services-price-note">Driveway packages from $169. Final quote depends on size, condition, access and treatment. Long or oversized driveways are quoted individually.</p>
          <div className="home-actions"><Link href="/contact#quote" className="home-button">Get a free quote</Link><a href="https://m.me/61588346376881" target="_blank" rel="noopener noreferrer" className="home-call">Message us<span className="sr-only"> (opens in a new tab)</span></a></div>
        </section>
      </div>
      <div className="services-proof-link"><p>Want to see the difference?</p><Link href="/gallery" className="home-text-button">View our real job photos</Link></div>
    </div>
  </div>;
}
