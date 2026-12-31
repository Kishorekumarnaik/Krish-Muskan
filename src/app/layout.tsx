import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@fontsource/cormorant-garamond/300.css";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "@fontsource/great-vibes/400.css";
import "@fontsource-variable/jost/index.css";
import "./globals.css";

const TITLE = "For My Muskan ❤️ | New Year 2027";
const DESCRIPTION =
  "A little world made with endless love — a New Year 2027 surprise for Shaik Muskan, from Krish. One unforgettable midnight, one special photograph, two letters and a lifetime of love.";

export const metadata: Metadata = {
  title: { default: TITLE, template: "%s | For My Muskan ❤️" },
  description: DESCRIPTION,
  applicationName: "For My Muskan",
  authors: [{ name: "Krish" }],
  keywords: ["New Year 2027", "Krish and Muskan", "love letter", "surprise"],
  // A personal surprise: kept out of search engines on purpose.
  robots: { index: false, follow: false, nocache: true },
  openGraph: {
    title: TITLE,
    description: "Something special for someone special — made with all my love, just for you.",
    type: "website",
    locale: "en_IN",
    siteName: "Krish × Muskan",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: "Something special for someone special — made with all my love, just for you.",
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: "#060405",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
