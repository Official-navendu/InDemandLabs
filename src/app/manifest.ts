import type { MetadataRoute } from "next"

import { siteConfig } from "@/config/site"

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: "InDemand Labs",
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#FAF8F2",
    theme_color: "#0A2620",
    icons: [
      { src: "/favicon.png", type: "image/png", sizes: "1254x1254" },
      { src: "/apple-icon", type: "image/png", sizes: "180x180" },
    ],
  }
}
