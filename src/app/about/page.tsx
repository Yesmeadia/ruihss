import type { Metadata } from "next";
import { AboutHero } from "@/components/about/AboutHero/AboutHero";
import { SchoolHistory } from "@/components/about/SchoolHistory/SchoolHistory";
import { VisionMission } from "@/components/about/VisionMission/VisionMission";
import { MdMessage } from "@/components/home/MdMessage/MdMessage";
import { PrincipalProfile } from "@/components/about/PrincipalProfile/PrincipalProfile";
import { Leadership } from "@/components/about/Leadership/Leadership";
import { EducationalPhilosophy } from "@/components/about/EducationalPhilosophy/EducationalPhilosophy";
import { HomeContact } from "@/components/home/HomeContact/HomeContact";
import { schoolInfo } from "@/data/school";

export const metadata: Metadata = {
  title: "About Our Institution",
  description: `Learn about the ~85-year legacy, vision, mission, leadership and value-based education of ${schoolInfo.name}, under YES India Foundation.`,
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <SchoolHistory />
      <VisionMission />
      <MdMessage />
      <PrincipalProfile />
      <Leadership />
      <EducationalPhilosophy />
      <HomeContact />
    </>
  );
}
