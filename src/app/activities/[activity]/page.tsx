import { ItineraryButton } from "@/components/forms/itinerary-button";
import { PageHeader } from "@/components/shared/page-header";
import type { ActivityOption } from "@/data/itinerary-context";
import { site } from "@/data/site";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

interface ActivityPageProps {
  params: Promise<{ activity: string }>;
}

interface ActivityDetail {
  title: string;
  subtitle: string;
  leadBold?: string;
  heroImage: string;
  description: string[];
  highlights: string[];
  gearNeeded: string[];
  destinationFilter: string;
  extraContent?: {
    heading: string;
    paragraphs: string[];
  }[];
}

const activityData: Record<string, ActivityDetail> = {
  trekking: {
    title: "Trekking",
    subtitle: "The Indian Himalayas are a true paradise for alpine enthusiasts.",
    leadBold: "The Indian Himalayas are a true paradise for alpine enthusiasts.",
    heroImage: "/images/destinations/sikkim/kangchenjunga.jpg",
    description: [
      "The Indian Himalayas represent an extraordinary world of mountains, shaped by ancient geological forces, glaciers, rivers and changing climatic conditions. Stretching from the western Himalayan landscapes of Kashmir and Ladakh to the eastern mountains of Sikkim and Arunachal Pradesh, this vast region contains some of India's most spectacular natural environments.",
      "High mountain summits rise above deep valleys, while alpine lakes, coniferous forests, wildflower meadows and glacier-fed rivers create diverse landscapes. These mountain environments support rich biodiversity and provide opportunities for trekking, hiking, skiing, mountaineering and high-altitude exploration.",
      "Alpine Club India introduces the major Himalayan mountain regions, highlighting their geographical features, important peaks, natural attractions and adventure potential.",
    ],
    highlights: [
      "Goechala Pass (4,940 m) eye-level view of Kangchenjunga",
      "Kashmir Great Lakes (Vishansar, Gadsar, Gangabal)",
      "Markha Valley & Kang Yatse II base camp in Ladakh",
      "High ridge camps at Tshoka, Dzongri, and Nichnai",
      "Comprehensive medical kits, pulse oximeters, and emergency oxygen",
    ],
    gearNeeded: [
      "High-ankle waterproof trekking boots with good tread",
      "Down jacket (-10°C rated) and thermal base layers",
      "Four-season sleeping bag (rental available)",
      "Trekking poles with snow/mud baskets",
      "UV400 Category 3/4 alpine sunglasses",
    ],
    destinationFilter: "sikkim",
    extraContent: [
      {
        heading: "Himalayan Trekking Expeditions & Route Planning",
        paragraphs: [
          `Himalayan trekking expeditions with Alpine Club India span premier mountain routes across Kashmir, Ladakh, and Sikkim. Trekking in the Himalayas requires careful preparation, structured acclimatization schedules, and experienced mountain guides who understand changing weather patterns and high-altitude trail conditions. From the alpine lakes of Kashmir to the stark high-desert trails of Ladakh and the sacred ridges beneath Kangchenjunga in Sikkim, each region offers distinct geographical features, varied trail difficulty, and unique cultural encounters.`,
          `Our certified mountain leaders manage comprehensive expedition logistics including wilderness camps, porters, pack horses, nutritious mountain meals, pulse oximeters, and emergency medical kits. Travelers should consult a doctor and acclimatise properly before undertaking strenuous multi-day high passes. Proper gear including broken-in high-ankle waterproof boots, four-season sleeping bags, thermal base layers, and UV400 alpine sunglasses are vital for safety across varying temperatures.`,
          `Plan your journey by exploring our <a href="/packages" className="text-brand hover:underline font-semibold">Himalayan tour packages</a>, read our comprehensive <a href="/destinations/kashmir" className="text-brand hover:underline font-semibold">Kashmir destination guide</a>, discover trans-Himalayan trails in our <a href="/destinations/ladakh" className="text-brand hover:underline font-semibold">Ladakh trekking region</a>, or check our <a href="/destinations/sikkim" className="text-brand hover:underline font-semibold">Sikkim mountain guide</a>. You can also <a href="/contact" className="text-brand hover:underline font-semibold">contact our mountain desk</a> to customize private departures.`
        ]
      }
    ]
  },
  hiking: {
    title: "Hiking",
    subtitle: "One trail. Endless possibilities.",
    leadBold: "One trail. Endless possibilities.",
    heroImage: "/images/destinations/kashmir/pahalgam.jpg",
    description: [
      "The Himalayas of India offer everything a hiker could dream of, from scenic mountain trails and lush green valleys to snow-capped peaks, pristine alpine lakes, and breathtaking panoramic views. Whether you're a beginner seeking peaceful nature walks or an experienced adventurer looking for challenging high-altitude treks, the Indian Himalayas promise unforgettable experiences at every turn. Discover the beauty of the mountains, immerse yourself in nature, and embark on an adventure that will stay with you forever.",
    ],
    highlights: [
      "Aru to Lidderwat meadow day hike in Pahalgam",
      "Kongdoori ridge to Khilanmarg wildflowers walk",
      "Thajiwas Glacier foot-trail in Sonamarg",
      "Yuksom coronation trail and Dubdi monastery in Sikkim",
      "Sham Valley gentle village walks and apricot orchard trails",
    ],
    gearNeeded: [
      "Comfortable trail walking shoes or lightweight boots",
      "Breathable daypack (20–30L) with rain cover",
      "Fleece jacket and windproof shell",
      "Reusable water bottle and sunscreen",
      "Camera or smartphone with extra power bank",
    ],
    destinationFilter: "kashmir",
    extraContent: [
      {
        heading: "Alpine Day Hiking & Gentle Trail Adventures",
        paragraphs: [
          `Alpine hiking in the Indian Himalayas provides the perfect gateway for nature lovers, families, and outdoor enthusiasts who want to experience the grandeur of the mountains on well-marked day trails without committing to strenuous high-pass expeditions. Guided day hikes allow walkers to explore pine-scented valleys, cascading mountain streams, pastoral shepherd meadows, and panoramic ridges while returning to comfortable lodge or hotel accommodations each evening.`,
          `Key hiking regions across Kashmir, Ladakh, and Sikkim feature diverse terrain tailored to different fitness levels. In Kashmir, gentle meadow walks connect Aru to Lidderwat in Pahalgam, the wildflower slopes of Khilanmarg above Gulmarg, and the foot of Thajiwas Glacier in Sonamarg. In Ladakh, the lower Sham Valley offers culturally rich day hikes through tranquil apricot orchards and ancient whitewashed villages. In Sikkim, historic forest paths around Yuksom lead through mossy rainforests to centuries-old Buddhist monasteries.`,
          `Preparation for day hiking requires comfortable trail shoes with sturdy grip, a lightweight daypack, windproof layers, sun protection, and plenty of water. Plan your hiking itinerary alongside our <a href="/destinations/kashmir" className="text-brand hover:underline font-semibold">Kashmir travel guide</a>, explore winter options with <a href="/activities/winter-hiking" className="text-brand hover:underline font-semibold">guided winter snow hiking</a>, check our complete <a href="/packages" className="text-brand hover:underline font-semibold">Himalayan hiking packages</a>, or <a href="/contact" className="text-brand hover:underline font-semibold">contact our local guides</a> for personalized day walk recommendations.`
        ]
      }
    ]
  },
  "winter-hiking": {
    title: "Winter Snow Hiking & Snowshoeing",
    subtitle: "Silent frozen pine forests, snowshoe ridge walks, and magical sub-zero Himalayan landscapes.",
    heroImage: "/images/destinations/kashmir/gulmarg.jpg",
    description: [
      "When snow blankets Gulmarg and the higher valleys, the mountains take on a profound, serene stillness. Winter hiking and snowshoeing allows non-skiers and adventure enthusiasts to access frozen waterfalls, high pine glades, and dramatic ridge viewpoints.",
      "We provide modern MSR snowshoes, insulated gaiters, and adjustable poles. Guided by our winter mountain leaders, you will follow safe routes away from avalanche paths, ending your day around blazing wood bonfires with hot kahwa.",
    ],
    highlights: [
      "Snowshoe treks from Tangmarg pine woods to Gulmarg meadow",
      "Kongdoori snow park and frozen alpine stream traverses",
      "Drung frozen waterfall day walk with giant icicle formations",
      "Bonfire evenings in heated alpine chalets",
      "Wildlife tracking in snow-covered pine glades",
    ],
    gearNeeded: [
      "Insulated, waterproof winter boots",
      "Waterproof ski pants and down jacket",
      "MSR Snowshoes & trekking poles (provided)",
      "Thermal gloves, fleece beanie, and neck gaiter",
      "Snow goggles or polarized sunglasses",
    ],
    destinationFilter: "gulmarg",
    extraContent: [
      {
        heading: "Guided Winter Snowshoeing & Frozen Trail Safety",
        paragraphs: [
          `Winter hiking and guided snowshoeing in Gulmarg and the Kashmir valley open up a magical sub-zero wilderness accessible to non-skiers and winter walking enthusiasts. When heavy winter storms blanket Mount Apharwat and the Pir Panjal range in deep maritime-dry snow, walking with modern snowshoes distributes your weight evenly, allowing effortless flotation over deep powder drifts without sinking into the snowpack.`,
          `Accompanied by certified local mountain guides, winter hikers explore serene snow-covered pine forests, frozen stream valleys, and scenic ridge viewpoints well away from avalanche terrain. Popular routes include the gentle winter walk through Tangmarg pine woods to the Gulmarg plateau, scenic snowshoe loops around the Kongdoori alpine meadow beneath Phase 1 of the gondola, and day excursions to the dramatic frozen waterfall at Drang with its colossal hanging icicle formations.`,
          `Every winter outing prioritizes cold-weather safety, windproof insulated clothing, waterproof boots, thermal layers, and expert local trail selection. Combine your snowshoe adventure with a visit to <a href="/gulmarg-ski-resort" className="text-brand hover:underline font-semibold">Gulmarg Ski Resort</a>, hire private instruction through our <a href="/ski-guides" className="text-brand hover:underline font-semibold">certified ski guides</a>, view winter departures among our <a href="/packages" className="text-brand hover:underline font-semibold">guided winter packages</a>, or <a href="/contact" className="text-brand hover:underline font-semibold">message our mountain desk</a> to arrange snowshoe rentals and guided walks.`
        ]
      }
    ]
  },
  expeditions: {
    title: "Trans-Himalayan Expeditions & Safaris",
    subtitle: "Overland 4x4 safaris, high-pass motorcycle tours, and remote mountaineering expeditions.",
    heroImage: "/images/tours/ladakh-bike-expedition/cover.jpg",
    description: [
      "For those who crave vast horizons and remote wild country. Our expeditions cross the highest motorable passes on the planet, including Khardung La (17,582 ft) and Chang La (17,590 ft), skirting high-altitude saltwater lakes like Pangong Tso and Tso Moriri.",
      "Choose between riding Royal Enfield Himalayan motorcycles with dedicated backup mechanics or traveling in expedition-prepared 4x4 SUVs with oxygen support and vetted high-altitude logistics.",
    ],
    highlights: [
      "Cross Khardung La (17,582 ft) into the Nubra Valley",
      "Camping beside the shifting turquoise waters of Pangong Tso",
      "Suru Valley expedition base beneath Nun (7,135 m) and Kun (7,077 m)",
      "Double-humped camel desert dunes of Hunder",
      "Zanskar Valley gorges and clifftop monasteries",
    ],
    gearNeeded: [
      "Full motorcycle protective armor / all-weather riding jacket",
      "Heavy-duty windproof riding gloves and thermal liners",
      "Full-face helmet and clear/tinted visors",
      "Thermal sleeping liner and insulated water flask",
      "Personal medical kit and hydration bladder",
    ],
    destinationFilter: "ladakh",
    extraContent: [
      {
        heading: "Trans-Himalayan Overland Routes & High-Altitude Logistics",
        paragraphs: [
          `Trans-Himalayan overland expeditions and high-pass mountain safaris represent the pinnacle of adventure travel across Ladakh, Zanskar, and Kashmir. Crossing the highest motorable passes in the world requires specialized logistical coordination, high-clearance expedition vehicles, backup mechanical support, and seasoned local drivers and wilderness leaders who understand high-altitude road conditions and remote mountain environments.`,
          `Overland routes take adventurers through stark trans-Himalayan cold deserts, along the roaring Indus and Shyok rivers, and across iconic passes including Khardung La (17,582 ft) and Chang La (17,590 ft) into the Nubra Valley and the high saltwater shores of Pangong Tso and Tso Moriri. Expeditions beneath the giant 7,000-metre massifs of Nun and Kun in the Suru Valley and through the dramatic gorges of Zanskar offer raw exploration combined with ancient Tibetan Buddhist monastery culture.`,
          `Because high-altitude travel involves sleeping at elevations above 3,500 metres, travelers should consult a doctor and acclimatise properly upon arrival in Leh. All our expedition departures include certified high-altitude safety support, oxygen cylinders, first aid kits, and vetted homestay or deluxe camp accommodations. Discover our comprehensive <a href="/destinations/ladakh" className="text-brand hover:underline font-semibold">Ladakh overland guide</a>, compare multi-day routes in our <a href="/packages" className="text-brand hover:underline font-semibold">Himalayan expedition packages</a>, or <a href="/contact" className="text-brand hover:underline font-semibold">contact our expedition planners</a>.`
        ]
      }
    ]
  },
};

