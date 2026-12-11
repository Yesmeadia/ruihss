import type { FacilityItem } from "@/types/school";

export const campusFacilities: FacilityItem[] = [
  {
    id: "architecture",
    slug: "architecture",
    index: "01",
    category: "Campus Architecture",
    title: "Dignified Academic Architecture",
    summary:
      "Set against the serene mountain horizon of Poonch, the campus blends enduring institutional dignity with calm, sunlit spaces for focused learning.",
    description: [
      "The physical environment of Raza ul Uloom Islamia Higher Secondary School is intentionally organized to inspire calm concentration and institutional pride.",
      "Open courtyards, structured academic blocks and well-ventilated corridors allow natural light and mountain air to accompany daily school life.",
    ],
    highlights: [
      "Calm, secure and well-maintained academic campus",
      "Dedicated wings for school stages and administration",
      "Courtyard spaces for morning assembly and student interaction",
    ],
    image: "/images/campus/main_campus.jpg",
    aspect: "landscape",
  },
  {
    id: "classrooms",
    slug: "classrooms",
    index: "02",
    category: "Learning Spaces",
    title: "Sunlit, Orderly Classrooms",
    summary:
      "Purpose-designed classrooms that prioritize clarity, acoustic comfort and attentive teacher-student engagement.",
    description: [
      "Every classroom is arranged to support structured dialogue, clear visual instruction and sustained academic focus.",
      "Ample daylight and disciplined seating foster a respectful atmosphere where students feel encouraged to question, reason and excel.",
    ],
    highlights: [
      "Well-ventilated rooms with natural daylight",
      "Organized seating for attentive faculty mentorship",
      "Clean instructional boards and learning aids",
    ],
    image: "/images/facilities/classroom.jpg",
    aspect: "landscape",
  },
  {
    id: "science-laboratories",
    slug: "laboratories",
    index: "03",
    category: "Scientific Inquiry",
    title: "Science Laboratories",
    summary:
      "Dedicated practical workspaces for Physics, Chemistry and Biology where theoretical concepts come alive through observation.",
    description: [
      "Higher secondary scientific education demands hands-on rigor. Our science laboratories provide students with structured practical sessions supervised by experienced subject teachers.",
      "From optical apparatus and chemical titrations to biological microscopy, students learn precision, safety and empirical methodology.",
    ],
    highlights: [
      "Practical instruction for Physics, Chemistry & Biology",
      "Structured lab benches, microscopes and apparatus",
      "Supervised board-aligned experimentation",
    ],
    image: "/images/facilities/science-lab.jpg",
    aspect: "landscape",
  },
  {
    id: "computer-laboratory",
    slug: "computer-lab",
    index: "04",
    category: "Digital Competence",
    title: "Computer Laboratory",
    summary:
      "A focused digital workspace introducing students to computing fundamentals, productivity tools and modern technological literacy.",
    description: [
      "To prepare learners for contemporary higher education, our computer laboratory provides guided practical access to desktop computing systems.",
      "Students develop fluency in structured digital workflows, foundational programming concepts and responsible technology use.",
    ],
    highlights: [
      "Dedicated individual workstations for guided sessions",
      "Curriculum-aligned digital literacy and computing",
      "Calm, well-lit technical environment",
    ],
    image: "/images/facilities/computer-lab.jpg",
    aspect: "landscape",
  },
  {
    id: "library",
    slug: "library",
    index: "05",
    category: "Reading & Research",
    title: "The School Library",
    summary:
      "A quiet sanctuary of books, reference volumes and literary heritage designed to cultivate independent reading habits.",
    description: [
      "The library serves as the intellectual heart of our campus—offering textbooks, reference encyclopedias, literature and Islamic heritage titles in a tranquil reading space.",
      "Students are encouraged to read beyond the syllabus, cultivating depth of vocabulary, reflection and research discipline.",
    ],
    highlights: [
      "Curated academic, literary and reference collections",
      "Quiet reading tables for independent study",
      "Guidance for developing lifelong reading habits",
    ],
    image: "/images/facilities/library.jpg",
    aspect: "landscape",
  },
  {
    id: "sports",
    slug: "sports",
    index: "06",
    category: "Athletics & Recreation",
    title: "Sports & Playground",
    summary:
      "Open outdoor grounds encouraging physical vitality, teamwork, sportsmanship and resilience amidst Poonch's natural surroundings.",
    description: [
      "Sound physical health strengthens intellectual endurance. Our outdoor playground supports organized sports, physical education and inter-house athletic engagements.",
      "Through team games and structured recreation, students learn fairness, perseverance and camaraderie.",
    ],
    highlights: [
      "Open field for outdoor team games and athletics",
      "Regular physical education and student tournaments",
      "Focus on sportsmanship, health and teamwork",
    ],
    image: "/images/facilities/sports-ground.jpg",
    aspect: "wide",
  },
];
