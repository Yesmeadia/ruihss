import type {
  AlumniInfoData,
  CampusUnit,
  CoreValue,
  HistoryMilestone,
  LeadershipMember,
  MdMessageData,
  PrincipalProfileData,
  SchoolContact,
  SchoolMetric,
} from "@/types/school";

/**
 * Official Institutional Data Store — RUIHSS Poonch
 * Structured cleanly for direct updates or future Laravel CMS/API integration.
 */
export const schoolInfo = {
  name: "RAZA UL ULOOM ISLAMIA HIGHER SECONDARY SCHOOL",
  shortName: "RAZA UL ULOOM ISLAMIA",
  subtitle: "HIGHER SECONDARY SCHOOL",
  abbreviation: "RUIHSS POONCH",
  monumentNote: "The monument of A’la Hazrath (R.A), under YES India Foundation.",
  location: "Poonch, Jammu & Kashmir, India",
  region: "Poonch, J&K",
  motto: "Rooted in legacy, guided by values, and committed to shaping the future.",
  tagline: "Education Rooted in Values. Excellence Beyond Boundaries.",
  udiseCode: "01110902404",
  board: "JKBOSE (J&K Board of School Education)",
  parentPortalUrl: "https://my-ruihss.web.app",
  alumniPortalUrl: "https://alumni.yesindiafoundation.com/",
  foundationUrl: "https://web.yesindiafoundation.com/",
  description:
    "Raza Ul Uloom Islamia Higher Secondary School (RUIHSS), Poonch, is an institution with a proud legacy of approximately 85 years in the field of education. Rooted in the values of knowledge, discipline, moral integrity and service, the school has played a significant role in shaping generations of students in Poonch.",
  establishedLabel: "~85 Years of Legacy — Under YES India Foundation",
  affiliationNote: "Affiliated to JKBOSE · UDISE Code: 01110902404",
};

export const schoolHistoryFull: string[] = [
  "Raza Ul Uloom Islamia Higher Secondary School (RUIHSS), Poonch, is an institution with a proud legacy of approximately 85 years in the field of education. Rooted in the values of knowledge, discipline, moral integrity and service, the school has played a significant role in shaping generations of students in Poonch.",
  "Over the decades, the institution has evolved into a prominent centre of learning, blending academic excellence with moral and value-based education. As part of the educational network of YES India Foundation, the school continues to uphold a vision of educational empowerment, character building and social responsibility. YES India Foundation, with its educational initiatives and institutions across various states of India, works towards nurturing academically capable, morally conscious and socially responsible generations.",
  "The school has continued to grow in its academic strength, infrastructure, extracurricular pursuits, sports and cultural activities, guided by dedicated teachers and a vision of holistic education. Its alumni have gone on to serve in various fields, including civil services, defence, policing, education and other professions.",
  "Today, with approximately 2,400 students and 182 teaching staff, RUIHSS continues its mission of combining quality education with moral upbringing, carrying forward its historic legacy while preparing students for the challenges and opportunities of the future.",
];

export const schoolContact: SchoolContact = {
  addressLine1: "Raza Ul Uloom Islamia Higher Secondary School",
  addressLine2: "Gousia Market, Near Parade Ground, Poonch, J&K 185101",
  city: "Poonch",
  region: "Jammu & Kashmir",
  country: "India",
  phone: "+91 1965 222886",
  admissionsPhone: "+91 1965 222886 (Landline)",
  email: "yesruihss@gmail.com",
  admissionsEmail: "yesruihss@gmail.com",
  officeHours: [
    { days: "Monday – Saturday", hours: "School Office Hours (As per Academic Session)" },
    { days: "Friday", hours: "Adjusted Session Schedule" },
    { days: "Sunday & Gazetted Holidays", hours: "Closed" },
  ],
  mapEmbedUrl:
    "https://www.google.com/maps?q=Gousia+Market,Parade+Ground,Poonch,Jammu+and+Kashmir,185101&output=embed",
  mapDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Raza+Ul+Uloom+Islamia+Higher+Secondary+School+Gousia+Market+Poonch",
};

export const mdMessage: MdMessageData = {
  name: "Shoukath Naeemi Al Bukhari",
  designation: "Managing Director, YES India Foundation",
  organization: "YES India Foundation",
  organizationUrl: "https://web.yesindiafoundation.com/",
  paragraphs: [
    "Mere education is not the solution for contemporary India, nor for the recent world. It solves problems, but only when it is alloyed with human values. Therefore, value-based education is the best development any country can fearlessly invest in. It is also the best service anyone can find everlasting satisfaction in.",
    "Still, villages of our proud India miss it. This is because India is beyond calculations. YES India Foundation stands for value-based education, to bring up the best leaders of the next generation.",
    "Inviting you too to join us.",
  ],
};

