import Image from "next/image";
import { Breadcrumb } from "@/components/common/Breadcrumb/Breadcrumb";
import "./CampusHero.scss";

export function CampusHero() {
  return (
    <section className="campus-hero" aria-label="Campus and Facilities">
      <div className="campus-hero__media" aria-hidden="true">
        <Image
          src="/images/campus/main_campus.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="campus-hero__img"
        />
        <div className="campus-hero__overlay" />
      </div>

      <div className="campus-hero__container">
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "Campus" }]}
          theme="dark"
        />
        <h1 className="campus-hero__title">
          An Environment Designed for Thoughtful Learning.
        </h1>
        <p className="campus-hero__lead">
          From sunlit classrooms and practical science laboratories to our
          reading library and open sports grounds, every space supports academic
          focus and balanced growth.
        </p>
      </div>
    </section>
  );
}
