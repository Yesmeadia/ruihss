import { ImageReveal } from "@/components/common/ImageReveal/ImageReveal";
import { ScrollReveal } from "@/components/common/ScrollReveal/ScrollReveal";
import { MotionCard } from "@/components/common/MotionCard/MotionCard";
import { campusFacilities } from "@/data/facilities";
import "./Sports.scss";

const studentActivities = [
  {
    title: "Morning Assemblies & Oratory",
    description:
      "Daily gatherings cultivating calm poise, recitation, ethical reflection and confident public speaking.",
  },
  {
    title: "Science & Literary Clubs",
    description:
      "Faculty-guided forums where students explore experimental science, Urdu and English composition and debate.",
  },
  {
    title: "Outdoor Sports & Inter-House Games",
    description:
      "Organized cricket, athletics and team games that build stamina, fairness and collective spirit.",
  },
];

export function Sports() {
  const sports = campusFacilities[5];

  return (
    <section id="sports" className="campus-sports">
      <div className="campus-sports__container">
        <div className="campus-sports__split">
          <ScrollReveal className="campus-sports__content">
            <span className="campus-sports__eyebrow">
              {sports.index} · {sports.category}
            </span>
            <h2>{sports.title}</h2>
            <p className="campus-sports__lead">{sports.summary}</p>
            {sports.description.map((para, idx) => (
              <p key={idx} className="campus-sports__body">
                {para}
              </p>
            ))}
          </ScrollReveal>

          <div className="campus-sports__media">
            <ImageReveal
              src={sports.image}
              alt={sports.title}
              aspectRatio="16 / 10"
              sizes="(max-width: 1024px) 100vw, 54vw"
            />
          </div>
        </div>

        <div className="campus-sports__activities">
          <ScrollReveal className="campus-sports__activities-header">
            <span className="campus-sports__eyebrow">Student Life</span>
            <h3>Co-Curricular &amp; Student Activities</h3>
          </ScrollReveal>

          <div className="campus-sports__activities-grid">
            {studentActivities.map((activity, idx) => (
              <MotionCard
                key={activity.title}
                delay={idx * 0.08}
                className="campus-sports__activity-card"
              >
                <span className="campus-sports__activity-num">0{idx + 1}</span>
                <h4>{activity.title}</h4>
                <p>{activity.description}</p>
              </MotionCard>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
