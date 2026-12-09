import type { Metadata } from "next";
import { client } from "@/data/client";

type PageKey = keyof typeof client.seo.pages;

const ogImage = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: client.seo.og.alt,
};

/**
 * Metadata das páginas internas. O `openGraph` de uma página substitui o do layout
 * por inteiro, então a capa (og:image) precisa ser repetida aqui para o WhatsApp.
 */
export function pageMetadata(key: PageKey, path: `/${string}`): Metadata {
  const page = client.seo.pages[key];
  const title = `${page.title} | ${client.brand.fullName}`;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: client.brand.fullName,
      url: path,
      title,
      description: page.description,
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: page.description,
      images: [ogImage.url],
    },
  };
}
