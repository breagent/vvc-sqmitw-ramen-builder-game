import type { Metadata } from "next";
import { Inter, Bebas_Neue, Noto_Sans_JP, Fredoka } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-jp",
  subsets: ["latin"],
  display: "swap",
});

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_URL || 'http://localhost:3000'),
  title: {
    default: "Ramen Builder Game - Craft Your Ultimate Bowl",
    template: "%s | Ramen Builder Game"
  },
  description: "Build your ultimate ramen bowl! Learn authentic Japanese ramen culture, create wild combinations, and compete with fellow noodle enthusiasts.",
  keywords: [
    "ramen",
    "japanese food",
    "cooking game",
    "food builder",
    "ramen culture",
    "interactive game",
    "noodles",
    "tonkotsu",
    "miso ramen",
    "shoyu ramen"
  ],
  authors: [{ name: "Ramen Builder Team" }],
  creator: "Ramen Builder Team",
  openGraph: {
    title: "Ramen Builder Game - Craft Your Ultimate Bowl",
    description: "Build your ultimate ramen bowl! Learn authentic Japanese ramen culture, create wild combinations, and compete with fellow noodle enthusiasts.",
    type: "website",
    locale: "en_US",
    siteName: "Ramen Builder Game",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Ramen Builder Game"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Ramen Builder Game - Craft Your Ultimate Bowl",
    description: "Build your ultimate ramen bowl! Learn authentic Japanese ramen culture and create wild combinations.",
    images: ["/og-image.png"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png"
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${bebasNeue.variable} ${notoSansJP.variable} ${fredoka.variable}`}>
      <body className="font-sans antialiased bg-background text-foreground min-h-screen">
        {children}
      </body>
    </html>
  );
}