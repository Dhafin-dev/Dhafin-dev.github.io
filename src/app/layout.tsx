import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, DM_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { TopMasthead } from "@/components/TopMasthead";
import { ContactModal } from "@/components/ContactModal";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { PROFILE, PROJECTS } from "@/data/portfolio";

const SITE_URL = "https://dhafin-dev.github.io";
const META_DESCRIPTION =
  "Portfolio of Ahmad Dhafin Al Farisy — Information Systems @ UNAIR, full-stack builder, civic AI developer & 2x international robotics gold medalist.";

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-bricolage-grotesque",
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1D4ED8",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${PROFILE.name} — ${PROFILE.tagline}`,
    template: `%s · ${PROFILE.name}`,
  },
  description: META_DESCRIPTION,
  applicationName: "Dhafin.dev",
  authors: [{ name: PROFILE.name, url: SITE_URL }],
  creator: PROFILE.name,
  publisher: PROFILE.name,
  keywords: [
    "Ahmad Dhafin Al Farisy",
    "Dhafin Al Farisy",
    "Universitas Airlangga",
    "Information Systems UNAIR",
    "Duta FST UNAIR 2026",
    "Duta SDGs UNAIR 2026",
    "Full-Stack Developer Indonesia",
    "Next.js Portfolio",
    "RAG AI Developer",
    "MERI Robot ISIF 2024",
    "ATP Biawak I2ASPO 2024",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  manifest: "/manifest.json",
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: `${SITE_URL}/`,
    siteName: `${PROFILE.name} — Portfolio`,
    title: `${PROFILE.name} — ${PROFILE.tagline}`,
    description: META_DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} — Full-Stack Systems, Applied AI & Autonomous Robotics Portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.tagline}`,
    description: META_DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        alt: `${PROFILE.name} — Full-Stack Systems, Applied AI & Autonomous Robotics Portfolio`,
      },
    ],
  },
};

const siteGraphJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: PROFILE.name,
      alternateName: ["Dhafin Al Farisy", "Dhafin-dev"],
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/og-image.png`,
      email: `mailto:${PROFILE.email}`,
      jobTitle: "Information Systems Undergraduate & Full-Stack Builder",
      description: META_DESCRIPTION,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Surabaya",
        addressRegion: "East Java",
        addressCountry: "ID",
      },
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "Universitas Airlangga",
        url: "https://unair.ac.id/",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Universitas Airlangga",
      },
      sameAs: [PROFILE.github, PROFILE.linkedin, PROFILE.instagram],
      knowsAbout: [
        "Full-Stack Web Development",
        "Next.js",
        "TypeScript",
        "Flutter",
        "PostgreSQL",
        "Supabase",
        "Python FastAPI",
        "Retrieval-Augmented Generation (RAG)",
        "Google Gemini AI",
        "Robotics & IoT",
        "Arduino",
        "Computer Vision",
      ],
      award: [
        "Gold Medal — ISIF 2024 (MERI: Autonomous Medical Carrier Robot, IYSA Bali)",
        "Gold Medal — I2ASPO 2024 (ATP Biawak Portable UGV, IYSA Surabaya)",
        "Duta FST UNAIR 2026 (Faculty of Science and Technology Ambassador)",
        "Top 5 Duta SDGs UNAIR 2026",
        "EF SET English C2 Proficient (84/100)",
        "UKBI 2024–2026 Score 703 (Very Excellent)",
        "ELPT 2024–2026 Score 557",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: `${PROFILE.name} — Portfolio`,
      description: META_DESCRIPTION,
      inLanguage: "en-US",
      publisher: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profilepage`,
      url: `${SITE_URL}/`,
      name: `${PROFILE.name} — Portfolio`,
      inLanguage: "en-US",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      mainEntity: { "@id": `${SITE_URL}/#person` },
    },
    ...PROJECTS.map((project) => ({
      "@type": project.links.github ? "SoftwareSourceCode" : "CreativeWork",
      "@id": `${SITE_URL}/work/${project.slug}/#project`,
      url: `${SITE_URL}/work/${project.slug}/`,
      name: project.title,
      description: project.summary,
      dateCreated: project.year,
      inLanguage: "en-US",
      creator: { "@id": `${SITE_URL}/#person` },
      keywords: project.stack.join(", "),
      ...(project.links.github ? { codeRepository: project.links.github } : {}),
      ...(project.award ? { award: project.award } : {}),
      image: `${SITE_URL}/og-image.png`,
    })),
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${instrumentSerif.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
        <JsonLd data={siteGraphJsonLd} />
        <MotionProvider>
          <div className="flex min-h-screen flex-col">
            <TopMasthead />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
          <ContactModal />
        </MotionProvider>
      </body>
    </html>
  );
}
