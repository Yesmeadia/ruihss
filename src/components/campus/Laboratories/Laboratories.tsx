import { ImageReveal } from "@/components/common/ImageReveal/ImageReveal";
import { SectionHeading } from "@/components/common/SectionHeading/SectionHeading";
import { ScrollReveal } from "@/components/common/ScrollReveal/ScrollReveal";
import { campusFacilities } from "@/data/facilities";
import "./Laboratories.scss";

export function Laboratories() {
  const scienceLab = campusFacilities[2];
  const computerLab = campusFacilities[3];

  return (
    <section id="laboratories" className="campus-labs">
      <div className="campus-labs__container">
        <SectionHeading
          eyebrow="Practical Inquiry & Computing"
          title="Science & Computer Laboratories"
          description="Equipping secondary and higher secondary students with structured hands-on experimentation and contemporary digital skills."
        />

        <div className="campus-labs__grid">
          <ScrollReveal direction="up">
            <article className="campus-labs__item">
              <ImageReveal
                src={scienceLab.image}
                alt={scienceLab.title}
                aspectRatio="16 / 11"
                sizes="(max-width: 1024px) 100vw, 48vw"
              />
              <div className="campus-labs__body">
                <span className="campus-labs__meta">
                  {scienceLab.index} · {scienceLab.category}
                </span>
                <h3>{scienceLab.title}</h3>
                {scienceLab.description.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
                <ul className="campus-labs__highlights">
                  {scienceLab.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.12}>
            <article id="computer-lab" className="campus-labs__item">
              <ImageReveal
                src={computerLab.image}
                alt={computerLab.title}
                aspectRatio="16 / 11"
                sizes="(max-width: 1024px) 100vw, 48vw"
              />
              <div className="campus-labs__body">
                <span className="campus-labs__meta">
                  {computerLab.index} · {computerLab.category}
                </span>
                <h3>{computerLab.title}</h3>
                {computerLab.description.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
                <ul className="campus-labs__highlights">
                  {computerLab.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </article>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
