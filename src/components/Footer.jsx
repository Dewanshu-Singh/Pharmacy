import { SCHOOL_INFO } from "../data/pharmacyData";

export default function Footer() {
  return (
    <>
      <section className="cta-banner">
        <div className="container cta-banner-inner">
          <div>
            <h2>Ready to Start Your Pharmacy Journey at SGVU Jaipur?</h2>
            <p>
              Compare courses, lock in merit scholarships up to 50%, and get guided counselling for 2026 Admissions.
            </p>
          </div>
          <div className="cta-banner-actions">
            <a href="#apply-form" className="btn btn-accent btn-lg">
              Apply Now for 2026
            </a>
            <a href={`tel:${SCHOOL_INFO.tollFree.replace(/[^0-9]/g, "")}`} className="btn btn-outline btn-lg">
              Call {SCHOOL_INFO.tollFree}
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <div className="footer-brand-logos">
              <img
                src="/images/sgvu_navbar_logo.png"
                alt="Suresh Gyan Vihar University"
                className="footer-sgvu-logo"
              />
              <span className="footer-logo-divider" aria-hidden="true" />
              <img src="/images/naac.png" alt="NAAC Grade A+" className="footer-badge-naac" />
              <img src="/images/nirf.png" alt="NIRF Ranked" className="footer-badge-nirf" />
            </div>

            <strong>
              {SCHOOL_INFO.school} &mdash; {SCHOOL_INFO.university}
            </strong>
            <p>
              Established in {SCHOOL_INFO.established}, SGVU School of Pharmacy combines PCI &amp; AICTE approved
              curricula with 40+ state-of-the-art laboratories to prepare skilled pharmacists, researchers, and
              healthcare leaders.
            </p>

            <address className="footer-address-pill">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              <span>{SCHOOL_INFO.address}</span>
            </address>
          </div>

          <div className="footer-contact-card">
            <div className="footer-contact-head">
              <span className="footer-contact-kicker">2026 Admissions</span>
              <h4>Admissions &amp; Campus Helpdesk</h4>
            </div>

            <div className="footer-contact-list">
              <a href={`tel:${SCHOOL_INFO.tollFree.replace(/[^0-9]/g, "")}`} className="footer-contact-item">
                <span className="footer-contact-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                    <path
                      d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                <span>
                  <small>Toll-Free Helpline</small>
                  <strong>{SCHOOL_INFO.tollFree}</strong>
                </span>
              </a>

              <a href={`tel:${SCHOOL_INFO.helpline.replace(/[^0-9+]/g, "")}`} className="footer-contact-item">
                <span className="footer-contact-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                    <path d="M3 18v-6a9 9 0 0 1 18 0v6" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>
                  <small>Admissions &amp; Campus Desk</small>
                  <strong>
                    {SCHOOL_INFO.helpline} &middot; {SCHOOL_INFO.campusPhone}
                  </strong>
                </span>
              </a>

              <a href={`mailto:${SCHOOL_INFO.email}`} className="footer-contact-item">
                <span className="footer-contact-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>
                  <small>Official Email</small>
                  <strong>{SCHOOL_INFO.email}</strong>
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>
            &copy; 2026 {SCHOOL_INFO.school}, {SCHOOL_INFO.university}, {SCHOOL_INFO.city}.
          </span>
          <span>PCI &amp; AICTE Approved &middot; NAAC A+ Grade &middot; NIRF Rank 39</span>
        </div>
      </footer>
    </>
  );
}
