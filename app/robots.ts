import type { MetadataRoute } from "next"

// Lets every search engine and AI crawler in, and points them to the sitemap.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://madronelove.com/sitemap.xml",
  }
}
