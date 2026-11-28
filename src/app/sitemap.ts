import type { MetadataRoute } from "next";
import { blogPosts } from "@/data/blog";
import { caseStudies } from "@/data/case-studies";
import { indexablePortfolioSlugs } from "@/data/portfolio-cases";
import { standardProducts } from "@/data/products";
import { site } from "@/data/site";

const NARRATIVE_SLUGS = new Set(
  caseStudies.map((c) => {
    if (c.id === "felice") return "felice-a-testaccio";
    if (c.id === "osteria-sole") return "osteria-del-sole";
    return c.id;
  }),
);

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.domain;
  const now = new Date();

  const staticRoutes: { path: string; priority: number; freq: "weekly" | "monthly" }[] = [
    { path: "", priority: 1.0, freq: "weekly" },
    { path: "/acustica-ristorante-roma", priority: 0.95, freq: "weekly" },
    { path: "/prodotti", priority: 0.9, freq: "weekly" },
    { path: "/percorsi", priority: 0.85, freq: "weekly" },
    { path: "/preventivo", priority: 0.9, freq: "weekly" },
    { path: "/portfolio", priority: 0.85, freq: "weekly" },
    { path: "/chiavi-in-mano", priority: 0.8, freq: "monthly" },
    { path: "/progetto-remoto", priority: 0.8, freq: "monthly" },
    { path: "/blog", priority: 0.7, freq: "weekly" },
    { path: "/chi-siamo", priority: 0.55, freq: "monthly" },
    { path: "/contatti", priority: 0.65, freq: "monthly" },
    { path: "/privacy", priority: 0.2, freq: "monthly" },
  ];

  const productRoutes = standardProducts.map((p) => ({
    url: `${base}/prodotti/${p.id}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    // GSC: /prodotti/isole già porta impressioni
    priority: p.id === "isole" ? 0.95 : 0.85,
  }));

  const blogRoutes = blogPosts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Solo schede indexabili (niente archivio tecnico / thin)
  const caseRoutes = indexablePortfolioSlugs().map((slug) => ({
    url: `${base}/portfolio/${slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: NARRATIVE_SLUGS.has(slug) ? 0.85 : 0.65,
  }));

  return [
    ...staticRoutes.map((r) => ({
      url: `${base}${r.path}`,
      lastModified: now,
      changeFrequency: r.freq,
      priority: r.priority,
    })),
    ...productRoutes,
    ...blogRoutes,
    ...caseRoutes,
  ];
}
