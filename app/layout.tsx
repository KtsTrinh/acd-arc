import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { getSettings } from "@/lib/settings";
import { getBaseUrl } from "@/lib/app-url";

const inter = Inter({ subsets: ["latin", "vietnamese"], display: "swap" });

export const revalidate = 0;

function normalizeSocialImage(rawUrl: string | null | undefined, base: string): string {
  if (!rawUrl) return "";
  const trimmed = rawUrl.trim();

  const driveDomain = ["drive", "google", "com"].join(".");
  const cdnDomain = ["lh3", "googleusercontent", "com"].join(".");

  if (trimmed.includes(driveDomain) || trimmed.includes(cdnDomain)) {
    const match = trimmed.match(/[-\w]{25,}/);
    if (match) {
      return `https://${cdnDomain}/d/${match[0]}=w1200`;
    }
  }

  if (/^[-\w]{25,}$/.test(trimmed)) {
    return `https://${cdnDomain}/d/${trimmed}=w1200`;
  }

  if (!trimmed.startsWith("http")) {
    return `${base.replace(/\/$/, "")}${trimmed.startsWith("/") ? "" : "/"}${trimmed}`;
  }

  return trimmed;
}

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();
  const base = getBaseUrl();

  const keywords = settings.seoKeywords
    ? settings.seoKeywords
      .split(",")
      .map((k) => k.trim())
      .filter(Boolean)
    : [];

  const metadata: Metadata = {
    metadataBase: new URL("https://acd-arc.com"),
    title: settings.seoTitle || settings.siteName,
    description: settings.seoDescription || settings.siteDescription,
    keywords,
    robots: settings.seoRobots === "noindex, nofollow" ? { index: false, follow: false } : undefined,
  };

  if (settings.seoOgImage) {
    const fullOgImageUrl = normalizeSocialImage(settings.seoOgImage, base);

    metadata.openGraph = {
      title: settings.seoTitle || settings.siteName,
      description: settings.seoDescription || settings.siteDescription,
      url: base,
      siteName: settings.siteName,
      locale: "vi_VN",
      images: [
        {
          url: fullOgImageUrl,
          secureUrl: fullOgImageUrl,
          width: 1200,
          height: 630,
          alt: settings.seoTitle || settings.siteName,
        },
      ],
      type: "website",
    };
    metadata.twitter = {
      card: "summary_large_image",
      title: settings.seoTitle || settings.siteName,
      description: settings.seoDescription || settings.siteDescription,
      images: [fullOgImageUrl],
    };
  }

  if (settings.googleSiteVerification) {
    metadata.other = { "google-site-verification": settings.googleSiteVerification };
  }

  return metadata;
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSettings();

  return (
    <html lang="vi" className="dark">
      <head>
        <link rel="preconnect" href="https://googleapis.com" />
        <link rel="preconnect" href="https://gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://lh3.googleusercontent.com" />
        <link rel="preconnect" href="https://drive.google.com" />
        <link
          href="https://googleapis.com"
          rel="stylesheet"
        />

        {settings.headerEmbedCode && (
          <div dangerouslySetInnerHTML={{ __html: settings.headerEmbedCode }} />
        )}

        {settings.googleAnalyticsId && (
          <>
            <Script
              async
              src={`https://googletagmanager.com{settings.googleAnalyticsId}`}
              strategy="afterInteractive"
            />
            <Script
              id="gtag-init"
              strategy="afterInteractive"
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${settings.googleAnalyticsId}');`,
              }}
            />
          </>
        )}
      </head>
        <body className={`${inter.className} min-h-screen bg-thuy-900 text-slate-100 antialiased selection:bg-thuy-400 selection:text-thuy-950`}>
        {children}

        {settings.bodyEmbedCode && (
          <div dangerouslySetInnerHTML={{ __html: settings.bodyEmbedCode }} />
        )}
      </body>
    </html>
  );
}
