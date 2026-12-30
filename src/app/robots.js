import { siteConfig } from "@/config/site";

// Lets search engines crawl everything and tells them where the sitemap is
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
