import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Certified Ski Guides in Gulmarg",
  description:
    "Hire certified backcountry ski guides in Gulmarg. Local mountain leaders with avalanche safety training and powder guiding at $200 USD per day.",
  alternates: { canonical: "/ski-guides" },
  openGraph: {
    title: "Certified Ski Guides in Gulmarg",
    description:
      "Hire certified backcountry ski guides in Gulmarg. Local mountain leaders with avalanche safety training and powder guiding at $200 USD per day.",
    url: "/ski-guides",
    images: [
      {
        url: `${site.url}/images/ski/apharwat-peaks.jpg`,
        width: 1200,
        height: 630,
        alt: "Alpine Club India Ski Guides in Gulmarg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Certified Ski Guides in Gulmarg",
    description:
      "Hire certified backcountry ski guides in Gulmarg. Local mountain leaders with avalanche safety training and powder guiding at $200 USD per day.",
    images: [`${site.url}/images/ski/apharwat-peaks.jpg`],
  },
};

export default function SkiGuidesPage() {
  const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    "Hello Alpine Club India! I'd like to book a certified ski guide in Gulmarg ($200 USD per day) for my upcoming ski trip."
  )}`;

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "Our Ski Guides", item: `${site.url}/ski-guides` },
    ],
  };

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Certified Ski Guiding in Gulmarg",
    description:
      "Professional backcountry ski and snowboard guiding on Mount Apharwat, Gulmarg. Snowpack evaluation, terrain navigation, and avalanche safety.",
    provider: {
      "@type": "TravelAgency",
      name: site.name,
      url: site.url,
      telephone: site.phone,
      email: site.email,
    },
    offers: {
      "@type": "Offer",
      price: "200",
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        price: "200",
        priceCurrency: "USD",
        unitText: "DAY",
      },
    },
    areaServed: {
      "@type": "Place",
      name: "Gulmarg, Kashmir, India",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <PageHeader
        title="Our Ski Guides"
        subtitle="“Behind every great descent is a guide who knows when to go—and when not to.”"
        image="/images/ski/apharwat-peaks.jpg"
        imageAlt="Guide overlooking snow-covered ridges of Apharwat"
      />

      {/* Main Philosophy & Core Guiding Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white" id="local-experts">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <span className="font-heading text-xs font-bold uppercase tracking-widest text-brand">
                Alpine Club India
              </span>
              <h2 className="mt-3 font-heading text-3xl font-extrabold text-neutral-950 sm:text-4xl">
                Our Ski Guides
              </h2>

              {/* Guiding Principles Bullet Quotes */}
              <div className="mt-6 space-y-3">
                <div className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-4">
                  <p className="font-heading text-sm sm:text-base font-bold text-neutral-900 leading-snug">
                    • “Local knowledge. Expertly trained. Technical expertise. A safety-first mindset.”
                  </p>
                </div>
                <div className="rounded-xl border border-neutral-200 bg-neutral-50/70 p-4">
                  <p className="font-heading text-sm sm:text-base font-bold text-brand leading-snug">
                    • “Behind every great descent is a guide who knows when to go—and when not to.”
                  </p>
                </div>
              </div>

              {/* Description */}
              <div className="mt-6 space-y-4 text-base text-neutral-600 leading-relaxed font-poppins">
                <p>
                  Our qualified and experienced ski guides bring professional training, in-depth mountain knowledge, and a strong commitment to safety to every adventure. From evaluating snow conditions to navigating challenging terrain, they make informed decisions to help you explore the mountains with confidence.
                </p>
                <p>
                  We believe the greatest adventures aren&apos;t about taking unnecessary risks—they&apos;re about exploring the extraordinary with the right people by your side.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-xs hover:bg-brand-deep"
                >
                  Book Private Guide
                  <ArrowRight className="h-4 w-4" />
                </a>
                <Button
                  asChild
                  variant="outline"
                  className="rounded-xl border-neutral-300 text-xs font-bold uppercase tracking-wider text-neutral-900 hover:bg-neutral-100"
                >
                  <Link href="/gulmarg-ski-resort">Resort &amp; Slopes Guide</Link>
                </Button>
              </div>
            </div>

            <div className="relative aspect-4/3 w-full overflow-hidden rounded-3xl shadow-xl">
              <Image
                src="/images/about/founder.avif"
                alt="Alpine Club India mountain guide in winter gear"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {/* 200$ USD per day Tag */}
              <div className="absolute top-4 right-4 z-10 flex items-center gap-1.5 rounded-full bg-neutral-950/85 px-4 py-2 text-white shadow-xl backdrop-blur-md border border-white/20 sm:top-5 sm:right-5 sm:px-5 sm:py-2.5">
                <span className="font-heading text-sm font-extrabold tracking-tight text-white sm:text-base">
                  $200 USD
                </span>
                <span className="font-poppins text-xs font-medium text-neutral-300">
                  per day
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comprehensive Guiding Details & Avalanche Protocol */}
      <section className="py-16 sm:py-20 bg-neutral-50/70 border-t border-neutral-200">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 space-y-8">
          <div className="space-y-3">
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-brand">
              Professional Guiding Standards
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-neutral-950">
              Backcountry Ski Guiding on Mount Apharwat
            </h2>
          </div>

          <div className="space-y-5 font-poppins text-base leading-relaxed text-neutral-700">
            <p>
              Certified ski guiding on Mount Apharwat in Gulmarg, Kashmir is available at $200 USD per day with Alpine Club India. Our local mountain leaders are born and raised in the Pir Panjal mountains, combining intimate geographical knowledge of secret powder stashes with technical avalanche safety certifications and rescue training. Navigating high alpine terrain at nearly 4,000 metres requires ongoing snowpack evaluation, wind slab assessment, and precise route choice to avoid terrain traps.
            </p>
            <p>
              Each guided day begins with a morning snow safety briefing, transceiver battery check, and weather assessment before boarding the Gulmarg Gondola. Whether you are seeking untracked fall-line powder in the alpine bowls of Phase 2, steep chutes around Shark&apos;s Fin, or sheltered tree lines through Kongdoori and Baba Reshi on stormy days, your guide manages spacing, line selection, and emergency protocols. Guides also assist with local lift pass coordination and equipment fittings.
            </p>
            <p>
              Beyond descent leadership, our ski guides prioritize acclimatization pacing, group communication, and environmental stewardship across the Kashmir Himalayas. Every participant is required to carry standard avalanche safety gear—beacon, probe, and metal shovel—which our guides inspect prior to departure.
            </p>
            <p>
              Explore detailed mountain terrain on our <Link href="/gulmarg-ski-resort" className="text-brand hover:underline font-semibold">Gulmarg Ski Resort guide</Link>, read about off-piste options in our <Link href="/gulmarg-ski-resort/backcountry-skiing" className="text-brand hover:underline font-semibold">backcountry skiing notes</Link>, discover human-powered descents with <Link href="/gulmarg-ski-resort/ski-touring" className="text-brand hover:underline font-semibold">ski touring expeditions</Link>, compare all-inclusive <Link href="/packages" className="text-brand hover:underline font-semibold">Gulmarg ski packages</Link>, or <Link href="/contact" className="text-brand hover:underline font-semibold">contact our office</Link> to reserve private ski guides.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
