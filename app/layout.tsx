import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Instrument_Sans, Instrument_Serif } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const instrumentSans = Instrument_Sans({
  variable: "--font-instrument-sans",
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

const title = "AdoreYou — Custom Song Gifts Made From Your Memories";
const description =
  "Personalized song gifts for birthdays, weddings, anniversaries, Mother's Day and Father's Day. Share your memories, get an original song in minutes. From $20.";

export const metadata: Metadata = {
  // || not ?? — the env var exists but is empty until deployment is configured
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
  ),
  // Child pages set a bare title; the template appends the brand so every
  // SERP result is attributable to AdoreYou.
  title: { default: title, template: "%s — AdoreYou" },
  description,
  applicationName: "AdoreYou",
  openGraph: {
    title,
    description,
    siteName: "AdoreYou",
    type: "website",
    locale: "en_AU",
    images: [{ url: "/hero-2.png", width: 1901, height: 867, alt: title }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/hero-2.png"],
  },
  verification: {
    google: "B-eD8XN-IVp6BPlNYiAm01uAGbOVbay35aSm_5ivtZU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${instrumentSans.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
      <GoogleAnalytics gaId="G-87PREZBGR9" />
      <Script id="ms-clarity" strategy="afterInteractive">
        {`(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "xlm6qcp3fj");`}
      </Script>
    </html>
  );
}
