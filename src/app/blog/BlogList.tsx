"use client";

import { useState, useMemo } from "react";
import Link from "next/link";

export type Article = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  mall: string;
};

const CATEGORIES = [
  "売上・分析改善",
  "集客・SEO",
  "広告・販促",
  "商品ページ・CVR",
  "CRM・リピート",
  "代行・外注",
  "組織・体制",
  "AI内製化",
  "戦略・多モール",
];

const MALLS = ["楽天", "全モール共通"];

const ALL = "すべて";

function Chip({
  label,
  selected,
  onClick,
}: {
  label: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors border ${
        selected
          ? "bg-accent text-white border-accent"
          : "bg-white text-gray-600 border-gray-300 hover:border-accent/50 hover:text-accent"
      }`}
    >
      {label}
    </button>
  );
}

export default function BlogList({ articles }: { articles: Article[] }) {
  const [category, setCategory] = useState<string>(ALL);
  const [mall, setMall] = useState<string>(ALL);

  const filtered = useMemo(
    () =>
      articles.filter(
        (a) =>
          (category === ALL || a.category === category) &&
          (mall === ALL || a.mall === mall)
      ),
    [articles, category, mall]
  );

  return (
    <section className="py-20">
      <div className="max-w-4xl mx-auto px-4">
        {/* フィルター */}
        <div className="mb-12 space-y-6">
          <div>
            <h2
              id="filter-category"
              className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-3"
            >
              カテゴリで絞る
            </h2>
            <div
              role="group"
              aria-labelledby="filter-category"
              className="flex flex-wrap gap-2"
            >
              <Chip
                label={ALL}
                selected={category === ALL}
                onClick={() => setCategory(ALL)}
              />
              {CATEGORIES.map((c) => (
                <Chip
                  key={c}
                  label={c}
                  selected={category === c}
                  onClick={() => setCategory(c)}
                />
              ))}
            </div>
          </div>

          <div>
            <h2
              id="filter-mall"
              className="text-xs font-bold tracking-widest text-gray-500 uppercase mb-3"
            >
              モールで絞る
            </h2>
            <div
              role="group"
              aria-labelledby="filter-mall"
              className="flex flex-wrap gap-2"
            >
              <Chip
                label={ALL}
                selected={mall === ALL}
                onClick={() => setMall(ALL)}
              />
              {MALLS.map((m) => (
                <Chip
                  key={m}
                  label={m}
                  selected={mall === m}
                  onClick={() => setMall(m)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* 件数 */}
        <p className="mb-6 text-sm text-gray-500" aria-live="polite">
          {filtered.length}件の記事
        </p>

        {/* 一覧 */}
        {filtered.length > 0 ? (
          <div className="space-y-8">
            {filtered.map((a) => (
              <Link
                key={a.slug}
                href={`/blog/${a.slug}`}
                className="block border border-gray-200 rounded-xl p-8 hover:border-accent/50 hover:shadow-sm transition-all"
              >
                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <span className="bg-accent/10 text-accent font-medium px-3 py-0.5 rounded-full text-xs">
                    {a.category}
                  </span>
                  <span className="text-gray-400 text-xs">{a.mall}</span>
                  <time dateTime={a.date} className="ml-auto">
                    {a.date.replace(/-/g, ".")}
                  </time>
                </div>
                <h3 className="mt-3 text-lg md:text-xl font-bold text-navy-900">
                  {a.title}
                </h3>
                <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                  {a.description}
                </p>
              </Link>
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-gray-300 rounded-xl py-16 text-center">
            <p className="text-gray-500">
              条件に合う記事が見つかりませんでした。
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory(ALL);
                setMall(ALL);
              }}
              className="mt-4 text-sm font-medium text-accent hover:underline"
            >
              絞り込みをリセット
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
