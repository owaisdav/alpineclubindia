import type { MetadataRoute } from "next";
import { site } from "@/data/site";
import { destinations } from "@/data/destinations";
import { packagesData } from "@/data/packages";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: site.url },
    { url: `${site.url}/packages` },
    { url: `${site.url}/gulmarg-ski-resort` },
    { url: `${site.url}/ski-resorts-in-india` },
    { url: `${site.url}/himalayas-of-india` },
    { url: `${site.url}/destinations` },
    { url: `${site.url}/activities` },
    { url: `${site.url}/activities/trekking` },
    { url: `${site.url}/activities/hiking` },
    { url: `${site.url}/activities/winter-hiking` },
    { url: `${site.url}/activities/expeditions` },
    { url: `${site.url}/gulmarg-ski-resort/about-gulmarg` },
    { url: `${site.url}/gulmarg-ski-resort/backcountry-skiing` },
    { url: `${site.url}/gulmarg-ski-resort/ski-touring` },
    { url: `${site.url}/gulmarg-ski-resort/ski-classes` },
    { url: `${site.url}/ski-guides` },
    { url: `${site.url}/last-minute-trip` },
    { url: `${site.url}/our-promise` },
    { url: `${site.url}/about` },
    { url: `${site.url}/privacy-policy` },
    { url: `${site.url}/terms-and-conditions` },
    { url: `${site.url}/contact` },
  ];

  const destinationPages: MetadataRoute.Sitemap = destinations.map((d) => ({
    url: `${site.url}/destinations/${d.slug}`,
  }));

  const packagePages: MetadataRoute.Sitemap = packagesData.map((p) => ({
    url: `${site.url}/packages/${p.slug}`,
  }));

  return [...staticPages, ...destinationPages, ...packagePages];
}
