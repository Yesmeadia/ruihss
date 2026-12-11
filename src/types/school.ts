export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface SchoolContact {
  addressLine1: string;
  addressLine2: string;
  city: string;
  region: string;
  country: string;
  phone: string;
  admissionsPhone: string;
  email: string;
  admissionsEmail: string;
  officeHours: {
    days: string;
    hours: string;
  }[];
  mapEmbedUrl: string;
  mapDirectionsUrl: string;
}

export interface PrincipalProfileData {
  name: string;
  designation: string;
  qualification: string;
  portrait: string;
  quote: string;
  shortMessage: string[];
  fullMessage: string[];
}

export interface MdMessageData {
  name: string;
  designation: string;
  organization: string;
  organizationUrl: string;
  paragraphs: string[];
}

export interface CampusUnit {
  id: string;
  index: string;
  name: string;
  description: string;
  image: string;
}

export interface AlumniInfoData {
  count: string;
  title: string;
  summary: string;
  description: string;
  fields: string[];
  registrationUrl: string;
  foundationUrl: string;
}

export interface LeadershipMember {
  id: string;
  name: string;
  role: string;
  department: string;
  bio: string;
  image?: string;
}

export interface SchoolMetric {
  id: string;
  label: string;
  value: string;
  detail: string;
  editableNote?: string;
}

export interface AcademicProgram {
  id: string;
  level: string;
  title: string;
  subtitle: string;
  description: string;
  focusAreas: string[];
  image: string;
}

export interface CoreValue {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
}

export interface FacilityItem {
  id: string;
  slug: string;
  index: string;
  category: string;
  title: string;
  summary: string;
  description: string[];
  highlights: string[];
  image: string;
  aspect: "landscape" | "portrait" | "wide";
}

export interface AchievementItem {
  id: string;
  category: string;
  title: string;
  description: string;
  highlightLabel: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: "Campus" | "Academics" | "Facilities" | "Student Life" | "Events";
  span?: "tall" | "wide" | "normal";
}

export interface HistoryMilestone {
  era: string;
  title: string;
  description: string;
}
