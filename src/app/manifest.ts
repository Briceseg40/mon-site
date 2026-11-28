import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.brand.name}, développeur web à Anglet`,
    short_name: siteConfig.brand.name,
    start_url: "/",
    display: "browser",
    background_color: "#f6f5f1",
    theme_color: "#f6f5f1",
    lang: "fr",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon", sizes: "180x180", type: "image/png" },
    ],
  };
}
