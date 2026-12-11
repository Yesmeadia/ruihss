import Image from "next/image";
import { Breadcrumb } from "@/components/common/Breadcrumb/Breadcrumb";
import "./ContactHero.scss";

export function ContactHero() {
  return (
    <section className="contact-hero" aria-label="Contact School Office">
      <div className="contact-hero__media" aria-hidden="true">
        <Image
          src="/images/campus/main_campus.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="contact-hero__img"
        />
        <div className="contact-hero__overlay" />
      </div>

      <div className="contact-hero__container">
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "Contact" }]}
          theme="dark"
        />
        <h1 className="contact-hero__title">
          Connect With Our School Office.
        </h1>
        <p className="contact-hero__lead">
          Reach out for admission enquiries, higher secondary academic streams,
          office hours or campus visits. Our administration is pleased to assist
          families and students.
        </p>
      </div>
    </section>
  );
}
