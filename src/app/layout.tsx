import type { Metadata, Viewport } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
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
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen bg-chalk font-sans text-charcoal antialiased">
        {children}
      </body>
    </html>
  );
}
