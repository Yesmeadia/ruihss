import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero/Hero";
import { Welcome } from "@/components/home/Welcome/Welcome";
import { SchoolStatistics } from "@/components/home/SchoolStatistics/SchoolStatistics";
import { MdMessage } from "@/components/home/MdMessage/MdMessage";
import { PrincipalMessage } from "@/components/home/PrincipalMessage/PrincipalMessage";
import { AcademicPrograms } from "@/components/home/AcademicPrograms/AcademicPrograms";
import { CampusesList } from "@/components/campus/CampusesList/CampusesList";
import { AlumniSection } from "@/components/home/AlumniSection/AlumniSection";
import { GalleryPreview } from "@/components/home/GalleryPreview/GalleryPreview";
import { HomeContact } from "@/components/home/HomeContact/HomeContact";
import { schoolInfo } from "@/data/school";

export const metadata: Metadata = {
  title: `${schoolInfo.name} – Poonch`,
  description: schoolInfo.description,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Welcome />
      <SchoolStatistics />
      <MdMessage />
      <PrincipalMessage />
      <AcademicPrograms />
      <CampusesList />
      <AlumniSection />
      <GalleryPreview />
      <HomeContact />
    </>
  );
}
