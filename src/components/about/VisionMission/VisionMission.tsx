import { ScrollReveal } from "@/components/common/ScrollReveal/ScrollReveal";
import { visionMission } from "@/data/school";
import "./VisionMission.scss";

export function VisionMission() {
  return (
    <section
      id="vision-mission"
      className="about-vision"
      aria-label="Vision and Mission"
    >
      <div className="about-vision__container">
        <div className="about-vision__grid">
          <ScrollReveal direction="up">
            <div className="about-vision__panel about-vision__panel--vision">
              <span className="about-vision__eyebrow">
                {visionMission.vision.eyebrow}
              </span>
              <h2 className="about-vision__title">
                {visionMission.vision.title}
              </h2>
              <p className="about-vision__text">
                {visionMission.vision.description}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.12}>
            <div className="about-vision__panel about-vision__panel--mission">
              <span className="about-vision__eyebrow">
                {visionMission.mission.eyebrow}
              </span>
              <h2 className="about-vision__title">
                {visionMission.mission.title}
              </h2>
              <ul className="about-vision__list">
                {visionMission.mission.points.map((point, idx) => (
                  <li key={idx}>
                    <span className="about-vision__bullet">0{idx + 1}</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