export function generateStaticParams() {
  return Object.keys(activityData).map((slug) => ({ activity: slug }));
}

export async function generateMetadata({
  params,
}: ActivityPageProps): Promise<Metadata> {
  const { activity } = await params;
  const data = activityData[activity];
  if (!data) return { title: "Activity Not Found" };

  const activityTitles: Record<string, string> = {
    trekking: "Trekking in the Himalayas",
    hiking: "Alpine Hiking in the Himalayas",
    "winter-hiking": "Winter Hiking & Snowshoeing in Gulmarg | Alpine Club India",
    expeditions: "Trans-Himalayan Expeditions in Ladakh | Alpine Club India",
  };

  const pageTitle = activityTitles[activity] || `${data.title} in the Himalayas`;
  const isAbsolute = activity === "winter-hiking" || activity === "expeditions";
  const titleObj = isAbsolute ? { absolute: pageTitle } : pageTitle;

  const activityDescriptions: Record<string, string> = {
    trekking:
      "Explore guided Himalayan trekking expeditions across Kashmir, Ladakh, and Sikkim with Alpine Club India. Discover high passes, alpine lakes, and remote trails.",
    hiking:
      "Discover scenic day hikes and alpine ridge walks across Kashmir and the Himalayas with local mountain guides. Book customized routes with Alpine Club India.",
    "winter-hiking":
      "Experience guided winter hiking and snowshoe treks through frozen pine forests and snow-covered valleys in Gulmarg and Kashmir with Alpine Club India.",
    expeditions:
      "Join trans-Himalayan overland expeditions and high-altitude mountain safaris across Ladakh and Kashmir with seasoned local guides at Alpine Club India.",
  };

  const pageDesc =
    activityDescriptions[activity] ||
    (data.subtitle.length >= 130 && data.subtitle.length <= 160
      ? data.subtitle
      : `${data.subtitle} Plan your Himalayan adventure with certified local guides at Alpine Club India.`);

  return {
    title: titleObj,
    description: pageDesc,
    alternates: { canonical: `/activities/${activity}` },
    openGraph: {
      title: pageTitle,
      description: pageDesc,
      url: `/activities/${activity}`,
      images: [{ url: data.heroImage }],
    },
  };
}

