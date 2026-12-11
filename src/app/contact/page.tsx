import type { Metadata } from "next";
import { ContactHero } from "@/components/contact/ContactHero/ContactHero";
import { ContactInformation } from "@/components/contact/ContactInformation/ContactInformation";
import { ContactForm } from "@/components/contact/ContactForm/ContactForm";
import { LocationMap } from "@/components/contact/LocationMap/LocationMap";
import { schoolInfo } from "@/data/school";
import "./contact.scss";

export const metadata: Metadata = {
  title: "Contact & Admission Enquiry",
  description: `Contact ${schoolInfo.name}, Poonch for admission enquiries, school office hours, academic streams and campus directions.`,
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <section className="contact-main">
        <div className="contact-main__container">
          <div className="contact-main__grid">
            <ContactInformation />
            <ContactForm />
          </div>
        </div>
      </section>
      <LocationMap />
    </>
  );
}
