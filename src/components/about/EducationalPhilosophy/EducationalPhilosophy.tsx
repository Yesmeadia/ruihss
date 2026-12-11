import { ImageReveal } from "@/components/common/ImageReveal/ImageReveal";
import { ScrollReveal } from "@/components/common/ScrollReveal/ScrollReveal";
import { MotionCard } from "@/components/common/MotionCard/MotionCard";
import { coreValues } from "@/data/school";
import "./EducationalPhilosophy.scss";

export function EducationalPhilosophy() {
  return (
    <section className="about-philosophy" aria-label="Educational Philosophy">
      <div className="about-philosophy__container">
        <div className="about-philosophy__split">
          <ScrollReveal direction="up" className="about-philosophy__copy">
            <span className="about-philosophy__eyebrow">
              Educational Philosophy
            </span>
            <h2 className="about-philosophy__title">
              Islamic Values, Calm Discipline &amp; Academic Commitment
            </h2>
            <p className="about-philosophy__text">
              We view every student as a trust. Education at Raza Ul Uloom
              Islamia Higher Secondary School integrates rigorous classroom
              instruction with ethical refinement—ensuring learners grow in
              clarity of mind, strength of character and grace of conduct.
            </p>

            <div className="about-philosophy__commitments">
              <div>
                <h3>Islamic Values &amp; Discipline</h3>
                <p>
                  Respect for elders, honesty in speech, personal cleanliness,
                  punctuality and compassion form the everyday fabric of campus
                  life.
                </p>
              </div>
              <div>
                <h3>Academic Commitment</h3>
                <p>
                  Structured syllabus coverage, continuous formative evaluation,
                  laboratory practice and attentive faculty feedback ensure
                  every student is prepared for higher studies.
                </p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="scale" delay={0.1} className="about-philosophy__media">
            <ImageReveal
              src="/images/facilities/library.jpg"
              alt="Quiet reading hall and library at Raza Ul Uloom Islamia Higher Secondary School"
              aspectRatio="4 / 3"
              sizes="(max-width: 1024px) 100vw, 48vw"
            />
          </ScrollReveal>
        </div>

        <div className="about-philosophy__values">
          {coreValues.map((val, idx) => (
            <MotionCard key={val.id} delay={idx * 0.05}>
              <div className="about-philosophy__value-item">
                <span className="about-philosophy__value-index">
                  {val.index}
                </span>
                <h4>{val.title}</h4>
                <p>{val.description}</p>
              </div>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
