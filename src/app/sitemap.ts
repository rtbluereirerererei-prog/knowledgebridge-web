import type { MetadataRoute } from "next";
import fs from "node:fs";
import path from "node:path";

const BASE = "https://knowledge-bridge.co.jp";

/**
 * 動的サイトマップ。
 * - 固定ページは明示。
 * - /blog 配下は src/app/blog の各記事ディレクトリ（page.tsx を持つもの）を
 *   ビルド時に自動列挙するため、記事を追加・削除しても自動で反映される。
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticPages: MetadataRoute.Sitemap = [
    { url: `${BASE}`, lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: `${BASE}/service`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/plans`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE}/flow`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/cases`, lastModified: now, changeFrequency: "weekly", priority: 0.8 },
    { url: `${BASE}/blog`, lastModified: now, changeFrequency: "daily", priority: 0.9 },
    { url: `${BASE}/company`, lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE}/privacy`, lastModified: now, changeFrequency: "yearly", priority: 0.3 },
  ];

  let blogPages: MetadataRoute.Sitemap = [];
  try {
    const blogDir = path.join(process.cwd(), "src", "app", "blog");
    const slugs = fs
      .readdirSync(blogDir, { withFileTypes: true })
      .filter(
        (d) =>
          d.isDirectory() &&
          fs.existsSync(path.join(blogDir, d.name, "page.tsx")),
      )
      .map((d) => d.name);
    blogPages = slugs.map((slug) => ({
      url: `${BASE}/blog/${slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.8,
    }));
  } catch {
    blogPages = [];
  }

  return [...staticPages, ...blogPages];
}
