import type { Metadata } from "next";
import Container from "@/components/Container";

export const metadata: Metadata = {
  title: "Privacy Policy | No Pressure Exterior Specialists",
  description: "How No Pressure Exterior Specialists handles website and quote enquiry information.",
  alternates: { canonical: "/privacy-policy" },
};

const sections = [
  [
    "What we collect",
    [
      "When you request a quote, we collect the details you provide, such as your name, phone number, email address, suburb, requested service or driveway size, job details and any photos you choose to send. If you book, we may also collect your service address and records of the booking and payment.",
      "We collect this information from you through our website, Facebook or Instagram forms, phone, email or messages. When you use a Meta form, Meta may pre-fill details for you to review before you submit."
    ]
  ],
  [
    "How we use it",
    [
      "We use your information to respond to your enquiry, prepare a quote, arrange and deliver the work, handle payments and support, and keep business records. We use job photos you submit to understand and quote the work; we do not publish photos you send through the quote form. Please avoid including people, number plates or other unnecessary personal details in photos.",
      "Our website and hosting provider may process technical information, such as your IP address and browser details, to operate and protect the site and prevent spam."
    ]
  ],
  [
    "Who helps us handle it",
    [
      "Our website is hosted on Vercel, and Resend delivers website enquiries and any attached photos to our business inbox. If you use a Facebook or Instagram form, Meta processes the information and makes your submission available to us. Their own privacy policies also explain how they handle your information. These services may process information outside Australia.",
      "We may also share information when required by law."
    ]
  ],
  [
    "How we keep it and your choices",
    [
      "We take reasonable steps to protect the information we hold and keep it for as long as needed to handle enquiries, provide services, resolve issues or meet record-keeping obligations.",
      "You can ask us to access, correct or delete your information, or raise a privacy concern. Some records may need to be kept for business or legal reasons. If you prefer not to submit an online form, you can call us instead."
    ]
  ]
] as const;

export default function PrivacyPolicyPage() {
  return (
    <Container>
      <article className="mx-auto max-w-3xl space-y-8 py-12 text-base leading-relaxed text-white/80 sm:py-16">
        <header className="space-y-4">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">Privacy Policy</h1>
          <p>This policy explains how No Pressure Exterior Specialists (ABN 24 588 610 393) handles personal information when you visit nopressure.au, ask for a quote or book an exterior cleaning service.</p>
        </header>
        {sections.map(([heading, paragraphs]) => (
          <section key={heading} className="space-y-3">
            <h2 className="text-xl font-semibold text-white">{heading}</h2>
            {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </section>
        ))}
        <section className="space-y-3">
          <h2 className="text-xl font-semibold text-white">Contact</h2>
          <p>
            For privacy questions or requests, email <a className="text-np-gold underline" href="mailto:hi@nopressure.au">hi@nopressure.au</a>{" "}
            or call <a className="text-np-gold underline" href="tel:0411076785">0411 076 785</a>.
          </p>
        </section>
      </article>
    </Container>
  );
}
