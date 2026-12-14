import type { Metadata, Viewport } from "next";
import { Montserrat, Open_Sans } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Floating } from "@/components/Floating";
import { RevealObserver } from "@/components/Reveal";
import { JsonLd } from "@/components/JsonLd";
import { WebMcp } from "@/components/WebMcp";
import { siteGraph } from "@/lib/schema";
import { SITE } from "@/lib/site";
import "./globals.css";

// Polices téléchargées à la compilation et servies par le site lui-même :
// aucune requête vers Google au chargement, pas de décalage de mise en page.
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
  variable: "--font-montserrat",
});
const openSans = Open_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
  variable: "--font-open-sans",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  applicationName: SITE.nom,
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#0a1733",
  width: "device-width",
  initialScale: 1,
};

// Active les animations d'apparition seulement si JavaScript est disponible
const JS_FLAG = "document.documentElement.classList.add('js')";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${montserrat.variable} ${openSans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: JS_FLAG }} />
        <JsonLd graph={siteGraph()} />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        <Floating />
        <RevealObserver />
        <WebMcp />
      </body>
    </html>
  );
}
