import type { Metadata, Viewport } from "next";
import { Fraunces, DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dm-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Comox Valley Marina — Private Marina in Comox, BC",
    template: "%s | Comox Valley Marina",
  },
  description:
    "Comox Valley Marina offers private, secure guest and permanent moorage in beautiful Comox, BC. Reserve your slip online. Open 7 days a week, 8am–4pm.",
  keywords: [
    "Comox Valley Marina",
    "marina Comox BC",
    "moorage Comox",
    "boat slip rental Comox",
    "guest moorage Comox BC",
    "permanent moorage Vancouver Island",
    "Comox harbour marina",
  ],
  authors: [{ name: "Comox Valley Marina" }],
  creator: "Comox Valley Marina",
  publisher: "Comox Valley Marina",
  metadataBase: new URL("https://comoxvalleymarina.com"),
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "https://comoxvalleymarina.com",
    siteName: "Comox Valley Marina",
    title: "Comox Valley Marina — Private Marina in Comox, BC",
    description:
      "Private, secure guest and permanent moorage on Vancouver Island's east coast. Reserve online or call 250-339-2930.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Comox Valley Marina — boats at dock with mountains in background, Comox BC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Comox Valley Marina — Private Marina in Comox, BC",
    description:
      "Private, secure guest and permanent moorage on Vancouver Island's east coast.",
    images: ["/images/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
    other: [
      { rel: "manifest", url: "/site.webmanifest" },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1E1B4B",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} ${dmMono.variable} h-full scroll-smooth antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Nav />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
