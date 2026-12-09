import Link from "next/link";
import Container from "./Container";


export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10">
      <Container>
        <div className="py-10 grid gap-8 md:grid-cols-3">
          <div className="flex flex-col items-start">
            <img
              src="/brand/hero-wordmark-web.png"
              alt="No Pressure Exterior Specialists"
              width="1400" height="229"
              style={{ height: 'auto', width: '280px', maxWidth: '100%', display: 'block', marginBottom: '24px' }}
              className="object-contain bg-transparent rounded-none select-none"
              draggable="false"
              loading="eager"
            />
            <div className="text-xs text-white/60 tracking-[0.25em] mb-2">
              EXTERIOR SPECIALISTS
            </div>
            <p className="text-sm text-white/70 mt-2 max-w-sm">
              Premium driveway, footpath and exterior cleaning. Gold Coast, Australia.
            </p>
          </div>

          <div className="text-sm">
            <div className="text-white/60 mb-3">Quick Links</div>
            <div className="flex flex-col gap-2">
              <Link href="/services" className="text-white/80 hover:text-white">Services</Link>
              <Link href="/gallery" className="text-white/80 hover:text-white">Gallery</Link>
              <Link href="/contact" className="text-white/80 hover:text-white">Contact / Quote</Link>
              <a href="/review" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded text-white/80 hover:text-np-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-np-gold">Leave a Google review<span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
              <Link href="/privacy-policy" className="text-white/70 hover:text-np-gold">Privacy Policy</Link>
              <Link href="/christmas-double-clean-terms" className="text-white/70 hover:text-np-gold">Christmas Promotion Terms &amp; Conditions</Link>
            </div>
          </div>

          <div className="text-sm">
            <div className="text-white/60 mb-3">Contact</div>
            <div className="flex flex-col gap-2 text-white/80">
              <a className="hover:text-white" href="tel:0411076785">0411 076 785</a>
              <a className="hover:text-white" href="mailto:hi@nopressure.au">hi@nopressure.au</a>
              <a className="hover:text-white" href="https://nopressure.au">nopressure.au</a>
            </div>
          </div>
        </div>

        <div className="py-5 text-center text-xs text-white/50 space-y-1">
          <div>No Pressure Exterior Specialists — ABN: 24 588 610 393</div>
          <div>© {new Date().getFullYear()} No Pressure. All rights reserved.</div>
        </div>
      </Container>
    </footer>
  );
}
