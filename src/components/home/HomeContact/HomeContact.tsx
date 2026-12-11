import Image from "next/image";
import { Button } from "@/components/common/Button/Button";
import { ScrollReveal } from "@/components/common/ScrollReveal/ScrollReveal";
import "./HomeContact.scss";

export function HomeContact() {
  return (
    <section className="home-cta" aria-labelledby="home-cta-heading">
      <div className="home-cta__outer">
        <ScrollReveal direction="up">
          <div className="home-cta__card">
            <div className="home-cta__bg" aria-hidden="true">
              <Image
                src="/images/campus/main_campus.jpg"
                alt=""
                fill
                sizes="100vw"
                className="home-cta__bg-img"
              />
              <div className="home-cta__overlay" />
            </div>

            <div className="home-cta__grid">
              <div className="home-cta__copy">
                <span className="home-cta__eyebrow">
                  Admissions &amp; Enquiries
                </span>
                <h2 id="home-cta-heading" className="home-cta__title">
                  Be Part of a Journey of Knowledge and Excellence.
                </h2>
                <p className="home-cta__text">
                  Connect with our office for admissions guidance, Arts &amp;
                  Science streams, campus visits and general enquiries.
                </p>
              </div>

              <div className="home-cta__actions">
                <Button
                  href="/contact#contact-form"
                  variant="secondary"
                  size="md"
                  withArrow
                >
                  Submit Admission Enquiry
                </Button>
                <Button href="/contact" variant="outline-light" size="md">
                  Contact School Office
                </Button>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
