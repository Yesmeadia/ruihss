import { ImageReveal } from "@/components/common/ImageReveal/ImageReveal";
import { ScrollReveal } from "@/components/common/ScrollReveal/ScrollReveal";
import { campusFacilities } from "@/data/facilities";
import "./Facilities.scss";

export function Facilities() {
  const classrooms = campusFacilities[1];

  return (
    <section id="classrooms" className="campus-classrooms">
      <div className="campus-classrooms__container">
        <div className="campus-classrooms__grid">
          <ScrollReveal className="campus-classrooms__content">
            <span className="campus-classrooms__eyebrow">
              {classrooms.index} · {classrooms.category}
            </span>
            <h2>{classrooms.title}</h2>
            <p className="campus-classrooms__lead">{classrooms.summary}</p>
            {classrooms.description.map((para, idx) => (
              <p key={idx} className="campus-classrooms__body">
                {para}
              </p>
            ))}

            <ul className="campus-classrooms__list">
              {classrooms.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </ScrollReveal>

          <div className="campus-classrooms__media">
            <ImageReveal
              src={classrooms.image}
              alt={classrooms.title}
              aspectRatio="4 / 3"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
