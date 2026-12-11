import Image from "next/image";
import { ScrollReveal } from "@/components/common/ScrollReveal/ScrollReveal";
import { principalProfile } from "@/data/school";
import "./PrincipalMessage.scss";

export function PrincipalMessage() {
  return (
    <section className="home-principal" aria-labelledby="principal-heading">
      <div className="home-principal__container">
        <ScrollReveal direction="up">
          <div className="home-principal__grid">
            <div className="home-principal__media">
              <div className="home-principal__portrait">
                <Image
                  src={principalProfile.portrait}
                  alt={`${principalProfile.name} — ${principalProfile.designation}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 340px"
                  className="home-principal__img"
                />
              </div>
            </div>

            <div className="home-principal__content">
              <span className="home-principal__eyebrow">
                Principal&apos;s Desk
              </span>
              <h2 id="principal-heading" className="home-principal__heading">
                Message from the Principal
              </h2>

              <div className="home-principal__paragraphs">
                {principalProfile.shortMessage.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="home-principal__signature">
                <p className="home-principal__name">{principalProfile.name}</p>
                <p className="home-principal__role">
                  Principal · Raza Ul Uloom Islamia Higher Secondary School, Poonch
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
