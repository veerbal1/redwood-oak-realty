import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";

export const metadata: Metadata = {
  title: "Redwood & Oak Realty — Austin, Texas",
  description:
    "Boutique residential real estate brokerage in Austin, Texas specializing in Zilker, South Congress, Mueller, Cedar Park, and Lakeway.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="h-full bg-[#FAF8F5] font-sans text-[#131A17] selection:bg-[#9E4A36]/15 selection:text-[#131A17]">
        {children}
        <Script
          src="https://embeddable-voice-agent.veerbalsingh1.workers.dev/widget.js"
          data-agent-key="ag_live_4tAUv91AbRkJVwiJjwl-Q39B"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
