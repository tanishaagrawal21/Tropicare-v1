import { Doto, Hanken_Grotesk, Rozha_One } from "next/font/google";
import { GoogleTagManager } from "@next/third-parties/google";
import { Toaster } from "sonner";
import "./globals.css";
import { siteConfig } from "@/config/site";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

// Display serif echoes the logo; Doto is the dot-matrix "batch code" face for small labels
const rozha = Rozha_One({ variable: "--font-rozha", weight: "400", subsets: ["latin"] });
const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"] });
const doto = Doto({ variable: "--font-doto", weight: ["700", "900"], subsets: ["latin"] });

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: `${siteConfig.name} Beverages`, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${rozha.variable} ${hanken.variable} ${doto.variable} h-full antialiased`}
    >
      {/* Only on the live site, so testing on localhost doesn't pollute the analytics */}
      {process.env.NODE_ENV === "production" && <GoogleTagManager gtmId={siteConfig.gtmId} />}
      <body className="min-h-full flex flex-col">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
        <Toaster position="bottom-right" richColors closeButton />
      </body>
    </html>
  );
}
