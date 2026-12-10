import type { Metadata } from "next";
import "./globals.css";
import { getSettings } from "@/lib/settings";
import { getBaseUrl } from "@/lib/app-url";

export const revalidate = 0;

function resolveOgImageUrl(rawUrl: string): string {
  const trimmed = rawUrl.trim();
  if (trimmed.includes("https://google.com") || trimmed.includes("googleusercontent.com")) {
    const match = trimmed.match(/[-\w]{25,}/);
    if (match) {
      return `/api/og-image?id=${match[0]}`;
    }
  }
  if (/^[-\w]{25,}$/.test(trimmed)) {
    return `/api/og-image?id=${trimmed}`;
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
    metadataBase: new URL(base),
    title: settings.seoTitle || settings.siteName,
    description: settings.seoDescription || settings.siteDescription,
    keywords,
    robots: settings.seoRobots === "noindex, nofollow" ? { index: false, follow: false } : undefined,
  };

  if (settings.seoOgImage) {
    const resolvedUrl = resolveOgImageUrl(settings.seoOgImage);
    const fullOgImageUrl = resolvedUrl.startsWith("http")
      ? resolvedUrl
      : `${base.replace(/\/$/, "")}${resolvedUrl}`;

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
          type: "image/jpeg",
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
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />

        {settings.headerEmbedCode && (
          <div dangerouslySetInnerHTML={{ __html: settings.headerEmbedCode }} />
        )}

        {settings.googleAnalyticsId && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${settings.googleAnalyticsId}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${settings.googleAnalyticsId}');`,
              }}
            />
          </>
        )}
      </head>
      <body className="min-h-screen bg-thuy-900 text-slate-100 antialiased selection:bg-thuy-400 selection:text-thuy-950">
        {children}

        {settings.bodyEmbedCode && (
          <div dangerouslySetInnerHTML={{ __html: settings.bodyEmbedCode }} />
        )}
      </body>
    </html>
  );
}
