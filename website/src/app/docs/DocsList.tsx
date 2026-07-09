"use client";

import { useState } from "react";
import Modal from "@/components/ui/Modal";
import FilterTabs from "@/components/ui/FilterTabs";
import MarkdownContent from "@/components/ui/MarkdownContent";

interface DocItem {
  slug: string;
  name: string;
  description: string;
  category: string;
  content: string;
  htmlContent: string;
}

interface DocsListProps {
  docs: DocItem[];
  categories: string[];
}

const categoryColors: Record<string, string> = {
  setup: "var(--accent-green)",
  workflow: "var(--accent-purple)",
  reference: "var(--accent-cyan)",
  ecosystem: "var(--accent-yellow)",
  operations: "var(--accent-pink)",
  general: "var(--accent-blue)",
};

export default function DocsList({ docs, categories }: DocsListProps) {
  const [selected, setSelected] = useState<DocItem | null>(null);
  const [filter, setFilter] = useState<string | null>(null);

  const filtered = filter ? docs.filter((d) => d.category === filter) : docs;

  return (
    <>
      <div className="mb-8">
        <FilterTabs categories={categories} onFilter={setFilter} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filtered.map((doc) => {
          const color = categoryColors[doc.category] || "var(--accent-purple)";
          return (
            <div
              key={doc.slug}
              className="glow-card p-5 group cursor-pointer"
              onClick={() => setSelected(doc)}
            >
              <h3
                className="font-semibold text-[var(--text-primary)] group-hover:text-white transition-colors mb-2"
                style={{ fontSize: "15px" }}
              >
                {doc.name}
              </h3>
              <p className="text-sm text-[var(--text-muted)] line-clamp-2 leading-relaxed">
                {doc.description}
              </p>
              <div className="mt-3 flex items-center gap-2">
                <span
                  className="text-[10px] font-mono px-2 py-0.5 rounded-md"
                  style={{
                    backgroundColor: `color-mix(in srgb, ${color} 15%, transparent)`,
                    color,
                  }}
                >
                  {doc.category}
                </span>
                <span
                  className="text-[10px] font-mono px-2 py-0.5 rounded-md"
                  style={{
                    backgroundColor:
                      "color-mix(in srgb, var(--accent-yellow) 15%, transparent)",
                    color: "var(--accent-yellow)",
                  }}
                >
                  {doc.slug}.md
                </span>
              </div>
            </div>
          );
        })}
      </div>
      {filtered.length === 0 && (
        <p className="text-center text-[var(--text-muted)] mt-12">
          No docs match this filter.
        </p>
      )}

      <Modal open={!!selected} onClose={() => setSelected(null)}>
        {selected && (
          <>
            <div className="flex items-center gap-3 mb-4">
              <h2 className="text-xl font-bold text-[var(--text-primary)]">
                {selected.name}
              </h2>
              <span
                className="text-[11px] font-mono px-2 py-0.5 rounded-md"
                style={{
                  backgroundColor: `color-mix(in srgb, ${categoryColors[selected.category] || "var(--accent-purple)"} 15%, transparent)`,
                  color:
                    categoryColors[selected.category] || "var(--accent-purple)",
                }}
              >
                {selected.category}
              </span>
              <span
                className="text-[11px] font-mono px-2 py-0.5 rounded-md"
                style={{
                  backgroundColor:
                    "color-mix(in srgb, var(--accent-yellow) 15%, transparent)",
                  color: "var(--accent-yellow)",
                }}
              >
                {selected.slug}.md
              </span>
            </div>
            <p className="text-sm text-[var(--text-secondary)] mb-6 leading-relaxed">
              {selected.description}
            </p>
            <MarkdownContent content={selected.htmlContent} />
          </>
        )}
      </Modal>
    </>
  );
}
