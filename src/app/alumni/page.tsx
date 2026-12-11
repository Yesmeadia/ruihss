import type { Metadata } from "next";
import Image from "next/image";
import { Breadcrumb } from "@/components/common/Breadcrumb/Breadcrumb";
import { Button } from "@/components/common/Button/Button";
import { ScrollReveal } from "@/components/common/ScrollReveal/ScrollReveal";
import { HomeContact } from "@/components/home/HomeContact/HomeContact";
import { alumniInfo, schoolInfo } from "@/data/school";
import "./alumni.scss";

export const metadata: Metadata = {
  title: "Alumni Network",
  description: `Connect with the ${alumniInfo.count} alumni network of ${schoolInfo.name} across civil services, defence, policing, education and other professions.`,
  alternates: {
    canonical: "/alumni",
  },
};

export default function AlumniPage() {
  return (
    <>
      <section className="alumni-hero" aria-label="Alumni Network">
        <div className="alumni-hero__media" aria-hidden="true">
          <Image
            src="/images/events/convocation.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="alumni-hero__img"
          />
          <div className="alumni-hero__overlay" />
        </div>

        <div className="alumni-hero__container">
          <Breadcrumb
            items={[{ label: "Home", href: "/" }, { label: "Alumni" }]}
            theme="dark"
          />
          <h1 className="alumni-hero__title">
            {alumniInfo.count} Alumni Shaping Society Worldwide.
          </h1>
          <p className="alumni-hero__lead">{alumniInfo.summary}</p>
        </div>
      </section>

      <section className="alumni-overview">
        <div className="alumni-overview__container">
          <div className="alumni-overview__grid">
            <ScrollReveal direction="up" className="alumni-overview__content">
              <span className="alumni-overview__eyebrow">
                ~85 Years of Legacy
              </span>
              <h2>A Proud Community of Graduates</h2>
              <p className="alumni-overview__text">{alumniInfo.description}</p>
              <p className="alumni-overview__text">
                Former students of Raza Ul Uloom Islamia Higher Secondary School
                are warmly invited to register on the official YES India
                Foundation Alumni Portal to stay connected with classmates,
                mentors and institutional initiatives.
              </p>

              <div className="alumni-overview__actions">
                <Button
                  href={alumniInfo.registrationUrl}
                  external
                  variant="primary"
                  size="lg"
                  withArrow
                >
                  Register on Alumni Portal
                </Button>
                <Button
                  href={alumniInfo.foundationUrl}
                  external
                  variant="outline"
                  size="lg"
                >
                  YES India Foundation
                </Button>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="scale" delay={0.1}>
              <div className="alumni-overview__panel">
                <span className="alumni-overview__panel-kicker">
                  Where Our Alumni Serve
                </span>
                <p className="alumni-overview__count">{alumniInfo.count}</p>
                <ul className="alumni-overview__fields">
                  {alumniInfo.fields.map((field, idx) => (
                    <li key={field}>
                      <span>0{idx + 1}</span>
                      <span>{field}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <HomeContact />
    </>
  );
}
