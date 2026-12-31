import "@/styles/globals.css";

import { GoogleAnalytics } from "@next/third-parties/google";
import localFont from "next/font/local";

import Header from "@/components/header";

const inter = localFont({
  display: "swap",
  preload: true,
  src: "../../public/fonts/inter/inter.woff2",
  variable: "--font-inter",
  weight: "100 900"
});

/*
  The italic is its own family, so it can skip the preload: a face in the same family
  would be fetched on every page, and few pages have italics. globals.css points
  the elements that are italic by default at it.
*/
const interItalic = localFont({
  display: "swap",
  preload: false,
  src: "../../public/fonts/inter/inter-italic.woff2",
  style: "italic",
  variable: "--font-inter-italic",
  weight: "100 900"
});

const commitMono = localFont({
  display: "swap",
  preload: true,
  src: [
    {
      path: "../../public/fonts/commit-mono/commit-mono-regular.ttf",
      style: "normal",
      weight: "400"
    },
    {
      path: "../../public/fonts/commit-mono/commit-mono-italic.ttf",
      style: "italic",
      weight: "400"
    }
  ],
  variable: "--font-commit-mono"
});

export const metadata = {
  metadataBase: new URL("https://www.luxacss.com"),
  applicationName: "Luxa CSS",
  title: {
    default: "Luxa CSS - The Minimalist CSS Library",
    template: "%s • Luxa CSS - The Minimalist CSS Library"
  },
  description:
    "The minimalist CSS library for quickly designing, building, and shipping! One small CSS file with fluid typography, spacing, a grid, and utilities.",
  author: {
    name: "Lucas de França",
    url: "https://www.luxonauta.com"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  },
  keywords: ["css", "library", "design", "minimalist", "framework"],
  category: "Technology",
  openGraph: {
    url: "https://www.luxacss.com",
    siteName: "Luxa CSS",
    title: "Luxa CSS - The Minimalist CSS Library",
    description:
      "The minimalist CSS library for quickly designing, building, and shipping! One small CSS file with fluid typography, spacing, a grid, and utilities.",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://www.luxacss.com/og.png",
        width: 1200,
        height: 630,
        alt: "Luxa CSS Open Graph Image"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Luxa CSS - The Minimalist CSS Library",
    description:
      "The minimalist CSS library for quickly designing, building, and shipping! One small CSS file with fluid typography, spacing, a grid, and utilities.",
    creator: "@luxonauta",
    images: ["https://www.luxacss.com/og.png"]
  },
  alternates: {
    canonical: "/"
  },
  icons: {
    icon: "/favicon.ico"
  }
};

export const viewport = {
  themeColor: "#f8fafc"
};

const RootLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${interItalic.variable} ${commitMono.variable}`}
    >
      <body>
        <div className="container">
          <Header />
          <main>{children}</main>
        </div>
      </body>
      <GoogleAnalytics gaId="G-ZVMGV2J7LH" />
    </html>
  );
};

export default RootLayout;
