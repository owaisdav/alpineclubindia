import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/shared/page-header";
import { Button } from "@/components/ui/button";
import { site } from "@/data/site";

export const metadata: Metadata = {
  title: "Our Promise | Adventure & Safety",
  description:
    "We believe the greatest adventures begin with confidence. Responsible mountain practices, certified guiding, and an uncompromised commitment to safety.",
  alternates: { canonical: "/our-promise" },
  openGraph: {
    title: "Our Promise | Adventure & Safety",
    description:
      "We believe the greatest adventures begin with confidence. Responsible mountain practices, certified guiding, and an uncompromised commitment to safety.",
    url: "/our-promise",
    images: [
      {
        url: `${site.url}/images/hero/home-page-image.jpeg`,
        width: 1600,
        height: 900,
        alt: "Our Promise Alpine Club India",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Promise | Adventure & Safety",
    description:
      "We believe the greatest adventures begin with confidence. Responsible mountain practices, certified guiding, and an uncompromised commitment to safety.",
    images: [`${site.url}/images/hero/home-page-image.jpeg`],
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
    { "@type": "ListItem", position: 2, name: "Our Promise", item: `${site.url}/our-promise` },
  ],
};

export default function OurPromisePage() {
  const whatsappHref = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    "Hello Alpine Club India! I read your promise and would love to discuss planning an authentic Himalayan trip."
  )}`;

  return (
    <div className="min-h-screen bg-neutral-50/50">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      {/* Page Header */}
      <PageHeader
        title="Our Promise"
        subtitle="Adventure Without Limits. Safety Without Compromise."
        image="/images/hero/gulmarg-hero.jpg"
        imageAlt="Snow covered peaks under clear blue sky"
      />

      {/* Main Promise Section */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <span className="font-heading text-xs font-bold uppercase tracking-widest text-brand">
                Alpine Club India
              </span>
              <h2 className="mt-3 font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-neutral-950">
                Our Promise
              </h2>

              <div className="mt-6 rounded-2xl border border-neutral-200 bg-neutral-50/80 p-5">
                <p className="font-heading text-lg sm:text-xl font-bold text-brand leading-snug">
                  Adventure Without Limits. Safety Without Compromise.
                </p>
              </div>

              <div className="mt-6 text-base sm:text-lg leading-relaxed text-neutral-600 font-poppins">
                <p>
                  We believe the greatest adventures begin with confidence. From thrilling experiences to breathtaking destinations, your safety is our highest priority. With careful planning, responsible practices, and a passion for exploration, we ensure every journey is as safe as it is unforgettable. Because for us, the best adventure isn&apos;t just about reaching the destination—it&apos;s about returning with memories that last a lifetime.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  asChild
                  className="rounded-xl bg-brand px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-xs hover:bg-brand-deep"
                >
                  <Link href="/contact">
                    Plan Your Journey
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-neutral-900 shadow-xs hover:bg-neutral-50"
                >
                  Message Us on WhatsApp
                </a>
              </div>
            </div>

            <div className="relative aspect-4/3 w-full overflow-hidden rounded-3xl shadow-xl">
              <Image
                src="/images/destinations/sikkim/kangchenjunga.jpg"
                alt="Majestic Himalayan snow peaks"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Principles & Safety Standards Detail */}
      <section className="py-16 sm:py-20 bg-neutral-50/70 border-t border-neutral-200">
        <div className="mx-auto max-w-4xl px-5 sm:px-6 space-y-8">
          <div className="space-y-3">
            <span className="font-heading text-xs font-bold uppercase tracking-widest text-brand">
              The Alpine Club India Code
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-neutral-950">
              Our Safety Standards &amp; Guiding Commitments
            </h2>
          </div>

          <div className="space-y-5 font-poppins text-base leading-relaxed text-neutral-700">
            <p>
              At Alpine Club India, our promise is rooted in the harsh, majestic realities of the Himalayas. Mountains command humility, preparation, and unwavering respect. We believe adventure should inspire confidence, not recklessness. Whether guiding backcountry skiers down the steep powder bowls of Mount Apharwat or leading trekkers across remote high passes in Ladakh, Kashmir, and Sikkim, every expedition is built around meticulous risk management, conservative decision-making, and high-altitude safety standards.
            </p>
            <p>
              We never outsource your journey to third-party resellers or untrained handlers. Every route we operate is planned and led by local mountain guides who live in these valleys, understand seasonal weather windows, and hold high-altitude rescue and avalanche safety training. We equip our teams with comprehensive medical kits, emergency oxygen, satellite communication where permitted, and calibrated pulse oximeters to monitor acclimatization on multi-day itineraries.
            </p>
            <p>
              Our commitment extends to the mountain environments and alpine communities that welcome us. We adhere strictly to leave-no-trace wilderness practices, carrying out all non-biodegradable waste from remote camps and supporting local village economies. From homestays in Zanskar and horsemen in Sonamarg to local ski instructors in Gulmarg, we ensure tourism directly benefits the people whose mountain homes we explore.
            </p>
            <p>
              Explore our full story on our <Link href="/about" className="text-brand hover:underline font-semibold">About Us page</Link>, learn about our <Link href="/ski-guides" className="text-brand hover:underline font-semibold">certified ski guides</Link>, browse our guided <Link href="/packages" className="text-brand hover:underline font-semibold">Himalayan packages</Link>, explore the terrain at <Link href="/gulmarg-ski-resort" className="text-brand hover:underline font-semibold">Gulmarg Ski Resort</Link>, or <Link href="/contact" className="text-brand hover:underline font-semibold">contact our mountain team</Link> directly to discuss your upcoming journey.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}