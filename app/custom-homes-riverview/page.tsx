import type { Metadata } from "next";
import Header from "../components/Header";
import Footer from "../components/Footer";
import PageHero from "../components/PageHero";
import JsonLd from "../components/JsonLd";
import { CALCULATOR_URL } from "../components/CalculatorCta";
import { RATING, REVIEW_COUNT } from "../lib/reviews";
import {
  SITE_URL,
  SITE_NAME,
  SITE_PHONE,
  SITE_PHONE_DISPLAY,
  SITE_EMAIL,
} from "../lib/site";

// City page copy rules: no design fees or price ranges, no timelines, no em dashes,
// and no local facts (neighbourhoods, permit details, project counts) that aren't confirmed.

export const metadata: Metadata = {
  title: "Custom Home Designer in Riverview, NB | Innova Design Studio",
  description:
    "Custom homes designed and permit-ready in Riverview, New Brunswick. Free price guide in about a minute, or book a free consult.",
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Custom Home Design",
  name: "Custom Home Design in Riverview, NB",
  provider: { "@type": "LocalBusiness", name: SITE_NAME, url: SITE_URL },
  areaServed: { "@type": "City", name: "Riverview" },
  url: `${SITE_URL}/custom-homes-riverview`,
};

// Same four steps as the homepage
const steps = [
  { title: "Free consult", desc: "Tell us about your project, no obligation." },
  { title: "Site + bylaw review", desc: "We assess what's possible on your property." },
  { title: "Design + permitting", desc: "We design it and get it approved." },
  { title: "Ready to build", desc: "Construction-ready documents, handed off." },
];

const reasons = [
  "We work across Riverview and surrounding communities.",
  "We know the local bylaws and permit offices.",
  "We design for New Brunswick winters and local building practice.",
];

// Verified Riverview permit facts (supplied by Alexander). Don't add to them.
const PLAN360_URL = "https://www.plan360.ca/permits/checklist/new-residential-construction";

const newBuildNeeds = [
  "A PID and civic address.",
  "A site plan with setbacks and drainage.",
  "A full scaled drawing set.",
];

const proof = [
  { value: "300+", label: "homes delivered" },
  { value: "10+", label: "years designing" },
  { value: RATING, label: `on Google, ${REVIEW_COUNT} reviews` },
];

export default function CustomHomesRiverviewPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <Header />
      <PageHero
        title="Custom Homes in Riverview, NB"
        // The intro sits below the photo: it's too long to read over the picture on a phone
        subtitle=""
        image="/images/portfolio/custom-homes-40.jpg"
        tall
        imagePosition="center 70%"
        imageAlt="Modern custom home with a wraparound covered deck"
      />

      <section className="mx-auto w-full max-w-2xl px-6 py-16 text-center sm:py-20">
        <p className="font-heading text-xl leading-relaxed text-ink sm:text-2xl">
          Innova designs custom homes in Riverview and across New Brunswick, from first
          sketch to permit-ready construction drawings.
        </p>
        <p className="mx-auto mt-6 max-w-lg text-ink/60">
          We handle site and bylaw assessment, design, and permitting, so what we design is
          what gets approved and built.
        </p>
      </section>

      <section className="border-b border-cream-300 bg-ink px-6 py-10">
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <h2 className="font-heading text-xl font-bold text-white sm:text-2xl">
              What will your home cost to build?
            </h2>
            <p className="mt-2 max-w-md text-sm text-white/70">
              Our calculator is built from real local contractor pricing. It&apos;s a
              starting point, not a quote.
            </p>
          </div>
          <a
            href={CALCULATOR_URL}
            className="shrink-0 rounded-none bg-accent px-8 py-4 text-sm font-bold tracking-wide text-white shadow-lg transition-opacity hover:opacity-90"
          >
            Free price guide in about a minute
          </a>
        </div>
      </section>

      <section className="border-b border-cream-300 bg-cream-100 px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <h2 className="font-heading text-2xl font-bold sm:text-3xl">How it works</h2>
          <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title} className="border-t-2 border-ink/10 pt-6">
                <div
                  className="font-heading text-4xl font-bold text-ink/15 sm:text-5xl"
                  aria-hidden="true"
                >
                  0{i + 1}
                </div>
                <p className="mt-4 font-heading font-bold">{step.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{step.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto w-full max-w-3xl px-6 py-16">
        <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
          Why Riverview
        </h2>
        <ul className="mt-8 space-y-4">
          {reasons.map((reason) => (
            <li key={reason} className="flex gap-3 leading-relaxed text-ink/80">
              <span className="font-bold text-accent" aria-hidden="true">
                ✓
              </span>
              <span>{reason}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="border-t border-cream-300 bg-cream-100 py-16">
        <div className="mx-auto w-full max-w-3xl px-6">
          <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
            Building in Riverview
          </h2>
          <p className="mt-5 leading-relaxed text-ink/70">
            In Riverview, permits are issued by Plan360, the Southeast Regional Service
            Commission. They don&apos;t come from the Town of Riverview itself.
          </p>
          <p className="mt-4 leading-relaxed text-ink/70">
            Plan360 has separate checklists for new residential construction and for
            additions and renovations.
          </p>
          <p className="mt-6 font-bold text-ink">A new build needs:</p>
          <ul className="mt-4 grid gap-6 sm:grid-cols-3">
            {newBuildNeeds.map((item) => (
              <li key={item} className="border-t-2 border-ink/10 pt-4 leading-relaxed text-ink/70">
                {item}
              </li>
            ))}
          </ul>
          <a
            href={PLAN360_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block font-bold text-accent underline underline-offset-2 hover:opacity-80"
          >
            Plan360 permits
          </a>
        </div>
      </section>

      <section className="border-y border-cream-300 bg-cream-50 px-6 py-8">
        <ul className="mx-auto flex max-w-4xl flex-col items-center justify-center gap-8 text-center sm:flex-row sm:gap-16">
          {proof.map((item) => (
            <li key={item.value}>
              <span className="block font-heading text-3xl font-bold text-ink sm:text-4xl">
                {item.value}
              </span>{" "}
              <span className="mt-1 block text-sm text-ink/60">{item.label}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-cream-100 px-6 py-20 text-center">
        <h2 className="font-heading text-2xl font-bold sm:text-3xl">
          Let&apos;s talk about your home.
        </h2>
        <a
          href="/contact"
          className="mt-8 inline-block rounded-none bg-accent px-8 py-4 text-sm font-bold tracking-wide text-white shadow-lg transition-opacity hover:opacity-90"
        >
          Book a free consult, no obligation
        </a>
        <p className="mt-6 text-sm text-ink/70">
          Phone:{" "}
          <a href={`tel:${SITE_PHONE}`} className="font-bold text-ink hover:text-accent">
            {SITE_PHONE_DISPLAY}
          </a>
        </p>
        <p className="mt-2 text-sm text-ink/70">
          Email:{" "}
          <a href={`mailto:${SITE_EMAIL}`} className="font-bold text-ink hover:text-accent">
            {SITE_EMAIL}
          </a>
        </p>
      </section>

      <Footer />
    </>
  );
}
