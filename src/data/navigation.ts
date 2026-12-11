import type { NavItem } from "@/types/school";

export const primaryNavigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Campus", href: "/campus" },
  { label: "Alumni", href: "/alumni" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export const footerQuickLinks: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "MD's Message", href: "/#md-message" },
  { label: "Principal's Message", href: "/about#principal-message" },
  { label: "Academics", href: "/#academics" },
  { label: "Campuses", href: "/campus" },
  { label: "Alumni", href: "/alumni" },
  { label: "News & Notices", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export const footerAdmissionsLinks: NavItem[] = [
  { label: "Parent / Staff Login", href: "https://my-ruihss.web.app" },
  { label: "Alumni Registration", href: "https://alumni.yesindiafoundation.com/" },
  { label: "YES India Foundation", href: "https://web.yesindiafoundation.com/" },
  { label: "Admission Enquiry", href: "/contact#contact-form" },
  { label: "Campus Gallery", href: "/campus#campus-gallery" },
];
