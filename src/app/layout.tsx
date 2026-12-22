import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans, Instrument_Serif, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { TopMasthead } from "@/components/TopMasthead";
import { ContactModal } from "@/components/ContactModal";
import { Footer } from "@/components/Footer";
import { PROFILE } from "@/data/portfolio";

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

export const metadata: Metadata = {
  title: `${PROFILE.name} — ${PROFILE.tagline}`,
  description: PROFILE.bioLead,
  metadataBase: new URL("https://dhafin-dev.github.io"),
  openGraph: {
    title: `${PROFILE.name} — Portfolio`,
    description: PROFILE.bioLead,
    type: "website",
    url: "https://dhafin-dev.github.io",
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
      className={`${bricolage.variable} ${instrumentSerif.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-canvas font-sans text-ink antialiased">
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
