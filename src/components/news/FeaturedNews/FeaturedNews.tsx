import Link from "next/link";
import Image from "next/image";
import { ScrollReveal } from "@/components/common/ScrollReveal/ScrollReveal";
import type { NewsArticle } from "@/types/news";
import { formatEditorialDate } from "@/lib/utils";
import "./FeaturedNews.scss";

interface FeaturedNewsProps {
  article: NewsArticle;
}

export function FeaturedNews({ article }: FeaturedNewsProps) {
  return (
    <section className="featured-news" aria-label="Featured Announcement">
      <div className="featured-news__container">
        <ScrollReveal direction="up">
          <article className="featured-news__card">
            <Link
              href={`/news/${article.slug}`}
              className="featured-news__media-link"
            >
              <div className="featured-news__media">
                <Image
                  src={article.featuredImage}
                  alt={article.featuredImageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 56vw"
                  className="featured-news__img"
                />
              </div>
            </Link>

            <div className="featured-news__content">
              <span className="featured-news__badge">
                Featured · {article.category}
              </span>
              <div className="featured-news__meta">
                <time dateTime={article.publishedDate}>
                  {formatEditorialDate(article.publishedDate)}
                </time>
                <span>·</span>
                <span>{article.readTime}</span>
                <span>·</span>
                <span>{article.author}</span>
              </div>
              <h2 className="featured-news__title">
                <Link href={`/news/${article.slug}`}>{article.title}</Link>
              </h2>
              <p className="featured-news__excerpt">{article.excerpt}</p>
              <Link
                href={`/news/${article.slug}`}
                className="featured-news__cta"
              >
                <span>Read Full Announcement</span>
              </Link>
            </div>
          </article>
        </ScrollReveal>
      </div>
    </section>
  );
}
