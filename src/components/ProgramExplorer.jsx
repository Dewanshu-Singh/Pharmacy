import { useRef } from "react";
import { PROGRAMS } from "../data/pharmacyData";

export default function ProgramExplorer({ activeProgramKey, onSelectTab, onApplyForProgram }) {
  const tabRefs = useRef([]);

  const activeProgram = PROGRAMS.find((p) => p.key === activeProgramKey) || PROGRAMS[0];

  const handleTabKeyDown = (event, index) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const offset = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + offset + PROGRAMS.length) % PROGRAMS.length;
    const nextProgram = PROGRAMS[nextIndex];
    onSelectTab(nextProgram.key);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section className="section programs-section" id="programs">
      <div className="container">
        <div className="section-header center">
          <span className="section-kicker">Academic Programs</span>
          <h2>Choose Your Pharmacy Pathway at SGVU</h2>
          <p>
            Switch between <strong>D.Pharm</strong>, <strong>B.Pharm</strong>, and <strong>M.Pharm</strong> below to
            view verified eligibility, annual fees, curriculum structure, and career outcomes.
          </p>
        </div>

        <div className="program-tabs" role="tablist" aria-label="Pharmacy Programs">
          {PROGRAMS.map((program, index) => {
            const isActive = program.key === activeProgram.key;
            return (
              <button
                key={program.key}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                className={`program-tab${isActive ? " active" : ""}`}
                role="tab"
                id={`tab-${program.key}`}
                aria-selected={isActive}
                aria-controls={`panel-${program.key}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => onSelectTab(program.key)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
              >
                <span className="tab-step">{program.stepLabel}</span>
                <span className="tab-name">{program.code}</span>
                <span className="tab-sub">{program.tabSub}</span>
              </button>
            );
          })}
        </div>

        <article
          key={activeProgram.key}
          className="program-panel active"
          role="tabpanel"
          id={`panel-${activeProgram.key}`}
          aria-labelledby={`tab-${activeProgram.key}`}
        >
          <div className="panel-hero-card">
            <div className="panel-hero-main">
              <div className="panel-badges">
                {activeProgram.badges.map((badge) => (
                  <span key={badge.label} className={`badge badge-${badge.variant}`}>
                    {badge.label}
                  </span>
                ))}
              </div>
              <h3>{activeProgram.fullName}</h3>
              <p>{activeProgram.summary}</p>
            </div>

            <div className="panel-hero-cta">
              <button
                type="button"
                className="btn btn-primary btn-lg"
                onClick={() => onApplyForProgram(activeProgram.code)}
              >
                Apply for {activeProgram.code}
              </button>
              <a
                href={activeProgram.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="official-page-link"
              >
                Official SGVU {activeProgram.code} Page &nearr;
              </a>
            </div>
          </div>

          <div className="panel-metrics-grid">
            {activeProgram.metrics.map((metric) => (
              <div className="metric-box" key={metric.label}>
                <span className="metric-label">{metric.label}</span>
                <strong>{metric.value}</strong>
              </div>
            ))}
          </div>

          <div className="panel-details-grid">
            <div className="detail-card">
              <h4>Eligibility Criteria</h4>
              <ul className="check-list">
                {activeProgram.eligibility.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <h4 className="mt-24">Key Career Outcomes</h4>
              <div className="role-chips">
                {activeProgram.roles.map((role) => (
                  <span key={role}>{role}</span>
                ))}
              </div>
            </div>

            <div className="detail-card">
              <h4>{activeProgram.curriculumTitle}</h4>
              <div
                className={`curriculum-split${
                  activeProgram.curriculumColumns.length === 3 ? " curriculum-three" : ""
                }`}
              >
                {activeProgram.curriculumColumns.map((col) => (
                  <div className="curriculum-block" key={col.tag}>
                    <div className="curriculum-tag">{col.tag}</div>
                    <ul>
                      {col.items.map((subject) => (
                        <li key={subject}>{subject}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
