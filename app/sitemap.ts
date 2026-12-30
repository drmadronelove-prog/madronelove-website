import type { MetadataRoute } from "next"
import { posts } from "./blog/posts"

const SITE = "https://madronelove.com"

// Public pages to show search engines. Add new pages here by hand, so nothing
// private is listed by accident. Blog posts are added automatically.
const PAGES = [
  "",
  "/neurodivergent-therapy-berkeley",
  "/about",
  "/specialties",
  "/assessment",
  "/fees",
  "/contact",
  "/resources",
  "/adhd-skills",
  "/asd-skills",
  "/ocd-skills",
  "/ai-anxiety",
  "/neurodiverse-relationships",
  "/neurodiverse-relationships/couples-tool",
  "/tests",
  "/tools",
  "/books/land-of-the-whatifs",
  "/blog",
]

export default function sitemap(): MetadataRoute.Sitemap {
  return [...PAGES, ...posts.map((post) => `/blog/${post.slug}`)].map((path) => ({ url: `${SITE}${path}` }))
}
