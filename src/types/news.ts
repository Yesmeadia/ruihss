export type NewsCategory =
  | "All"
  | "Announcements"
  | "Academic Activities"
  | "Events"
  | "Sports"
  | "Achievements"
  | "Examinations";

export interface NewsArticle {
  slug: string;
  title: string;
  excerpt: string;
  category: Exclude<NewsCategory, "All">;
  publishedDate: string;
  readTime: string;
  author: string;
  featuredImage: string;
  featuredImageAlt: string;
  isFeatured?: boolean;
  content: string[];
  highlights?: string[];
}
