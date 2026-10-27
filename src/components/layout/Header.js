import Link from "next/link";
import { siteConfig } from "@/config/site";

// Plain nav for now; styled with the logo and theme in the UI step
export default function Header() {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 border-b p-4">
      <Link href="/" className="text-xl font-bold">
        {siteConfig.name}
      </Link>
      <nav className="flex flex-wrap gap-4">
        {siteConfig.nav.map((item) => (
          <Link key={item.href} href={item.href} className="hover:underline">
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
