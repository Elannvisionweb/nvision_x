import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Unbounded } from "next/font/google";
import "./globals.css";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import MotionRuntime from "./components/motion/MotionRuntime";
import { RegistrationProvider } from "./components/registration/RegistrationProvider";
import { contact, eventSchema, site } from "@/content/site";
import { getSiteUrl } from "@/lib/site-url";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

// Display face is only used for the wordmark and large numerals.
const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
  display: "swap",
  weight: ["600"],
});

const siteUrl = getSiteUrl();
const ICON_VERSION = 2;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: `${site.name} — ${site.summit} on ${site.theme}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  applicationName: site.brand,
  alternates: { canonical: "/" },
  keywords: ["nVisionX", "nVisionX 2027", "Tech Summit", "Sustainability", "Artificial Intelligence", "IIT Hyderabad", "Elan & nVision"],
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: `${site.name} — ${site.theme}`,
    description: site.description,
    locale: "en_IN",
    images: [
      {
        url: `/og-image.png?v=${ICON_VERSION}`,
        width: 1200,
        height: 630,
        alt: `${site.name} — ${site.summit} on ${site.theme}, ${site.organiser}, ${site.institutionShort}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.theme}`,
    description: site.description,
    images: [`/og-image.png?v=${ICON_VERSION}`],
  },
  formatDetection: { telephone: false, email: false, address: false },
  category: "technology",
  // nVisionX favicon set in public/. Bump ICON_VERSION whenever the icons
  // change so browsers that cached the old ones fetch the new files.
  icons: {
    icon: [
      { url: `/favicon.ico?v=${ICON_VERSION}`, sizes: "16x16 32x32 48x48" },
      { url: `/favicon.svg?v=${ICON_VERSION}`, type: "image/svg+xml" },
      { url: `/favicon-32.png?v=${ICON_VERSION}`, type: "image/png", sizes: "32x32" },
      { url: `/favicon-48.png?v=${ICON_VERSION}`, type: "image/png", sizes: "48x48" },
      { url: `/favicon-192.png?v=${ICON_VERSION}`, type: "image/png", sizes: "192x192" },
      { url: `/favicon-512.png?v=${ICON_VERSION}`, type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: `/apple-touch-icon.png?v=${ICON_VERSION}`, sizes: "180x180", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0c10",
  // The design has its own light and dark sections. "only light" is the
  // documented opt-out from browser auto-darkening (Chrome Auto Dark Theme).
  colorScheme: "only light",
};

/**
 * Runs before first paint: marks JS as available (enables reveal states) and
 * restores the visitor's motion preference so there is no flash of motion.
 */
const bootScript = `(function(){var d=document.documentElement;d.classList.add('js');try{var m=localStorage.getItem('nvx-motion');if(m==='off'||(!m&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)){d.dataset.motion='off'}}catch(e){}})();`;

/**
 * schema.org structured data — always publishes WebSite + Organization, and adds
 * Event once an approved start date is configured in content/site.ts.
 */
function siteJsonLd(): string {
  const organization = {
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: `${site.brand} — ${site.organiser}`,
    url: siteUrl,
    logo: `${siteUrl}/favicon-512.png?v=${ICON_VERSION}`,
    parentOrganization: {
      "@type": "CollegeOrUniversity",
      name: site.institution,
    },
    location: {
      "@type": "Place",
      name: eventSchema.locationName,
      address: {
        "@type": "PostalAddress",
        addressRegion: eventSchema.addressRegion,
        addressCountry: eventSchema.addressCountry,
      },
    },
    ...(contact.social.length > 0 ? { sameAs: contact.social.map((s) => s.href) } : {}),
  };

  const website = {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    name: site.name,
    url: siteUrl,
    description: site.description,
    publisher: { "@id": `${siteUrl}/#organization` },
  };

  const graph: Record<string, unknown>[] = [website, organization];

  if (eventSchema.startDate) {
    graph.push({
      "@type": "Event",
      name: site.name,
      description: site.description,
      startDate: eventSchema.startDate,
      ...(eventSchema.endDate ? { endDate: eventSchema.endDate } : {}),
      eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
      eventStatus: "https://schema.org/EventScheduled",
      image: [`${siteUrl}/og-image.png?v=${ICON_VERSION}`],
      location: {
        "@type": "Place",
        name: eventSchema.locationName,
        address: { "@type": "PostalAddress", addressRegion: eventSchema.addressRegion, addressCountry: eventSchema.addressCountry },
      },
      organizer: { "@type": "Organization", name: site.organiser, url: site.links.elan },
      url: siteUrl,
    });
  }

  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = siteJsonLd();
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geist.variable} ${geistMono.variable} ${unbounded.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-lime focus:px-5 focus:py-3 focus:font-semibold focus:text-ink"
        >
          Skip to content
        </a>
        <RegistrationProvider>
          <Header />
          <main id="main" tabIndex={-1} className="overflow-x-clip outline-none">
            {children}
          </main>
          <Footer />
        </RegistrationProvider>
        <MotionRuntime />
      </body>
    </html>
  );
}