export default async function ActivityDetailPage({ params }: ActivityPageProps) {
  const { activity } = await params;
  const data = activityData[activity];
  if (!data) notFound();

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${site.url}/` },
      { "@type": "ListItem", position: 2, name: "Activities", item: `${site.url}/activities` },
      { "@type": "ListItem", position: 3, name: data.title, item: `${site.url}/activities/${activity}` },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <PageHeader
        title={data.title}
        subtitle={data.subtitle}
        image={data.heroImage}
        imageAlt={data.title}
      />

      {/* Description & Highlights */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-start">
            <div>
              <span className="font-heading text-xs font-bold uppercase tracking-widest text-brand">
                Activity Overview
              </span>
              <h2 className="mt-3 font-heading text-3xl font-extrabold text-neutral-950 sm:text-4xl">
                {data.title}
              </h2>

              <div className="mt-6 space-y-4 text-base text-neutral-600 font-poppins leading-relaxed">
                {data.leadBold && (
                  <p className="font-heading text-lg sm:text-xl font-bold text-neutral-950 leading-snug">
                    {data.leadBold}
                  </p>
                )}
                {data.description.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-4">
                <ItineraryButton
                  activity={
                    activity === "hiking"
                      ? "trekking"
                      : (activity as ActivityOption)
                  }
                  className="inline-flex items-center gap-2 rounded-xl bg-brand px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-xs hover:bg-brand-deep font-heading cursor-pointer"
                >
                  Inquire This Activity
                  <ArrowRight className="h-4 w-4" />
                </ItineraryButton>
                <ItineraryButton
                  activity={
                    activity === "hiking"
                      ? "trekking"
                      : (activity as ActivityOption)
                  }
                  className="inline-flex items-center gap-2 rounded-xl border border-neutral-300 bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-neutral-900 hover:bg-neutral-100 font-heading cursor-pointer"
                >
                  Custom Itinerary
                </ItineraryButton>
              </div>
            </div>

            <div className="rounded-3xl border border-neutral-200 bg-sand p-7 sm:p-9 shadow-xs">
              <h3 className="font-heading text-xl font-bold text-neutral-950">
                Key Highlights
              </h3>
              <ul className="mt-5 space-y-3 font-poppins text-xs sm:text-sm text-neutral-700">
                {data.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-brand mt-0.5 shrink-0" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>

              <h4 className="mt-8 pt-6 border-t border-neutral-200 font-heading text-base font-bold text-neutral-950">
                Recommended Gear
              </h4>
              <ul className="mt-3 space-y-2 font-poppins text-xs text-neutral-600">
                {data.gearNeeded.map((g) => (
                  <li key={g} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                    <span>{g}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Extra Content (Expedition Planning & Trail Logistics) */}
      {data.extraContent && data.extraContent.length > 0 && (
        <section className="py-16 sm:py-20 bg-neutral-50/70 border-t border-neutral-200">
          <div className="mx-auto max-w-4xl px-5 sm:px-6">
            {data.extraContent.map((section, sIdx) => (
              <div key={sIdx} className="space-y-4">
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-neutral-950">
                  {section.heading}
                </h2>
                <div className="space-y-4 font-poppins text-base leading-relaxed text-neutral-600">
                  {section.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} dangerouslySetInnerHTML={{ __html: p }} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
