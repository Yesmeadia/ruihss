import type { Metadata } from "next";
import { CampusHero } from "@/components/campus/CampusHero/CampusHero";
import { CampusesList } from "@/components/campus/CampusesList/CampusesList";
import { CampusOverview } from "@/components/campus/CampusOverview/CampusOverview";
import { Facilities } from "@/components/campus/Facilities/Facilities";
import { Laboratories } from "@/components/campus/Laboratories/Laboratories";
import { Library } from "@/components/campus/Library/Library";
import { Sports } from "@/components/campus/Sports/Sports";
import { CampusGallery } from "@/components/campus/CampusGallery/CampusGallery";
import { HomeContact } from "@/components/home/HomeContact/HomeContact";
import { schoolInfo } from "@/data/school";

export const metadata: Metadata = {
  title: "Campuses & Facilities",
  description: `Explore the four campuses (Allapir, Parade, Crescent, ECYES), classrooms, science and computer laboratories, library and sports grounds of ${schoolInfo.name}.`,
  alternates: {
    canonical: "/campus",
  },
};

export default function CampusPage() {
  return (
    <>
      <CampusHero />
      <CampusesList />
      <CampusOverview />
      <Facilities />
      <Laboratories />
      <Library />
      <Sports />
      <CampusGallery />
      <HomeContact />
    </>
  );
}
