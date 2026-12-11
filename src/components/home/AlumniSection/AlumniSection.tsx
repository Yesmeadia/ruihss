import { Button } from "@/components/common/Button/Button";
import { ScrollReveal } from "@/components/common/ScrollReveal/ScrollReveal";
import { alumniInfo } from "@/data/school";
import "./AlumniSection.scss";

export function AlumniSection() {
  return (
    <section
      id="alumni"
      className="home-alumni"
      aria-labelledby="home-alumni-heading"
    >
      <div className="home-alumni__container">
        <ScrollReveal direction="up">
          <div className="home-alumni__grid">
            <div className="home-alumni__left">
              <span className="home-alumni__eyebrow">Global Community</span>
              <p className="home-alumni__count">{alumniInfo.count}</p>
              <h2 id="home-alumni-heading" className="home-alumni__title">
                {alumniInfo.title}
              </h2>
              <p className="home-alumni__summary">{alumniInfo.summary}</p>
              <div className="home-alumni__actions">
                <Button
                  href={alumniInfo.registrationUrl}
                  external
                  variant="secondary"
                  size="sm"
                  withArrow
                >
                  Alumni Registration
                </Button>
                <Button href="/alumni" variant="outline-light" size="sm">
                  Explore Network
                </Button>
              </div>
            </div>

            <div className="home-alumni__right">
              <p className="home-alumni__desc">{alumniInfo.description}</p>
              <ul className="home-alumni__fields">
                {alumniInfo.fields.map((field, idx) => (
                  <li key={field}>
                    <span>0{idx + 1}</span>
                    <span>{field}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
