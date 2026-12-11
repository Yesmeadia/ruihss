import { SectionHeading } from "@/components/common/SectionHeading/SectionHeading";
import { Button } from "@/components/common/Button/Button";
import { MotionCard } from "@/components/common/MotionCard/MotionCard";
import { academicPrograms } from "@/data/academics";
import "./AcademicPrograms.scss";

export function AcademicPrograms() {
  return (
    <section
      id="academics"
      className="home-academics"
      aria-labelledby="academics-heading"
    >
      <div className="home-academics__container">
        <SectionHeading
          eyebrow="Academics & Student Life"
          title="Four Pillars of Learning at RUIHSS"
          description="Structured JKBOSE studies up to Class 12 with dedicated Arts & Science streams, regular assessment, and enriching student activities."
          action={
            <Button
              href="/contact#contact-form"
              variant="primary"
              size="sm"
              withArrow
            >
              Academic Enquiry
            </Button>
          }
        />

        <div className="home-academics__grid">
          {academicPrograms.map((program, idx) => (
            <MotionCard key={program.id} delay={idx * 0.07}>
              <article className="home-academics__card">
                <div className="home-academics__card-top">
                  <span className="home-academics__badge">
                    {program.level}
                  </span>
                  <span className="home-academics__sub">{program.subtitle}</span>
                </div>

                <div className="home-academics__body">
                  <h3 className="home-academics__title">{program.title}</h3>
                  <p className="home-academics__desc">{program.description}</p>

                  <ul className="home-academics__chips">
                    {program.focusAreas.map((area) => (
                      <li key={area}>{area}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
