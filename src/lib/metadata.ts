import type { Metadata } from "next";
import { DOMAIN } from "@/constants";

export const SITE_TITLE = "Jeffrey Lan";
export const SITE_DESCRIPTION =
  "Jeffrey Lan is a design engineer in Palo Alto, building web, mobile, and desktop products with a focus on complex workflows and data visualization. University of Washington astronomy graduate.";

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_TITLE,
      title,
      description,
      url: path,
      images: [{ url: `${DOMAIN}/opengraph-image`, width: 1200, height: 630, alt: "Jeffrey Lan — Design Engineer in Palo Alto" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${DOMAIN}/opengraph-image`],
    },
  };
}
