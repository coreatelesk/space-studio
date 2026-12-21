import type { Metadata, Viewport } from "next";
import { Ancizar_Serif, Manrope } from "next/font/google";
import "./globals.css";

const ancizarSerif = Ancizar_Serif({
  subsets: ["latin"],
  variable: "--font-ancizar-serif",
  weight: "400",
  style: ["normal"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "THE SPACE STUDIO — Interior Architecture & Spatial Design",
    template: "%s — THE SPACE STUDIO",
  },
  description:
    "Spaces that feel like you. THE SPACE STUDIO crafts residential interiors, commercial spaces, and bespoke spatial styling across India.",
  keywords: [
    "interior design studio",
    "interior architecture",
    "residential interiors",
    "commercial spaces",
    "interior styling",
    "THE SPACE STUDIO",
  ],
  icons: {
    icon: [{ url: "/assets/favicondemo.png", type: "image/png" }],
    shortcut: [{ url: "/assets/favicondemo.png", type: "image/png" }],
    apple: [{ url: "/assets/favicondemo.png", type: "image/png" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${ancizarSerif.variable} ${manrope.variable}`}>
      <body className="min-h-screen bg-chalk font-sans text-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}
