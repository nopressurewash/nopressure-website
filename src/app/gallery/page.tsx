import Link from "next/link";
import DrivewayPhotos from "@/components/DrivewayPhotos";
import { GOOGLE_REVIEWS_URL } from "@/lib/google-reviews";

export default function GalleryPage() {
  return <div className="home-experience gallery-experience">
    <div className="home-width">
      <Link href="/#work" className="home-text-button gallery-back">Back to the homepage</Link>
      <section className="gallery-intro home-paper" aria-labelledby="gallery-title">
        <p className="home-eyebrow">OUR WORK</p>
        <h1 id="gallery-title">Real work.<br /><em>See the difference.</em></h1>
        <p>Before and after our driveway cleans. Our original job photos, with a closer look just a tap away.</p>
      </section>
      <article className="gallery-project" aria-labelledby="exposed-aggregate-project">
        <div className="home-section-intro"><div><p className="home-eyebrow">01 / EXPOSED AGGREGATE</p><h2 id="exposed-aggregate-project">A brighter finish.<br /><em>A better first impression.</em></h2></div><p>A fresh clean for this exposed aggregate driveway, lifting built-up surface grime and bringing the lighter finish back into view.</p></div>
        <DrivewayPhotos showLink={false} appearance="light" />
      </article>
      <article className="gallery-project" aria-labelledby="driveway-project">
        <div className="home-section-intro"><div><p className="home-eyebrow">02 / CONCRETE DRIVEWAY</p><h2 id="driveway-project">A fresh start<br /><em>for the front of home.</em></h2></div><p>Cleaning lifted built-up surface grime from the driveway. Existing cracks and the darker strip at the front remain visible. Cleaning does not repair concrete or guarantee removal of permanent stains.</p></div>
        <DrivewayPhotos showLink={false} project="concrete" appearance="light" />
      </article>
      <aside className="home-reviews" aria-label="Google reviews"><div><p className="home-eyebrow">THANKS FOR YOUR SUPPORT</p><h3>Had your place cleaned<br /><em>by No Pressure?</em></h3><p>A quick, honest Google review helps our local business. Thanks for your support.</p></div><div className="home-review-actions"><a href="/review" target="_blank" rel="noopener noreferrer" className="home-button">Leave a Google review<span className="sr-only"> (opens in a new tab)</span></a><a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="home-call">Read our reviews<span className="sr-only"> (opens in a new tab)</span></a></div></aside>
      <section className="gallery-enquire home-paper" aria-labelledby="gallery-enquire-title"><div><p className="home-eyebrow">YOUR PLACE NEXT?</p><h2 id="gallery-enquire-title">Let’s freshen up<br /><em>your driveway.</em></h2></div><div className="home-actions"><Link href="/#quote" className="home-button">Get a free quote</Link><a href="tel:0411076785" className="home-call">Call 0411 076 785</a></div></section>
    </div>
  </div>;
}
