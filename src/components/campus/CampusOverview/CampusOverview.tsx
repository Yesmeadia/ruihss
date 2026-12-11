import { ImageReveal } from "@/components/common/ImageReveal/ImageReveal";
import { ScrollReveal } from "@/components/common/ScrollReveal/ScrollReveal";
import { campusFacilities } from "@/data/facilities";
import "./CampusOverview.scss";

export function CampusOverview() {
  const architecture = campusFacilities[0];

  return (
    <section id="architecture" className="campus-overview">
      <div className="campus-overview__container">
        <ScrollReveal className="campus-overview__top">
          <div>
            <span className="campus-overview__eyebrow">
              Campus Overview &amp; Architecture
            </span>
            <h2 className="campus-overview__title">
              Calm, Dignified Spaces Set Against Poonch’s Mountain Horizon.
            </h2>
          </div>
          <p className="campus-overview__intro">
            {architecture.summary} Each wing is arranged to maintain quiet
            academic focus while preserving open courtyards for morning
            assemblies, conversation and student camaraderie.
          </p>
        </ScrollReveal>

        <div className="campus-overview__grid">
          <div className="campus-overview__media">
            <ImageReveal
              src={architecture.image}
              alt={architecture.title}
              aspectRatio="16 / 10"
              sizes="(max-width: 1024px) 100vw, 58vw"
            />
          </div>

          <ScrollReveal delay={0.12} className="campus-overview__details">
            <span className="campus-overview__index">{architecture.index}</span>
            <h3>{architecture.title}</h3>
            {architecture.description.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
            <ul className="campus-overview__highlights">
              {architecture.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
