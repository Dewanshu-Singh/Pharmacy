import { CAREER_SECTORS, RECRUITERS } from "../data/pharmacyData";

export default function PlacementsSection() {
  return (
    <section className="section placements-section" id="placements">
      <div className="container">
        <div className="section-header center">
          <span className="section-kicker">Careers &amp; Placements</span>
          <h2>Industry Readiness &amp; Top Recruiting Partners</h2>
          <p>
            SGVU&rsquo;s Training &amp; Placement Cell bridges academic rigor and industry expectations through aptitude
            bootcamps, mock technical interviews, resume clinics, and campus placement drives.
          </p>
        </div>

        <div className="recruiters-banner">
          <div className="recruiters-label">Notable Pharmaceutical &amp; Healthcare Recruiters</div>
          <div className="recruiters-grid">
            {RECRUITERS.map((company) => (
              <div className="recruiter-pill" key={company}>
                {company}
              </div>
            ))}
          </div>
        </div>

        <div className="sectors-grid">
          {CAREER_SECTORS.map((sector) => (
            <article className="sector-card" key={sector.title}>
              <span className="sector-tag">{sector.tag}</span>
              <h3>{sector.title}</h3>
              <p>{sector.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
