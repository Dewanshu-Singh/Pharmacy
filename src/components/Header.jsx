import { useEffect, useRef, useState } from "react";
import { SCHOOL_INFO } from "../data/pharmacyData";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuBtnRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && mobileOpen) {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const closeMenu = () => setMobileOpen(false);

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`} id="top">
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="Suresh Gyan Vihar University — NAAC A+ & NIRF Ranked">
          <img
            src="/images/sgvu_navbar_logo.png"
            alt="Suresh Gyan Vihar University"
            className="brand-logo-img"
          />
          <span className="brand-divider" aria-hidden="true" />
          <span className="brand-accreditations">
            <img src="/images/naac.png" alt="NAAC Grade A+" className="brand-badge-img brand-badge-naac" />
            <img src="/images/nirf.png" alt="NIRF Ranked" className="brand-badge-img brand-badge-nirf" />
          </span>
        </a>

        <nav className="main-nav" aria-label="Primary Navigation">
          <a href="#programs">Programs</a>
          <a href="#labs">Labs</a>
          <a href="#campus-life">Life in SGVU</a>
          <a href="#admissions">Admissions</a>
        </nav>

        <div className="header-actions">
          <a
            href={`tel:${SCHOOL_INFO.helpline.replace(/[^0-9+]/g, "")}`}
            className="header-phone hide-mobile"
            aria-label={`Call Admissions Helpline ${SCHOOL_INFO.helpline}`}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path
                d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>{SCHOOL_INFO.helpline}</span>
          </a>
          <a href="#apply-form" className="btn btn-primary btn-sm nav-cta">
            Apply Now
          </a>
          <button
            ref={menuBtnRef}
            type="button"
            className="mobile-menu-btn"
            aria-expanded={mobileOpen}
            aria-controls="mobileNav"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div className="mobile-nav" id="mobileNav" hidden={!mobileOpen}>
        <div className="container mobile-nav-inner">
          <a href="#programs" onClick={closeMenu}>Programs (D.Pharm / B.Pharm / M.Pharm)</a>
          <a href="#labs" onClick={closeMenu}>40+ Labs &amp; Infrastructure</a>
          <a href="#campus-life" onClick={closeMenu}>Life in SGVU</a>
          <a href="#admissions" onClick={closeMenu}>Admission Process &amp; FAQs</a>
          <a href="#apply-form" className="btn btn-primary btn-block" onClick={closeMenu}>
            Enquire / Apply for 2026
          </a>
        </div>
      </div>
    </header>
  );
}
