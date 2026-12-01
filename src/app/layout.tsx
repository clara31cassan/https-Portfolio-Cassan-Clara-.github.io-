import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { PROFILE } from "@/lib/data";
import { assetPath } from "@/lib/assets";

const interTight = localFont({
  src: "../fonts/InterTight-Variable.woff2",
  variable: "--font-inter-tight",
  display: "swap",
  weight: "100 900",
});

const instrumentSerif = localFont({
  src: [
    {
      path: "../fonts/InstrumentSerif-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../fonts/InstrumentSerif-Italic.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  variable: "--font-instrument-serif",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "../fonts/JetBrainsMono-Variable.woff2",
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: "100 800",
});

export const viewport: Viewport = {
  themeColor: "#f4f2ee",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://clara-cassan.com"),
  title: `${PROFILE.name} — ${PROFILE.roleShort}`,
  description: PROFILE.resumeSummary,
  authors: [{ name: PROFILE.name }],
  keywords: [
    "Clara Cassan",
    "Fluid Mechanics",
    "Aerodynamics",
    "ENSEEIHT",
    "Liebherr Aerospace",
    "CNES",
    "Engineering Student",
    "Aerospace Portfolio",
  ],
  openGraph: {
    title: `${PROFILE.name} — ${PROFILE.roleShort}`,
    description: PROFILE.resumeSummary,
    url: "https://clara-cassan.com",
    siteName: `${PROFILE.name} Portfolio`,
    images: [
      {
        url: assetPath("/og.jpg"),
        width: 1200,
        height: 630,
        alt: `${PROFILE.name} — ${PROFILE.roleShort}`,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.name} — ${PROFILE.roleShort}`,
    description: PROFILE.resumeSummary,
    images: [assetPath("/og.jpg")],
  },
  icons: {
    icon: assetPath("/portrait-bust.webp"),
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
      className={`${interTight.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
    >
      <body className="antialiased selection:bg-[#0d0d0d] selection:text-[#f4f2ee]">
        {children}
      </body>
    </html>
  );
}
