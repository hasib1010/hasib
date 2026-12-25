import type { Metadata } from "next";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import { OG_IMAGE, SITE_URL } from "@/lib/seo";
import "./globals.css";


export async function generateMetadata(): Promise<Metadata> {
  const origin = SITE_URL;

  return {
    metadataBase: new URL(origin),
    applicationName: "Hasib Venture",
    title: "Md Hasibul Hasan | Websites, bookings and shops for business owners",
    description:
      "Hasib builds websites, booking flows, online shops and apps that help businesses take more orders, cut admin, and run operations faster. Based in Bangladesh.",
    keywords: [
      "Md Hasibul Hasan",
      "Hasib",
      "business website",
      "online booking",
      "e-commerce",
      "small business apps",
      "Elevate IT",
    ],
    authors: [{ name: "Md Hasibul Hasan" }],
    creator: "Md Hasibul Hasan",
    openGraph: {
      title: "Md Hasibul Hasan | Websites, bookings and shops for business owners",
      description:
        "Websites, booking flows, shops and apps for business owners. Hasib builds from Bangladesh and runs Elevate IT.",
      type: "website",
      locale: "en_US",
      siteName: "Hasib Venture",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: "Md Hasibul Hasan | Websites, bookings and shops for business owners",
      description:
        "Websites, booking flows, shops and apps for business owners. Hasib builds from Bangladesh and runs Elevate IT.",
      images: [`${origin}/og.png`],
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
      shortcut: ["/favicon.ico"],
    },
    manifest: "/site.webmanifest",
  };
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <meta name="google-site-verification" content="JpcXh7Lfvyrv4_qCeBhDUZeUCMllHLucwPHm2PL4lIg" />
      <body>
        <AnalyticsTracker />
        {children}
      </body>
    </html>
  );
}
