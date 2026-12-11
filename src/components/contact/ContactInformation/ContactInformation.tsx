import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { ScrollReveal } from "@/components/common/ScrollReveal/ScrollReveal";
import { schoolContact } from "@/data/school";
import "./ContactInformation.scss";

export function ContactInformation() {
  return (
    <ScrollReveal direction="up">
      <aside id="contact-details" className="contact-info" aria-label="Contact Information">
      <span className="contact-info__eyebrow">Official Directory</span>
      <h2 className="contact-info__title">Institutional Office Details</h2>
      <p className="contact-info__intro">
        For admissions guidance, transfer documentation or academic enquiries,
        contact the school office during working hours or submit the form.
      </p>

      <div className="contact-info__blocks">
        <div className="contact-info__block">
          <div className="contact-info__icon" aria-hidden="true">
            <MapPin size={18} />
          </div>
          <div>
            <h3>Campus Address</h3>
            <p>
              {schoolContact.addressLine1}
              <br />
              {schoolContact.addressLine2}
              <br />
              {schoolContact.region}, {schoolContact.country}
            </p>
          </div>
        </div>

        <div className="contact-info__block">
          <div className="contact-info__icon" aria-hidden="true">
            <Phone size={18} />
          </div>
          <div>
            <h3>Phone (Landline)</h3>
            <p>
              <a href={`tel:${schoolContact.phone.replace(/\s+/g, "")}`}>
                {schoolContact.phone}
              </a>
            </p>
          </div>
        </div>

        <div className="contact-info__block">
          <div className="contact-info__icon" aria-hidden="true">
            <Mail size={18} />
          </div>
          <div>
            <h3>Electronic Mail</h3>
            <p>
              <a href={`mailto:${schoolContact.email}`}>
                {schoolContact.email}
              </a>
            </p>
            <p className="contact-info__sub">
              <a href={`mailto:${schoolContact.admissionsEmail}`}>
                {schoolContact.admissionsEmail}
              </a>
            </p>
          </div>
        </div>

        <div className="contact-info__block">
          <div className="contact-info__icon" aria-hidden="true">
            <Clock size={18} />
          </div>
          <div>
            <h3>Office Hours</h3>
            <ul className="contact-info__hours">
              {schoolContact.officeHours.map((slot) => (
                <li key={slot.days}>
                  <strong>{slot.days}:</strong> {slot.hours}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="contact-info__admissions-box">
        <span className="contact-info__admissions-eyebrow">
          Admissions Guidance
        </span>
        <h3>Planning an Admission Enquiry?</h3>
        <p>
          Select “Admission Enquiry” in the subject field to receive tailored
          guidance on grade eligibility, higher secondary streams and required
          documents.
        </p>
      </div>
    </aside>
    </ScrollReveal>
  );
}
