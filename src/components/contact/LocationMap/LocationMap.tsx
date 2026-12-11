import { ScrollReveal } from "@/components/common/ScrollReveal/ScrollReveal";
import { schoolContact } from "@/data/school";
import "./LocationMap.scss";

export function LocationMap() {
  return (
    <section id="location-map" className="location-map" aria-label="Campus Location Map">
      <div className="location-map__container">
        <ScrollReveal direction="up">
          <div className="location-map__header">
            <div>
              <span className="location-map__eyebrow">Location</span>
              <h2 className="location-map__title">Campus Map</h2>
            </div>
            <a
              href={schoolContact.mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="location-map__directions"
            >
              <span>Open in Google Maps</span>
            </a>
          </div>

          <div className="location-map__frame-wrap">
            <iframe
              title="Location of Raza ul Uloom Islamia Higher Secondary School in Poonch, Jammu and Kashmir"
              src={schoolContact.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="location-map__iframe"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
