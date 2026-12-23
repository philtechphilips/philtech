import type { Metadata, Viewport } from "next";
import { Geist_Mono, Instrument_Serif, Manrope, Urbanist } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const urbanist = Urbanist({
  subsets: ["latin"],
  variable: "--font-urbanist",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  variable: "--font-instrument-serif",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: "800",
  variable: "--font-manrope",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
});

export const metadata: Metadata = {
  title: "Philtech — We design software people actually use",
  description:
    "Philtech is a product studio for UI/UX design, web apps, mobile apps and cloud. One team, from the first sketch to production.",
};

export const viewport: Viewport = {
  themeColor: "#1c1c1b",
};

// Runs before first paint: skips the intro loader for the rest of the session.
const loaderScript = `try{if(sessionStorage.getItem("pt-loaded"))document.documentElement.setAttribute("data-loaded","1")}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${urbanist.variable} ${instrumentSerif.variable} ${manrope.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: loaderScript }} />
        <noscript>
          <style>{`.pt-loader{display:none}.line-mask>span,.fade-up,.nav-enter,.enter-up{transform:none!important;opacity:1!important}`}</style>
        </noscript>
      </head>
      <body className="bg-ink font-sans text-white">{children}</body>
      {/* Sabilytics analytics. Left out of `next dev` so local visits aren't counted. */}
      {process.env.NODE_ENV === "production" && (
        <Script
          async
          src="https://www.sabilytics.com/script.js"
          data-site="5gt53bc4fhyc"
          data-domain="pelumiisola.tech"
          strategy="afterInteractive"
        />
      )}
    </html>
  );
}
