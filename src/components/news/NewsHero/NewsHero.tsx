import Image from "next/image";
import { Breadcrumb } from "@/components/common/Breadcrumb/Breadcrumb";
import "./NewsHero.scss";

export function NewsHero() {
  return (
    <section className="news-hero" aria-label="News and Announcements">
      <div className="news-hero__media" aria-hidden="true">
        <Image
          src="/images/events/convocation.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="news-hero__img"
        />
        <div className="news-hero__overlay" />
      </div>

      <div className="news-hero__container">
        <Breadcrumb
          items={[{ label: "Home", href: "/" }, { label: "News & Notices" }]}
          theme="dark"
        />
        <h1 className="news-hero__title">
          News, Academic Notices &amp; Campus Chronicles.
        </h1>
        <p className="news-hero__lead">
          Official announcements, academic activities, examination advisories,
          sports events and institutional highlights from Poonch.
        </p>
      </div>
    </section>
  );
}
