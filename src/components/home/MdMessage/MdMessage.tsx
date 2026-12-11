import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/common/ScrollReveal/ScrollReveal";
import { mdMessage } from "@/data/school";
import "./MdMessage.scss";

export function MdMessage() {
  return (
    <section
      id="md-message"
      className="md-message"
      aria-labelledby="md-message-heading"
    >
      <div className="md-message__container">
        <ScrollReveal direction="up">
          <div className="md-message__layout">
            <div className="md-message__header-col">
              <span className="md-message__eyebrow">{mdMessage.organization}</span>
              <h2 id="md-message-heading" className="md-message__title">
                Managing Director&apos;s Message
              </h2>
              <div className="md-message__author-block">
                <p className="md-message__name">{mdMessage.name}</p>
                <p className="md-message__role">{mdMessage.designation}</p>
              </div>
              <a
                href={mdMessage.organizationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="md-message__link"
              >
                <span>YES India Foundation</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>

            <div className="md-message__quote-col">
              <div className="md-message__body">
                {mdMessage.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
