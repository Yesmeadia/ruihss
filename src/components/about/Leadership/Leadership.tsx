import { SectionHeading } from "@/components/common/SectionHeading/SectionHeading";
import { ScrollReveal } from "@/components/common/ScrollReveal/ScrollReveal";
import { leadershipTeam } from "@/data/school";
import "./Leadership.scss";

export function Leadership() {
  return (
    <section className="about-leadership" aria-labelledby="leadership-heading">
      <div className="about-leadership__container">
        <SectionHeading
          eyebrow="Management & Stewardship"
          title="Governance Anchored in Integrity and Accountability"
          description="Our administrative and academic councils uphold institutional standards, faculty mentorship and student welfare across every wing."
        />

        <div className="about-leadership__grid">
          {leadershipTeam.map((member, idx) => (
            <ScrollReveal key={member.id} direction="up" delay={idx * 0.08}>
              <article className="about-leadership__card">
                <div className="about-leadership__top">
                  <span className="about-leadership__index">0{idx + 1}</span>
                  <span className="about-leadership__dept">
                    {member.department}
                  </span>
                </div>
                <h3 className="about-leadership__name">{member.name}</h3>
                <p className="about-leadership__role">{member.role}</p>
                <p className="about-leadership__bio">{member.bio}</p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
