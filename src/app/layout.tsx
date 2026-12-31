import type { Metadata } from "next";
import type { ReactNode } from "react";

/**
 * The website itself is the single file public/for-muskan.html (served at "/").
 * This layout is only used by the framework's own "page not found" screen.
 */
export const metadata: Metadata = {
  title: "For My Muskan ❤️ | New Year 2027",
  robots: { index: false, follow: false, nocache: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, background: "#060405", color: "#f7efe3", fontFamily: "Georgia, serif" }}>{children}</body>
    </html>
  );
}
