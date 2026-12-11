import Image from "next/image";
import { Button } from "@/components/common/Button/Button";
import { ScrollReveal } from "@/components/common/ScrollReveal/ScrollReveal";
import { schoolInfo } from "@/data/school";
import "./Welcome.scss";

const corePillars = [
  {
    index: "01",
    title: "Academic Rigor",
    text: "Structured JKBOSE curriculum up to Class 12 with dedicated Arts & Science streams.",
  },
  {
    index: "02",
    title: "Moral Character",
    text: "Islamic values, discipline, and mutual respect woven into every aspect of campus life.",
  },
  {
    index: "03",
    title: "Holistic Growth",
    text: "Debate, science inquiry, sports, and mentorship nurturing confident young leaders.",
  },
];

export function Welcome() {
  return (
    <section id="welcome" className="home-welcome" aria-labelledby="welcome-heading">
      <div className="home-welcome__container">
        <div className="home-welcome__grid">
          <ScrollReveal direction="up" className="home-welcome__copy">
            <span className="home-welcome__kicker">
              Est. ~85 Years · Poonch, Jammu &amp; Kashmir
            </span>
            <h2 id="welcome-heading" className="home-welcome__title">
              Where Timeless Values Meet Modern Academic Excellence.
            </h2>
            <p className="home-welcome__lead">
              {schoolInfo.monumentNote} For nearly nine decades, Raza Ul Uloom
              Islamia Higher Secondary School has shaped generations of scholars
              in Poonch through disciplined learning and ethical character.
            </p>
            <p className="home-welcome__body">
              Serving approximately 2,400 students with 182 dedicated educators
              across four campuses, we combine JKBOSE higher secondary academics
              with personal mentorship, scientific curiosity, and service to
              society.
            </p>

            <div className="home-welcome__actions">
              <Button href="/about" variant="primary" withArrow>
                Discover Our Heritage
              </Button>
              <Button href="/contact#contact-form" variant="outline">
                Admissions Enquiry
              </Button>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="up" delay={0.1} className="home-welcome__visual">
            <div className="home-welcome__photo-wrap">
              <Image
                src="/images/campus/main_campus.jpg"
                alt="Parade Campus of Raza Ul Uloom Islamia Higher Secondary School, Poonch"
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="home-welcome__photo"
              />
            </div>

            <div className="home-welcome__fact-plate">
              <div className="home-welcome__fact-item">
                <span className="home-welcome__fact-label">Affiliation</span>
                <strong className="home-welcome__fact-val">JKBOSE (Up to Class 12)</strong>
              </div>
              <div className="home-welcome__fact-item">
                <span className="home-welcome__fact-label">UDISE Code</span>
                <strong className="home-welcome__fact-val">{schoolInfo.udiseCode}</strong>
              </div>
            </div>
          </ScrollReveal>
        </div>

        <div className="home-welcome__pillars">
          {corePillars.map((pillar, idx) => (
            <ScrollReveal key={pillar.index} delay={idx * 0.08} className="home-welcome__pillar">
              <span className="home-welcome__pillar-idx">{pillar.index}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.text}</p>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
