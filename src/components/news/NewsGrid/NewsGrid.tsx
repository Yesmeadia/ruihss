"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import type { NewsArticle, NewsCategory } from "@/types/news";
import { NewsFilters } from "@/components/news/NewsFilters/NewsFilters";
import { Button } from "@/components/common/Button/Button";
import { MotionCard } from "@/components/common/MotionCard/MotionCard";
import { formatEditorialDate } from "@/lib/utils";
import "./NewsGrid.scss";

interface NewsGridProps {
  articles: NewsArticle[];
  categories: NewsCategory[];
}

const PAGE_SIZE = 4;

export function NewsGrid({ articles, categories }: NewsGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory>("All");
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered =
    selectedCategory === "All"
      ? articles
      : articles.filter((item) => item.category === selectedCategory);

  const visibleArticles = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <section className="news-grid-section" aria-label="All News and Notices">
      <div className="news-grid-section__container">
        <NewsFilters
          categories={categories}
          activeCategory={selectedCategory}
          onSelect={(cat) => {
            setSelectedCategory(cat);
            setVisibleCount(PAGE_SIZE);
          }}
        />

        {visibleArticles.length === 0 ? (
          <p className="news-grid-section__empty">
            No notices are currently published under this category.
          </p>
        ) : (
          <div className="news-grid-section__grid">
            {visibleArticles.map((article, idx) => (
              <MotionCard key={article.slug} delay={idx * 0.05}>
                <article className="news-grid-section__card">
                  <Link
                    href={`/news/${article.slug}`}
                    className="news-grid-section__link"
                  >
                    <div className="news-grid-section__media">
                      <Image
                        src={article.featuredImage}
                        alt={article.featuredImageAlt}
                        fill
                        sizes="(max-width: 768px) 100vw, 48vw"
                        className="news-grid-section__img"
                      />
                      <span className="news-grid-section__cat">
                        {article.category}
                      </span>
                    </div>

                    <div className="news-grid-section__body">
                      <div className="news-grid-section__meta">
                        <time dateTime={article.publishedDate}>
                          {formatEditorialDate(article.publishedDate)}
                        </time>
                        <span>·</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h3 className="news-grid-section__title">
                        {article.title}
                      </h3>
                      <p className="news-grid-section__excerpt">
                        {article.excerpt}
                      </p>
                      <span className="news-grid-section__more">
                        <span>Read More</span>
                      </span>
                    </div>
                  </Link>
                </article>
              </MotionCard>
            ))}
          </div>
        )}

        {hasMore && (
          <div className="news-grid-section__load-more">
            <Button
              type="button"
              variant="outline"
              onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
            >
              Load More Notices
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
