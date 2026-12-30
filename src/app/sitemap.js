import { siteConfig } from "@/config/site";

// Lists every page in the main menu so Google can find them; add a page to `nav` and it appears here
export default function sitemap() {
  return siteConfig.nav.map(({ href }) => ({
    url: href === "/" ? siteConfig.url : `${siteConfig.url}${href}`,
    priority: href === "/" ? 1 : 0.8,
  }));
}
