import Image from "next/image";
import { SectionHeading } from "@/components/common/SectionHeading/SectionHeading";
import { Button } from "@/components/common/Button/Button";
import { MotionCard } from "@/components/common/MotionCard/MotionCard";
import { schoolCampuses } from "@/data/school";
import "./CampusesList.scss";

export function CampusesList() {
  return (
    <section
      id="our-campuses"
      className="campuses-list"
      aria-labelledby="our-campuses-heading"
    >
      <div className="campuses-list__container">
        <SectionHeading
          eyebrow="Four Campuses in Poonch"
          title="Our Learning Campuses"
          description="Dedicated environments supporting approximately 2,400 students across Allapir, Parade, Crescent, and ECYES campuses."
          action={
            <Button href="/campus" variant="outline" size="sm" withArrow>
              Explore Facilities
            </Button>
          }
        />

        <div className="campuses-list__grid">
          {schoolCampuses.map((campus, idx) => (
            <MotionCard key={campus.id} delay={idx * 0.06}>
              <article className="campuses-list__card">
                <div className="campuses-list__media">
                  <Image
                    src={campus.image}
                    alt={campus.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    className="campuses-list__img"
                  />
                  <span className="campuses-list__num">{campus.index}</span>
                </div>
                <div className="campuses-list__body">
                  <h3 className="campuses-list__name">{campus.name}</h3>
                  <p className="campuses-list__desc">{campus.description}</p>
                </div>
              </article>
            </MotionCard>
          ))}
        </div>
      </div>
    </section>
  );
}
