import { ImageReveal } from "@/components/common/ImageReveal/ImageReveal";
import { ScrollReveal } from "@/components/common/ScrollReveal/ScrollReveal";
import { campusFacilities } from "@/data/facilities";
import "./Library.scss";

export function Library() {
  const library = campusFacilities[4];

  return (
    <section id="library" className="campus-library">
      <div className="campus-library__container">
        <div className="campus-library__grid">
          <div className="campus-library__media">
            <ImageReveal
              src={library.image}
              alt={library.title}
              aspectRatio="4 / 3"
              sizes="(max-width: 1024px) 100vw, 52vw"
            />
          </div>

          <ScrollReveal delay={0.12} className="campus-library__content">
            <span className="campus-library__eyebrow">
              {library.index} · {library.category}
            </span>
            <h2>{library.title}</h2>
            <p className="campus-library__lead">{library.summary}</p>
            {library.description.map((para, idx) => (
              <p key={idx} className="campus-library__body">
                {para}
              </p>
            ))}

            <ul className="campus-library__highlights">
              {library.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