export const principalProfile: PrincipalProfileData = {
  name: "Nisar Palamadathil",
  designation: "Principal, Raza Ul Uloom Islamia Higher Secondary School, Poonch",
  qualification: "Academic Leadership — Under YES India Foundation",
  portrait: "/images/leadership/principal.png",
  quote:
    "We believe that education is not merely about achievements, but also about character, compassion and lifelong learning.",
  shortMessage: [
    "Raza Ul Uloom Islamia Higher Secondary School, Poonch, stands committed to nurturing academic excellence, moral values, discipline, creativity and holistic development in every student. With a proud legacy of education and service, we strive to empower our students to become responsible citizens and future leaders.",
    "We believe that education is not merely about achievements, but also about character, compassion and lifelong learning. Together with our dedicated staff and supportive parents, we continue to move forward towards a brighter future.",
  ],
  fullMessage: [
    "Raza Ul Uloom Islamia Higher Secondary School, Poonch, stands committed to nurturing academic excellence, moral values, discipline, creativity and holistic development in every student. With a proud legacy of education and service, we strive to empower our students to become responsible citizens and future leaders.",
    "We believe that education is not merely about achievements, but also about character, compassion and lifelong learning. Together with our dedicated staff and supportive parents, we continue to move forward towards a brighter future.",
    "With approximately 2,400 students and 182 dedicated teaching staff across our four campuses, our faculty works closely with families to ensure every child learns with confidence, clarity and enduring moral integrity.",
  ],
};

export const leadershipTeam: LeadershipMember[] = [
  {
    id: "managing-director",
    name: "Shoukath Naeemi Al Bukhari",
    role: "Managing Director, YES India Foundation",
    department: "YES India Foundation",
    bio: "Guides the vision of value-based education across YES India Foundation's educational network, empowering rural and regional communities to raise principled leaders of the next generation.",
  },
  {
    id: "principal",
    name: "Nisar Palamadathil",
    role: "Principal, RUIHSS Poonch",
    department: "Executive Leadership",
    bio: "Leads academic excellence, moral formation, faculty mentorship and holistic student development across all wings and campuses of Raza Ul Uloom Islamia Higher Secondary School.",
  },
  {
    id: "academic-council",
    name: "182 Teaching Staff & Academic Council",
    role: "Educators & Subject Mentors",
    department: "Arts, Science & Foundational Wings",
    bio: "Dedicated teachers guiding approximately 2,400 students through JKBOSE curricula up to Class 12 with regular assessments, laboratory instruction and attentive mentorship.",
  },
  {
    id: "student-affairs",
    name: "Co-Curricular & Student Welfare Board",
    role: "Sports, Culture & Character Guidance",
    department: "Student Life",
    bio: "Coordinates competitions, sports, cultural gatherings and activities beyond the classroom that build talent, confidence and leadership.",
  },
];

export const schoolStatistics: SchoolMetric[] = [
  {
    id: "legacy",
    label: "Years of Legacy",
    value: "~85",
    detail: "Approximately 85 years of shaping generations of students with knowledge and integrity.",
  },
  {
    id: "students",
    label: "Students",
    value: "~2,400",
    detail: "Learners guided across foundational, secondary and senior secondary stages.",
  },
  {
    id: "faculty",
    label: "Teaching Staff",
    value: "182",
    detail: "Dedicated educators committed to academic rigor and moral upbringing.",
  },
  {
    id: "board",
    label: "Affiliated Board",
    value: "JKBOSE",
    detail: "Studies up to Class 12 (Higher Secondary) · UDISE Code: 01110902404.",
  },
  {
    id: "campuses",
    label: "Total Campuses",
    value: "4 Campuses",
    detail: "Allapir Campus, Parade Campus, Crescent Campus and ECYES Campus.",
  },
  {
    id: "alumni",
    label: "Alumni Network",
    value: "10,000+",
    detail: "Graduates serving in civil services, defence, policing, education and other professions.",
  },
];

export const schoolCampuses: CampusUnit[] = [
  {
    id: "allapir-campus",
    index: "01",
    name: "Allapir Campus",
    image: "/images/campus/allapir_campus.jpg",
    description:
      "Dedicated learning wing upholding structured classroom instruction, discipline and supportive student mentorship.",
  },
  {
    id: "parade-campus",
    index: "02",
    name: "Parade Campus",
    image: "/images/campus/main_campus.jpg",
    description:
      "Located near Parade Ground in Gousia Market, serving as a central hub for higher secondary academics and institutional administration.",
  },
  {
    id: "crescent-campus",
    index: "03",
    name: "Crescent Campus",
    image: "/images/campus/crescent_campus.jpeg",
    description:
      "Purpose-focused educational campus nurturing foundational literacy, academic confidence and value-based student growth.",
  },
  {
    id: "ecyes-campus",
    index: "04",
    name: "ECYES Campus",
    image: "/images/campus/ecyes_campus.png",
    description:
      "Part of the YES India Foundation educational ecosystem supporting modern pedagogy alongside ethical character development.",
  },
];

