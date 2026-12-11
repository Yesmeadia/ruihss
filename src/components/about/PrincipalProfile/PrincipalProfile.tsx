import { ImageReveal } from "@/components/common/ImageReveal/ImageReveal";
import { ScrollReveal } from "@/components/common/ScrollReveal/ScrollReveal";
import { principalProfile } from "@/data/school";
import "./PrincipalProfile.scss";

export function PrincipalProfile() {
  return (
    <section
      id="principal-message"
      className="about-principal"
      aria-labelledby="about-principal-heading"
    >
      <div className="about-principal__container">
        <div className="about-principal__grid">
          <ScrollReveal className="about-principal__portrait">
            <ImageReveal
              src={principalProfile.portrait}
              alt={`${principalProfile.name} — Raza ul Uloom Islamia Higher Secondary School`}
              aspectRatio="3 / 4"
              sizes="(max-width: 1024px) 100vw, 36vw"
            />
            <div className="about-principal__meta">
              <p className="about-principal__name">{principalProfile.name}</p>
              <p className="about-principal__role">
                {principalProfile.designation}
              </p>
              <p className="about-principal__qual">
                {principalProfile.qualification}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.12} className="about-principal__content">
            <span className="about-principal__eyebrow">Principal’s Address</span>
            <h2
              id="about-principal-heading"
              className="about-principal__heading"
            >
              Guiding Minds with Discipline, Care and Purpose
            </h2>

            <div className="about-principal__paragraphs">
              {principalProfile.fullMessage.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
