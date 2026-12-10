import type { Metadata } from "next";
import ProductDetailClient from "./ProductDetailClient";

function normalizeSocialImage(rawUrl: string | null | undefined): string {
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
    return `https://acd-arc.com${trimmed.startsWith("/") ? "" : "/"}${trimmed}`;
  }

  return trimmed;
}

async function getProduct(slug: string) {
  const base = process.env.NEXT_PUBLIC_APP_URL || "https://acd-arc.com";
  const res = await fetch(`${base}/api/products/${slug}`, { cache: "no-store" });
  if (!res.ok) return null;
  const data = await res.json();
  return data.product || null;
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const product = await getProduct(params.slug);
  if (!product) return { title: "Sản phẩm" };

  const rawMedia =
    product.thumbnail ||
    product.videoUrl ||
    (Array.isArray(product.images) && product.images.length > 0
      ? typeof product.images[0] === "string"
        ? product.images[0]
        : product.images[0]?.url
      : "");

  const img = normalizeSocialImage(rawMedia);

  const price = product.priceAfterDiscount ?? product.price;
  const tags = (product.tags || [])
    .map((t: any) => t?.tag?.name || t?.name)
    .filter(Boolean)
    .join(", ");

  const parts = [
    product.shortDesc || product.description,
    price ? `Giá: ${price}` : "",
    product.productCategory ? `Danh mục: ${product.productCategory}` : "",
    product.location ? `Địa điểm: ${product.location}` : "",
    product.client ? `Chủ đầu tư: ${product.client}` : "",
    product.year ? `Năm: ${product.year}` : "",
    product.floors ? `Tầng: ${product.floors}` : "",
    product.landArea ? `Đất: ${product.landArea}m²` : "",
    product.buildingArea ? `Sàn: ${product.buildingArea}m²` : "",
    tags ? `Tags: ${tags}` : "",
  ].filter(Boolean);

  const desc =
    parts.join(" | ") ||
    `${product.name} - Thiết kế kiến trúc & nội thất cao cấp tại ACD Studio.`;

  return {
    alternates: { canonical: `/products/${params.slug}` },
    title: product.name,
    description: desc,
    openGraph: {
      title: product.name,
      description: desc,
      url: `https://acd-arc.com/products/${params.slug}`,
      siteName: "ACD Studio",
      locale: "vi_VN",
      type: "website",
      images: img ? [{ url: img, width: 1200, height: 630, alt: product.name }] : [],
    },
    twitter: {
      card: "summary_large_image",
      title: product.name,
      description: desc,
      images: img ? [img] : [],
    },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  return <ProductDetailClient params={params} />;
}
