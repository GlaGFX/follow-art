import type { Metadata } from "next";
import { archivoBlack, dmSans, caveat } from "@/lib/fonts";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyJoinButton } from "@/components/layout/StickyJoinButton";
import { SmoothScroll } from "@/components/shared/SmoothScroll";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "FOLLOW.ART | Digital Portfolio, Collaboration Tools & Global Networking Platform for Curators and Artists",
  description: "FOLLOW.ART is a global digital platform for contemporary curators and artists to showcase portfolios, collaborate, and gain recognition.",
  metadataBase: new URL("https://follow.art"),
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "FOLLOW.ART: Digital Portfolio, Collaboration Tools & Global Networking Platform for Curators and Artists",
    description: "Welcome to FOLLOW.ART — a global digital art hub where contemporary curators and artists connect, share all about their practice, and grow through collaboration.",
    images: [
      {
        url: "/images/og.svg",
        width: 1200,
        height: 630,
        alt: "FOLLOW.ART — Nexus of Curators and Artists",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/images/og.svg"],
  },
  other: {
    "theme-color": "#F4793A",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${archivoBlack.variable} ${dmSans.variable} ${caveat.variable}`}
    >
      <body className="font-body antialiased">
        <SmoothScroll>
          <Header />
          <main>{children}</main>
          <Footer />
          <StickyJoinButton />
        </SmoothScroll>
      </body>
    </html>
  );
}
