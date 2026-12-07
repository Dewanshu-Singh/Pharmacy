import { useState } from "react";
import { PROGRAMS, SCHOLARSHIP_SCHEMES } from "../data/pharmacyData";

function formatINR(amount) {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export default function ScholarshipsSection({ calcProgramKey, onCalcProgramChange, onApplyForProgram }) {
  const [waiverPercent, setWaiverPercent] = useState(0);

  const selectedProgram = PROGRAMS.find((p) => p.key === calcProgramKey) || PROGRAMS[1];
  const baseFee = selectedProgram.annualFee;
  const waiverAmount = Math.round((baseFee * waiverPercent) / 100);
  const netFee = baseFee - waiverAmount;

  return (
    <section className="section scholarships-section" id="scholarships">
      <div className="container scholarships-layout">
        <div className="scholarships-info">
          <span className="section-kicker">Financial Aid &amp; Merit Awards</span>
          <h2>Scholarships &amp; Tuition Support for 2026</h2>
          <p>
            Suresh Gyan Vihar University rewards academic excellence and supports deserving learners across Diploma,
            Undergraduate, and Postgraduate Pharmacy programs.
          </p>

          <div className="scholarship-cards">
            {SCHOLARSHIP_SCHEMES.map((scheme) => (
              <div className="scholarship-item" key={scheme.title}>
                <strong>{scheme.title}</strong>
                <span>{scheme.description}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="estimator-card">
          <div className="estimator-header">
            <span className="badge badge-gold">Interactive Tool</span>
            <h3>Annual Fee &amp; Merit Estimator</h3>
            <p>Check standard tuition fees and indicative merit waiver tiers by program.</p>
          </div>

          <div className="estimator-body">
            <div className="form-group">
              <label htmlFor="calcProgram">Select Program</label>
              <select
                id="calcProgram"
                value={selectedProgram.key}
                onChange={(e) => onCalcProgramChange(e.target.value)}
              >
                {PROGRAMS.map((program) => (
                  <option key={program.key} value={program.key}>
                    {program.code} ({formatINR(program.annualFee)} / year &middot; {program.durationYears} Yrs)
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="calcMerit">Qualifying Academic Score Tier</label>
              <select
                id="calcMerit"
                value={waiverPercent}
                onChange={(e) => setWaiverPercent(Number(e.target.value))}
              >
                <option value={0}>Standard Admission Tier (No Merit Waiver)</option>
                <option value={20}>80% &ndash; 89.9% Merit Bracket (Indicative ~20% Waiver)</option>
                <option value={50}>90%+ Top Merit Bracket (Up to 50% Tuition Waiver)</option>
              </select>
            </div>

            <div className="estimator-result">
              <div className="est-row">
                <span>Standard Annual Tuition</span>
                <strong>{formatINR(baseFee)}</strong>
              </div>
              <div className="est-row">
                <span>Indicative Merit Waiver</span>
                <strong className="est-waiver">
                  {waiverAmount > 0 ? `- ${formatINR(waiverAmount)} (${waiverPercent}%)` : "₹0"}
                </strong>
              </div>
              <div className="est-divider" />
              <div className="est-row est-total">
                <span>Estimated Net Annual Tuition</span>
                <strong>{formatINR(netFee)} / yr</strong>
              </div>
            </div>

            <p className="estimator-note">
              *Indicative estimate only. Final scholarship eligibility and percentage depend on verified 10+2 / B.Pharm
              marksheets and official SGVU 2026 scholarship policy at counselling.
            </p>

            <button
              type="button"
              className="btn btn-primary btn-block"
              onClick={() => onApplyForProgram(selectedProgram.code)}
            >
              Check Exact Eligibility with Advisor
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
