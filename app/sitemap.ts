import type { MetadataRoute } from "next";

const SITE_URL = "https://fraternize.com.br";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return [
    {
      url: SITE_URL,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/privacidade`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/excluir-conta`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];
}
