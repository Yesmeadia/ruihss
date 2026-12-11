import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, Phone } from "lucide-react";
import { schoolContact, schoolInfo } from "@/data/school";
import {
  footerAdmissionsLinks,
  footerQuickLinks,
} from "@/data/navigation";
import "./Footer.scss";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="site-footer__container">
        <div className="site-footer__top">
          <div className="site-footer__brand-col">
            <Link href="/" className="site-footer__brand">
              <Image
                src="/logo/logo.svg"
                alt=""
                width={52}
                height={52}
                style={{ width: "auto", height: "48px" }}
              />
              <div className="site-footer__brand-text">
                <span className="site-footer__brand-name">
                  {schoolInfo.shortName}
                </span>
                <h2 className="site-footer__brand-sub">{schoolInfo.subtitle}</h2>
              </div>
            </Link>
            <p className="site-footer__motto">“{schoolInfo.motto}”</p>
          </div>

          <div className="site-footer__links-col">
            <h3 className="site-footer__heading">Institution</h3>
            <ul className="site-footer__list">
              {footerQuickLinks.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="site-footer__link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__links-col">
            <h3 className="site-footer__heading">Portals &amp; Links</h3>
            <ul className="site-footer__list">
              {footerAdmissionsLinks.map((item) => {
                const isExternal = item.href.startsWith("http");
                return (
                  <li key={item.href}>
                    {isExternal ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="site-footer__link"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link href={item.href} className="site-footer__link">
                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="site-footer__contact-col">
            <h3 className="site-footer__heading">School Office</h3>
            <ul className="site-footer__contact-list">
              <li>
                <MapPin size={16} aria-hidden="true" />
                <span>{schoolContact.addressLine2}</span>
              </li>
              <li>
                <Mail size={16} aria-hidden="true" />
                <a href={`mailto:${schoolContact.email}`}>
                  {schoolContact.email}
                </a>
              </li>
              <li>
                <Phone size={16} aria-hidden="true" />
                <a href={`tel:${schoolContact.phone.replace(/\s+/g, "")}`}>
                  {schoolContact.phone}
                </a>
              </li>
            </ul>

            <a
              href={schoolContact.mapDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__directions"
            >
              <span>View Poonch Location</span>
            </a>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">
            © {currentYear} {schoolInfo.name}, Poonch. All rights reserved.
          </p>
          <div className="site-footer__bottom-links">
            <Link href="/about">Institutional Profile</Link>
            <Link href="/campus">Campus</Link>
            <Link href="/news">Notices</Link>
            <Link href="/contact">Enquiries</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
