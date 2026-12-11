import { ImageReveal } from "@/components/common/ImageReveal/ImageReveal";
import { SectionHeading } from "@/components/common/SectionHeading/SectionHeading";
import { ScrollReveal } from "@/components/common/ScrollReveal/ScrollReveal";
import { MotionCard } from "@/components/common/MotionCard/MotionCard";
import {
  historyMilestones,
  schoolHistoryFull,
  schoolInfo,
} from "@/data/school";
import "./SchoolHistory.scss";

export function SchoolHistory() {
  return (
    <section className="about-history" aria-labelledby="history-heading">
      <div className="about-history__container">
        <div className="about-history__intro-grid">
          <ScrollReveal direction="up" className="about-history__intro-copy">
            <span className="about-history__eyebrow">A Brief History</span>
            <h2 id="history-heading" className="about-history__title">
              ~85 Years of Legacy, Values and Educational Service.
            </h2>
            <p className="about-history__lead">{schoolInfo.monumentNote}</p>
            {schoolHistoryFull.map((paragraph, idx) => (
              <p key={idx} className="about-history__body">
                {paragraph}
              </p>
            ))}
            <blockquote className="about-history__quote">
              “{schoolInfo.motto}”
            </blockquote>
          </ScrollReveal>

          <ScrollReveal direction="scale" delay={0.1} className="about-history__intro-media">
            <ImageReveal
              src="/images/campus/main_campus.jpg"
              alt="Raza Ul Uloom Islamia Higher Secondary School campus"
              aspectRatio="16 / 11"
              sizes="(max-width: 1024px) 100vw, 48vw"
            />
          </ScrollReveal>
        </div>

        <div className="about-history__timeline-block">
          <SectionHeading
            eyebrow="Institutional Heritage"
            title="A Journey of Purposeful Growth"
            description="Milestones reflecting our sustained commitment to academic rigor, ethical formation and community service."
          />

          <div className="about-history__timeline">
            {historyMilestones.map((item, idx) => (
              <MotionCard key={item.era} delay={idx * 0.06}>
                <article className="about-history__milestone">
                  <div className="about-history__milestone-meta">
                    <span className="about-history__milestone-num">
                      0{idx + 1}
                    </span>
                    <span className="about-history__milestone-era">
                      {item.era}
                    </span>
                  </div>
                  <div className="about-history__milestone-body">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </article>
              </MotionCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
