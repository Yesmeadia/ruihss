import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import type { NewsArticle as NewsArticleType } from "@/types/news";
import { Breadcrumb } from "@/components/common/Breadcrumb/Breadcrumb";
import { formatEditorialDate } from "@/lib/utils";
import "./NewsArticle.scss";

interface NewsArticleProps {
  article: NewsArticleType;
  related: NewsArticleType[];
}

export function NewsArticle({ article, related }: NewsArticleProps) {
  return (
    <article className="news-article">
      <div className="news-article__header-wrap">
        <div className="news-article__container-narrow">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "News", href: "/news" },
              { label: article.category },
            ]}
            theme="light"
          />

          <span className="news-article__category">{article.category}</span>
          <h1 className="news-article__title">{article.title}</h1>

          <div className="news-article__meta">
            <time dateTime={article.publishedDate}>
              {formatEditorialDate(article.publishedDate)}
            </time>
            <span>·</span>
            <span>{article.author}</span>
            <span>·</span>
            <span>{article.readTime}</span>
          </div>
        </div>
      </div>

      <div className="news-article__container">
        <div className="news-article__featured-image">
          <Image
            src={article.featuredImage}
            alt={article.featuredImageAlt}
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1180px"
            className="news-article__img"
          />
        </div>
      </div>

      <div className="news-article__container-narrow">
        <div className="news-article__body">
          <p className="news-article__lead">{article.excerpt}</p>

          {article.content.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}

          {article.highlights && article.highlights.length > 0 && (
            <div className="news-article__highlights">
              <h2>Key Highlights</h2>
              <ul>
                {article.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="news-article__back-row">
          <Link href="/news" className="news-article__back-link">
            <ArrowLeft size={16} aria-hidden="true" />
            <span>Back to All News &amp; Notices</span>
          </Link>
        </div>
      </div>

      {related.length > 0 && (
        <section
          className="news-article__related"
          aria-label="Related Articles"
        >
          <div className="news-article__container">
            <h2 className="news-article__related-heading">Related Notices</h2>
            <div className="news-article__related-grid">
              {related.map((item) => (
                <article
                  key={item.slug}
                  className="news-article__related-card"
                >
                  <Link href={`/news/${item.slug}`}>
                    <span className="news-article__related-cat">
                      {item.category}
                    </span>
                    <h3>{item.title}</h3>
                    <div className="news-article__related-footer">
                      <time dateTime={item.publishedDate}>
                        {formatEditorialDate(item.publishedDate)}
                      </time>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
