import type { AcademicProgram } from "@/types/school";

export const academicPrograms: AcademicProgram[] = [
  {
    id: "classroom-learning",
    level: "01",
    title: "Classroom Learning",
    subtitle: "Studies up to Class 12 under JKBOSE",
    description:
      "Structured, concept-driven classroom instruction from foundational stages up to Class 12 under the J&K Board of School Education (UDISE Code: 01110902404).",
    focusAreas: [
      "JKBOSE Affiliated Curriculum up to Class 12",
      "Strong Foundational Literacy & Numeracy",
      "Attentive Mentorship by 182 Teaching Staff",
      "Confidence-Building Classroom Environment",
    ],
    image: "/images/facilities/classroom.jpg",
  },
  {
    id: "arts-and-science",
    level: "02",
    title: "Arts & Science",
    subtitle: "Streams for Senior Secondary Students",
    description:
      "Focused senior secondary pathways in Science and Arts—equipping higher secondary students with laboratory rigor, analytical clarity and university readiness.",
    focusAreas: [
      "Science Stream (Physics, Chemistry, Biology & Math)",
      "Arts & Humanities Disciplines",
      "Dedicated Practical Laboratory Sessions",
      "Career & Higher Education Guidance",
    ],
    image: "/images/facilities/science-lab.jpg",
  },
  {
    id: "regular-assessment",
    level: "03",
    title: "Regular Assessment",
    subtitle: "Tests and Exams to Follow Progress",
    description:
      "Continuous tests, periodic examinations and constructive feedback enable teachers and parents to track every student's growth and help every child learn with confidence.",
    focusAreas: [
      "Periodic Unit Tests & Term Examinations",
      "Individual Progress Tracking",
      "JKBOSE Board Examination Preparation",
      "Parent–Teacher Academic Coordination",
    ],
    image: "/images/students/academic-focus.jpg",
  },
  {
    id: "beyond-the-classroom",
    level: "04",
    title: "Beyond the Classroom",
    subtitle: "Competitions & Activities for Talent and Leadership",
    description:
      "Extracurricular pursuits, literary forums, sports and cultural activities build confidence, creativity, teamwork and principled leadership alongside moral values.",
    focusAreas: [
      "Academic & Literary Competitions",
      "Sports & Inter-House Athletics",
      "Cultural Programmes & Morning Assemblies",
      "Value-Based Character & Leadership Formation",
    ],
    image: "/images/facilities/library.jpg",
  },
];
