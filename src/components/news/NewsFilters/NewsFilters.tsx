"use client";

import type { NewsCategory } from "@/types/news";
import { cn } from "@/lib/utils";
import "./NewsFilters.scss";

interface NewsFiltersProps {
  categories: NewsCategory[];
  activeCategory: NewsCategory;
  onSelect: (category: NewsCategory) => void;
}

export function NewsFilters({
  categories,
  activeCategory,
  onSelect,
}: NewsFiltersProps) {
  return (
    <div
      className="news-filters"
      role="tablist"
      aria-label="Filter news by category"
    >
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          role="tab"
          aria-selected={activeCategory === category}
          className={cn(
            "news-filters__btn",
            activeCategory === category && "news-filters__btn--active"
          )}
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  );
}
