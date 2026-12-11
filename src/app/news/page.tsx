import type { Metadata } from "next";
import { NewsHero } from "@/components/news/NewsHero/NewsHero";
import { FeaturedNews } from "@/components/news/FeaturedNews/FeaturedNews";
import { NewsGrid } from "@/components/news/NewsGrid/NewsGrid";
import { HomeContact } from "@/components/home/HomeContact/HomeContact";
import { newsArticles, newsCategories } from "@/data/news";
import { schoolInfo } from "@/data/school";

export const metadata: Metadata = {
  title: "News & Announcements",
  description: `Official announcements, academic notices, exhibitions, sports and campus news from ${schoolInfo.name}, Poonch.`,
  alternates: {
    canonical: "/news",
  },
};

export default function NewsPage() {
  const featured =
    newsArticles.find((article) => article.isFeatured) || newsArticles[0];

  return (
    <>
      <NewsHero />
      <FeaturedNews article={featured} />
      <NewsGrid articles={newsArticles} categories={newsCategories} />
      <HomeContact />
    </>
  );
}
