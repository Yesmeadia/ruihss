import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { SmoothScrollProvider } from "@/providers/SmoothScrollProvider";
import { AnimationProvider } from "@/providers/AnimationProvider";
import { Navbar } from "@/components/layout/Navbar/Navbar";
import { Footer } from "@/components/layout/Footer/Footer";
import { Preloader } from "@/components/layout/Preloader/Preloader";
import { PageTransition } from "@/components/layout/PageTransition/PageTransition";
import { ScrollToTop } from "@/components/common/ScrollToTop/ScrollToTop";
import { ScrollProgress } from "@/components/common/ScrollProgress/ScrollProgress";
import { schoolContact, schoolInfo } from "@/data/school";
import { getSiteUrl } from "@/lib/utils";
import "./globals.scss";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${schoolInfo.name} – Poonch`,
    template: `%s | ${schoolInfo.shortName} Poonch`,
  },
  description: schoolInfo.description,
  keywords: [
    "Raza ul Uloom Islamia Higher Secondary School",
    "Raza ul Uloom Poonch",
    "Higher Secondary School Poonch",
    "Islamia School Jammu and Kashmir",
    "Education in Poonch",
    "Islamic academic institution Kashmir",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: schoolInfo.name,
    title: `${schoolInfo.name} – Poonch`,
    description: schoolInfo.description,
    images: [
      {
        url: "/images/campus/main_campus.jpg",
        width: 1600,
        height: 900,
        alt: `${schoolInfo.name} Campus in Poonch`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${schoolInfo.name} – Poonch`,
    description: schoolInfo.description,
    images: ["/images/campus/main_campus.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#2C3066",
  width: "device-width",
  initialScale: 1,
};

const educationalOrgJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: schoolInfo.name,
  alternateName: "Raza ul Uloom Poonch",
  url: siteUrl,
  logo: `${siteUrl}/logo/logo.svg`,
  image: `${siteUrl}/images/campus/main_campus.jpg`,
  description: schoolInfo.description,
  address: {
    "@type": "PostalAddress",
    streetAddress: schoolContact.addressLine2,
    addressLocality: schoolContact.city,
    addressRegion: schoolContact.region,
    addressCountry: "IN",
  },
  email: schoolContact.email,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(educationalOrgJsonLd),
          }}
        />
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>
        <SmoothScrollProvider>
          <AnimationProvider>
            <ScrollProgress />
            <Preloader />
            <Navbar />
            <main id="main-content" className="main-content">
              <PageTransition>{children}</PageTransition>
            </main>
            <Footer />
            <ScrollToTop />
          </AnimationProvider>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
