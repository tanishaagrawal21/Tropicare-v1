import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import Container from "@/components/ui/Container";
import NavMenu from "./NavMenu";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-white/90 backdrop-blur">
      <Container className="relative flex h-18 items-center justify-between gap-6">
        <Link href="/" aria-label="Tropicare Beverages home" className="shrink-0">
          <Image src="/logo.png" alt="Tropicare Beverages" width={1151} height={205} loading="eager" className="h-8.5 w-auto sm:h-9.5" />
        </Link>
        {/* NavMenu reads the URL; Suspense keeps future dynamic routes prerenderable */}
        <Suspense>
          <NavMenu />
        </Suspense>
      </Container>
    </header>
  );
}
