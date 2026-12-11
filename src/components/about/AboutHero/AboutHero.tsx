import Image from "next/image";
import { Breadcrumb } from "@/components/common/Breadcrumb/Breadcrumb";
import { schoolInfo } from "@/data/school";
import "./AboutHero.scss";

export function AboutHero() {
  return (
    <section className="about-hero" aria-label="About Our Institution">
      <div className="about-hero__media" aria-hidden="true">
        <Image
          src="/images/campus/allapir_campus.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="about-hero__img"
        />
        <div className="about-hero__overlay" />
      </div>

      <div className="about-hero__container">
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "About" }]}
          theme="dark"
        />
        <h1 className="about-hero__title">
          An Institutional Legacy of Knowledge, Faith and Service.
        </h1>
        <p className="about-hero__lead">
          Discover the heritage, leadership and educational philosophy of{" "}
          {schoolInfo.name}.
        </p>
      </div>
    </section>
  );
}
