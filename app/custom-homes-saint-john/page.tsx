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
  title: "Custom Home Designer in Saint John, NB | Innova Design Studio",
  description:
    "Custom homes designed and permit-ready in Saint John, New Brunswick. Free price guide in about a minute, or book a free consult.",
};

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Custom Home Design",
  name: "Custom Home Design in Saint John, NB",
  provider: { "@type": "LocalBusiness", name: SITE_NAME, url: SITE_URL },
  areaServed: { "@type": "City", name: "Saint John" },
  url: `${SITE_URL}/custom-homes-saint-john`,
};

// Same four steps as the homepage
const steps = [
  { title: "Free consult", desc: "Tell us about your project, no obligation." },
  { title: "Site + bylaw review", desc: "We assess what's possible on your property." },
  { title: "Design + permitting", desc: "We design it and get it approved." },
  { title: "Ready to build", desc: "Construction-ready documents, handed off." },
];

const reasons = [
  "We work across Saint John and surrounding communities.",
  "We know the local bylaws and permit offices.",
  "We design for New Brunswick winters and local building practice.",
];

const proof = [
  { value: "300+", label: "homes delivered" },
  { value: "10+", label: "years designing" },
  { value: RATING, label: `on Google, ${REVIEW_COUNT} reviews` },
];

export default function CustomHomesSaintJohnPage() {
  return (
    <>
      <JsonLd data={serviceJsonLd} />
      <Header />
      <PageHero
        title="Custom Homes in Saint John, NB"
        // The intro sits below the photo: it's too long to read over the picture on a phone
        subtitle=""
        image="/images/portfolio/custom-homes-40.jpg"
        tall
        imagePosition="center 70%"
        imageAlt="Modern custom home with a wraparound covered deck"
      />

      <section className="mx-auto w-full max-w-2xl px-6 py-16 text-center sm:py-20">
        <p className="font-heading text-xl leading-relaxed text-ink sm:text-2xl">
          Innova designs custom homes in Saint John and across New Brunswick, from first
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
          Why Saint John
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

      {/* Permit facts supplied by Alexander, Dec 2026. The city can change these. */}
      <section className="border-t border-cream-300 bg-cream-100 py-16">
        <div className="mx-auto w-full max-w-3xl px-6">
          <h2 className="font-heading text-2xl font-bold text-ink sm:text-3xl">
            Building in Saint John
          </h2>
          <div className="mt-8 space-y-4 leading-relaxed text-ink/80">
            <p>
              The City of Saint John issues its own permits. They go through the One Stop
              Development Shop on the ground floor of City Hall, 15 Market Square.
            </p>
            <p>
              New construction and additions now use one combined Part 9 package, revised
              October 2026.
            </p>
            <p>
              Contact for permits:{" "}
              <a
                href="mailto:onestop@saintjohn.ca"
                className="font-bold text-ink hover:text-accent"
              >
                onestop@saintjohn.ca
              </a>
              , phone{" "}
              <a
                href="tel:+15066584455"
                className="whitespace-nowrap font-bold text-ink hover:text-accent"
              >
                506-658-4455
              </a>
              .
            </p>
            <p>
              Get the details from the source:{" "}
              <a
                href="https://saintjohn.ca/en/city-hall/permits-licenses-and-service-requests/renovating-repairs-or-building-something-new/building-new-home-or-renovating-existing-home/new"
                className="font-bold text-accent underline underline-offset-2 hover:opacity-80"
              >
                City of Saint John permits
              </a>
              .
            </p>
          </div>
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
