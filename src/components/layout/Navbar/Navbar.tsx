"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { primaryNavigation } from "@/data/navigation";
import { schoolInfo } from "@/data/school";
import { EDITORIAL_EASE } from "@/providers/AnimationProvider";
import { cn } from "@/lib/utils";
import "./Navbar.scss";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;

  // Use solid light header on sub-article pages that don't start with a dark hero
  const hasLightTop = pathname.startsWith("/news/") && pathname !== "/news";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenPath(null);
      }
    };

    if (mobileOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isSolid = scrolled || hasLightTop;

  const isRouteActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={cn(
          "site-navbar",
          isSolid ? "site-navbar--solid" : "site-navbar--transparent"
        )}
      >
        <div className="site-navbar__inner">
          <Link
            href="/"
            className="site-navbar__brand"
            aria-label={`${schoolInfo.name} — Home`}
          >
            <span className="site-navbar__logo">
              <Image
                src="/logo/logo.svg"
                alt=""
                width={44}
                height={44}
                style={{ width: "auto", height: "36px" }}
                priority
              />
            </span>
            <span className="site-navbar__brand-text">
              <span className="site-navbar__brand-title">
                {schoolInfo.shortName}
              </span>
              <h2 className="site-navbar__brand-sub">{schoolInfo.subtitle}</h2>
            </span>
          </Link>

          <nav className="site-navbar__nav" aria-label="Primary Navigation">
            <ul className="site-navbar__list">
              {primaryNavigation.map((item) => {
                const active = isRouteActive(item.href);
                return (
                  <li key={item.href} className="site-navbar__item">
                    <Link
                      href={item.href}
                      className={cn(
                        "site-navbar__link",
                        active && "site-navbar__link--active"
                      )}
                      aria-current={active ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="site-navbar__actions">
            <Link
              href="/contact#contact-form"
              className="site-navbar__cta"
            >
              <span>Admission Enquiry</span>
            </Link>

            <button
              type="button"
              className="site-navbar__toggle"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
            >
              {mobileOpen ? (
                <X size={22} aria-hidden="true" />
              ) : (
                <Menu size={22} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="mobile-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpenPath(null)}
              aria-hidden="true"
            />

            <motion.aside
              id="mobile-navigation-drawer"
              className="mobile-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
            >
              <div className="mobile-drawer__header">
                <Link
                  href="/"
                  className="mobile-drawer__brand"
                  onClick={() => setOpenPath(null)}
                >
                  <Image
                    src="/logo/logo.svg"
                    alt=""
                    width={32}
                    height={32}
                    style={{ width: "auto", height: "30px" }}
                  />
                  <span>{schoolInfo.abbreviation}</span>
                </Link>

                <button
                  type="button"
                  className="mobile-drawer__close"
                  aria-label="Close navigation menu"
                  onClick={() => setOpenPath(null)}
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>

              <div className="mobile-drawer__inner">
                <nav aria-label="Mobile Primary Navigation">
                  <ul className="mobile-drawer__list">
                    {primaryNavigation.map((item, idx) => {
                      const active = isRouteActive(item.href);
                      return (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className={cn(
                              "mobile-drawer__link",
                              active && "mobile-drawer__link--active"
                            )}
                            onClick={() => setOpenPath(null)}
                          >
                            <span className="mobile-drawer__index">
                              0{idx + 1}
                            </span>
                            <span>{item.label}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </nav>

                <div className="mobile-drawer__footer">
                  <Link
                    href="/contact#contact-form"
                    className="mobile-drawer__cta"
                    onClick={() => setOpenPath(null)}
                  >
                    <span>Admission Enquiry</span>
                  </Link>
                  <a
                    href={schoolInfo.parentPortalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mobile-drawer__cta mobile-drawer__cta--outline"
                  >
                    <span>Parent / Staff Login</span>
                  </a>
                  <p className="mobile-drawer__motto">{schoolInfo.motto}</p>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
