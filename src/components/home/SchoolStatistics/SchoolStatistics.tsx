import { ScrollReveal } from "@/components/common/ScrollReveal/ScrollReveal";
import "./SchoolStatistics.scss";

const metrics = [
  { value: "~85", label: "Years of Legacy", note: "Serving Poonch since inception" },
  { value: "~2,400", label: "Enrolled Students", note: "Primary through Class 12" },
  { value: "182", label: "Teaching Staff", note: "Dedicated subject mentors" },
  { value: "4", label: "Dedicated Campuses", note: "Allapir, Parade, Crescent, ECYES" },
];

export function SchoolStatistics() {
  return (
    <section
      className="home-stats"
      aria-label="Institutional Key Figures"
    >
      <div className="home-stats__container">
        <div className="home-stats__strip">
          {metrics.map((item, idx) => (
            <ScrollReveal
              key={item.label}
              delay={idx * 0.06}
              className="home-stats__cell"
            >
              <p className="home-stats__value">{item.value}</p>
              <h3 className="home-stats__label">{item.label}</h3>
              <p className="home-stats__note">{item.note}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