export const alumniInfo: AlumniInfoData = {
  count: "10,000+",
  title: "Alumni Network",
  summary:
    "More than 10,000 alumni. Former students of the school are invited to register.",
  description:
    "Over approximately 85 years of educational service, Raza Ul Uloom Islamia Higher Secondary School has nurtured more than 10,000 alumni who have gone on to serve with distinction across Jammu & Kashmir, India and abroad.",
  fields: [
    "Civil Services & Public Administration",
    "Defence & Armed Forces",
    "Policing & Law Enforcement",
    "Education & Academia",
    "Medicine, Engineering & Diverse Professions",
  ],
  registrationUrl: "https://alumni.yesindiafoundation.com/",
  foundationUrl: "https://web.yesindiafoundation.com/",
};

export const coreValues: CoreValue[] = [
  {
    id: "knowledge",
    index: "01",
    title: "Pursuit of Knowledge",
    subtitle: "Ilm & Intellectual Inquiry",
    description:
      "Cultivating curiosity, analytical rigor and a lifelong reverence for learning up to Class 12 under JKBOSE.",
  },
  {
    id: "character",
    index: "02",
    title: "Moral Integrity",
    subtitle: "Akhlaq & Compassion",
    description:
      "Shaping capable, compassionate and responsible citizens whose conduct reflects inner conviction.",
  },
  {
    id: "discipline",
    index: "03",
    title: "Structured Discipline",
    subtitle: "Order & Self-Mastery",
    description:
      "Establishing calm, respectful routines that foster concentration, punctuality and personal accountability.",
  },
  {
    id: "islamic-values",
    index: "04",
    title: "Faith & Human Values",
    subtitle: "Monument of A’la Hazrath (R.A)",
    description:
      "Honoring Islamic educational traditions and human values under YES India Foundation that harmonize faith with modern education.",
  },
  {
    id: "confidence",
    index: "05",
    title: "Learning with Confidence",
    subtitle: "Every Child Has Ability",
    description:
      "Recognizing that every child has ability—our task is to help it grow through attentive mentorship and regular assessment.",
  },
  {
    id: "service",
    index: "06",
    title: "Service to Society",
    subtitle: "Leadership & Responsibility",
    description:
      "Preparing graduates to serve their families, communities and nation across civil services, defence, policing, education and beyond.",
  },
];

export const historyMilestones: HistoryMilestone[] = [
  {
    era: "~85 Years Legacy",
    title: "The Monument of A’la Hazrath (R.A)",
    description:
      "Rooted in the values of knowledge, discipline, moral integrity and service, RUIHSS has played a foundational role in shaping generations of students over approximately 85 years.",
  },
  {
    era: "YES India Network",
    title: "Educational Empowerment & Character Building",
    description:
      "As part of the educational network of YES India Foundation, the school upholds a nationwide vision of value-based education, character building and social responsibility.",
  },
  {
    era: "4 Campuses",
    title: "Growth in Academics, Infrastructure & Co-Curriculars",
    description:
      "Expanded across Allapir, Parade, Crescent and ECYES campuses—strengthening academics, sports, cultural pursuits and extracurricular excellence.",
  },
  {
    era: "Today & Beyond",
    title: "~2,400 Students, 182 Teachers & 10,000+ Alumni",
    description:
      "Continues its mission of combining quality JKBOSE higher secondary education with moral upbringing, preparing confident citizens and future leaders.",
  },
];

export const visionMission = {
  vision: {
    eyebrow: "Our Vision",
    title:
      "A learning community that nurtures capable, compassionate and responsible citizens.",
    description:
      "Rooted in legacy, guided by values, and committed to shaping the future—building generations who serve their families and society with integrity.",
  },
  mission: {
    eyebrow: "Our Mission",
    title:
      "To give quality education grounded in moral values, and to help every child learn with confidence.",
    points: [
      "Provide structured classroom learning up to Class 12 under the J&K Board of School Education (JKBOSE).",
      "Offer focused Arts & Science streams for senior secondary students with regular assessments.",
      "Encourage competitions, sports and cultural activities beyond the classroom that build talent and leadership.",
      "Combine academic excellence with moral upbringing under the YES India Foundation vision.",
    ],
  },
};
