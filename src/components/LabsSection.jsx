import { LAB_FEATURES, SCHOOL_INFO } from "../data/pharmacyData";

export default function LabsSection() {
  return (
    <section className="section labs-section" id="labs">
      <div className="container labs-grid">
        <div className="labs-media">
          <div className="labs-collage">
            <div className="labs-photo-frame labs-photo-primary">
              <img
                src="/images/life6.jpg"
                alt="SGVU School of Pharmacy students examining specimens under a microscope during National Science Day"
                loading="lazy"
              />
              <div className="labs-floating-badge">
                <strong>40+ Laboratories</strong>
                <span>Hands-on microscopy &amp; formulation from Sem 1</span>
              </div>
            </div>

            <div className="labs-photo-secondary">
              <img
                src="/images/life4.jpg"
                alt="Faculty guiding SGVU pharmacy students in analytical pH and chemical titration experiments"
                loading="lazy"
              />
              <div className="labs-mini-caption">
                <strong>Analytical &amp; Formulation Labs</strong>
                <span>Real-time faculty mentorship &amp; GMP-aligned practice</span>
              </div>
            </div>
          </div>
        </div>

        <div className="labs-content">
          <span className="section-kicker">Infrastructure &amp; Innovation</span>
          <h2>40+ Advanced Laboratories Built for Real Pharmaceutical Discovery</h2>
          <p className="labs-lead">
            Since {SCHOOL_INFO.established}, SGVU School of Pharmacy has invested in analytical instrumentation,
            pilot-scale manufacturing rooms, and specialized research facilities so D.Pharm, B.Pharm, and M.Pharm
            students learn directly on industry-standard equipment.
          </p>

          <div className="lab-features">
            {LAB_FEATURES.map((lab) => (
              <div className="lab-card" key={lab.num}>
                <div className="lab-card-num">{lab.num}</div>
                <div>
                  <h3>{lab.title}</h3>
                  <p>{lab.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
