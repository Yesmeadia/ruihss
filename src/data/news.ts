import type { NewsArticle, NewsCategory } from "@/types/news";

export const newsCategories: NewsCategory[] = [
  "All",
  "Announcements",
  "Academic Activities",
  "Events",
  "Sports",
  "Achievements",
  "Examinations",
];

/**
 * Editable Editorial News & Announcements Repository
 * Structured identically to a Laravel REST API resource for seamless future integration.
 */
export const newsArticles: NewsArticle[] = [
  {
    slug: "new-academic-session-admissions-enquiry-open",
    title: "Admissions Enquiry Open for the Upcoming Academic Session",
    excerpt:
      "Parents and guardians seeking value-rooted, disciplined higher secondary education in Poonch may submit an enquiry through our Admissions Office.",
    category: "Announcements",
    publishedDate: "2026-02-15",
    readTime: "3 min read",
    author: "Admissions Office",
    featuredImage: "/images/campus/main_campus.jpg",
    featuredImageAlt: "Campus of Raza ul Uloom Islamia Higher Secondary School in Poonch",
    isFeatured: true,
    content: [
      "Raza ul Uloom Islamia Higher Secondary School, Poonch welcomes enquiries from prospective families for the upcoming academic session across our primary, middle, secondary and higher secondary wings.",
      "Our institution remains committed to offering a serene, disciplined learning environment that pairs contemporary subject mastery with timeless Islamic ethical values.",
      "Prospective parents and students are invited to visit the school office during working hours or submit an online enquiry via the Contact page to receive schedule details, stream information and documentation guidelines.",
    ],
    highlights: [
      "Enquiries open for foundational, secondary and higher secondary stages",
      "Guided campus visits available by prior office appointment",
      "Stream counseling provided for senior secondary applicants",
    ],
  },
  {
    slug: "annual-science-inquiry-exhibition-campus-showcase",
    title: "Annual Science & Inquiry Exhibition Highlights Student Innovation",
    excerpt:
      "Higher secondary students presented working models spanning environmental conservation, physics demonstrations and applied biology.",
    category: "Academic Activities",
    publishedDate: "2026-01-28",
    readTime: "4 min read",
    author: "Department of Sciences",
    featuredImage: "/images/events/science-exhibition.jpg",
    featuredImageAlt: "Students demonstrating scientific models during the exhibition",
    content: [
      "The campus hosted its Annual Science & Inquiry Exhibition, bringing together students from the middle, secondary and higher secondary wings to demonstrate practical experiments and working models.",
      "Projects addressed themes relevant to the Himalayan ecology of Poonch, renewable energy principles, water purification and human physiology, emphasizing methodical observation and clear explanation.",
      "Faculty mentors commended students for translating classroom theory into thoughtful, hands-on inquiry.",
    ],
    highlights: [
      "Student-led physics, chemistry and biology demonstrations",
      "Focus on regional sustainability and practical problem-solving",
      "Interactive peer learning sessions across grade levels",
    ],
  },
  {
    slug: "institutional-morning-assembly-character-series",
    title: "Reflections on Discipline & Gratitude: Institutional Assembly Series",
    excerpt:
      "Weekly thematic assemblies bring students and educators together to reflect on Islamic ethics, literary appreciation and civic duty.",
    category: "Events",
    publishedDate: "2026-01-14",
    readTime: "3 min read",
    author: "Student Welfare Board",
    featuredImage: "/images/events/convocation.jpg",
    featuredImageAlt: "Students gathered for an institutional morning assembly in the courtyard",
    content: [
      "Morning assemblies form a cherished pillar of daily life at Raza ul Uloom Islamia Higher Secondary School. Beyond announcements, these gatherings cultivate stillness, collective dignity and articulate public speaking.",
      "Throughout the current term, student speakers and senior teachers have led concise reflections on truthfulness, respect for parents and teachers, environmental stewardship and purposeful time management.",
      "Such shared moments reinforce the ethical compass that guides our students inside and outside the classroom.",
    ],
  },
  {
    slug: "higher-secondary-practical-laboratory-orientation",
    title: "Practical Laboratory Orientation & Examination Readiness Guidelines",
    excerpt:
      "Senior secondary students completed structured laboratory orientation sessions ahead of upcoming practical assessments.",
    category: "Examinations",
    publishedDate: "2026-01-05",
    readTime: "3 min read",
    author: "Academic Council",
    featuredImage: "/images/facilities/science-lab.jpg",
    featuredImageAlt: "Science laboratory prepared for higher secondary practical sessions",
    content: [
      "In preparation for upcoming higher secondary practical evaluations, the Department of Sciences conducted dedicated orientation sessions covering laboratory safety, experimental documentation and analytical accuracy.",
      "Students reviewed core procedures in Physics, Chemistry and Biology under direct faculty supervision, ensuring calm confidence ahead of formal assessments.",
      "Detailed examination schedules and revision advisories continue to be communicated directly through class mentors and official school notices.",
    ],
  },
  {
    slug: "inter-house-athletics-and-sportsmanship-week",
    title: "Inter-House Athletics Week Celebrates Teamwork and Vitality",
    excerpt:
      "Students participated in outdoor track, cricket and team games emphasizing fair play, physical fitness and camaraderie.",
    category: "Sports",
    publishedDate: "2025-12-18",
    readTime: "3 min read",
    author: "Physical Education Department",
    featuredImage: "/images/facilities/sports-ground.jpg",
    featuredImageAlt: "Lush green school sports field surrounded by trees",
    content: [
      "The school playground came alive during our Inter-House Athletics and Sportsmanship Week, bringing together students across age groups for structured outdoor competitions.",
      "Events highlighted endurance, teamwork and gracious conduct—reminding learners that true athletic excellence is measured as much by respect for opponents as by performance on the field.",
    ],
  },
  {
    slug: "library-reading-circle-literary-enrichment",
    title: "Library Reading Circle Deepens Literary & Research Habits",
    excerpt:
      "Guided reading circles in the school library invite students to engage deeply with Urdu, English and classical scholarly texts.",
    category: "Achievements",
    publishedDate: "2025-12-02",
    readTime: "4 min read",
    author: "Library & Languages Wing",
    featuredImage: "/images/facilities/library.jpg",
    featuredImageAlt: "School library reading tables and walnut bookshelves",
    content: [
      "To nurture reflective reading beyond prescribed textbooks, the School Library has expanded its guided Reading Circle for secondary and higher secondary learners.",
      "Students explore classical poetry, biographies of scholars, scientific essays and contemporary literature—followed by thoughtful group discussions that sharpen comprehension and articulate writing.",
    ],
  },
];

export function getNewsBySlug(slug: string): NewsArticle | undefined {
  return newsArticles.find((article) => article.slug === slug);
}

export function getRelatedNews(currentSlug: string, limit = 3): NewsArticle[] {
  const current = getNewsBySlug(currentSlug);
  const others = newsArticles.filter((article) => article.slug !== currentSlug);

  if (!current) {
    return others.slice(0, limit);
  }

  const sameCategory = others.filter((a) => a.category === current.category);
  const differentCategory = others.filter((a) => a.category !== current.category);
  return [...sameCategory, ...differentCategory].slice(0, limit);
}
