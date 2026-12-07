import Button from "./Button";
import { GOOGLE_REVIEWS_URL } from "@/lib/google-reviews";

const reviewLinkClass = "inline-flex min-h-11 items-center justify-center gap-2 rounded-full text-sm font-medium text-white/80 underline decoration-white/30 underline-offset-4 transition-colors hover:text-np-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-np-gold";

export default function GoogleReviews({ invitation = false }: { invitation?: boolean }) {
  return (
    <aside aria-label={invitation ? "Leave a Google review" : "Google reviews"} className="mt-10 rounded-3xl border border-np-gold/25 bg-gradient-to-br from-white/[0.04] to-np-purple/[0.06] p-6 sm:p-8">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-np-gold">{invitation ? "THANKS FOR YOUR SUPPORT" : "ON GOOGLE"}</p>
          <h2 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">{invitation ? "Had your place cleaned by No Pressure?" : "Hear from our customers."}</h2>
          <p className="mt-2 text-sm leading-relaxed text-white/75">{invitation ? "A quick, honest Google review helps our local business. Thanks for your support." : "Take a look at our Google reviews, or share your experience if we’ve cleaned your place."}</p>
        </div>
        <div className="flex shrink-0 flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-6">
          {!invitation && <Button href={GOOGLE_REVIEWS_URL} variant="outline" target="_blank" rel="noopener noreferrer" className="text-sm">Read reviews on Google<span aria-hidden="true" className="ml-2">↗</span><span className="sr-only"> (opens in a new tab)</span></Button>}
          <a href="/review" target="_blank" rel="noopener noreferrer" className={reviewLinkClass}>{invitation ? "Leave a Google review" : "Leave a review"}<span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span></a>
        </div>
      </div>
    </aside>
  );
}
