import Link from "next/link";
import QuoteForm from "@/components/QuoteForm";
import { CHRISTMAS_MESSAGE, isChristmasClosed } from "@/lib/christmas-promotion";

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ promotion?: string | string[] }> }) {
  const { promotion } = await searchParams;
  const initialMessage = promotion === "christmas-double-clean" && !isChristmasClosed(Date.now()) ? CHRISTMAS_MESSAGE : "";
  return <div className="home-experience inner-page contact-page">
    <div className="home-width">
      <Link href="/" className="home-text-button inner-page-back">Back to the homepage</Link>
      <section id="quote" aria-labelledby="contact-page-title">
        <div className="inner-page-intro contact-page-intro">
          <p className="home-eyebrow">CONTACT NO PRESSURE</p>
          <h1 id="contact-page-title">Get a free quote.<br /><em>Let’s freshen up your place.</em></h1>
          <p>Send through a few details and we’ll get back to you to discuss the job. Include your suburb and what needs cleaning, and add a few photos if you can.</p>
        </div>
        <div className="contact-page-grid">
          <QuoteForm initialMessage={initialMessage} appearance="light" />
          <aside className="contact-details home-paper" aria-labelledby="direct-contact-title">
            <p className="home-eyebrow">PREFER A QUICK CHAT?</p>
            <h2 id="direct-contact-title">We’re here<br /><em>to help.</em></h2>
            <div className="home-direct"><a className="contact-phone" href="tel:0411076785">0411 076 785</a><a href="mailto:hi@nopressure.au">hi@nopressure.au</a><span>Gold Coast &amp; surrounding suburbs</span></div>
            <a className="home-messenger" href="https://m.me/61588346376881" target="_blank" rel="noopener noreferrer">Prefer Messenger? Message us<span className="sr-only"> (opens in a new tab)</span></a>
            <div className="contact-next"><h3>What happens next</h3><ol className="home-steps"><li><span>1</span>Send your request and any photos.</li><li><span>2</span>We review the details and discuss the job.</li><li><span>3</span>You receive your quote before booking.</li></ol></div>
            <p className="contact-no-obligation">No obligation. We confirm the work and price with you before booking.</p>
          </aside>
        </div>
      </section>
    </div>
  </div>;
}
