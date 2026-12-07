import { useEffect, useState } from "react";
import { HERO_STATS, PROGRAMS, SCHOOL_INFO } from "../data/pharmacyData";

const INITIAL_FORM = {
  name: "",
  phone: "",
  city: "",
  email: "",
};

export default function HeroSection({
  selectedFormProgram,
  onFormProgramChange,
  onJumpToProgram,
  nameInputRef,
}) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [error, setError] = useState("");
  const [submittedInfo, setSubmittedInfo] = useState(null);

  useEffect(() => {
    if (submittedInfo) {
      setSubmittedInfo(null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedFormProgram]);

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const cleanName = formData.name.trim();
    const cleanPhone = formData.phone.replace(/\D/g, "");
    const cleanCity = formData.city.trim();
    const cleanEmail = formData.email.trim();

    if (cleanName.length < 2) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setError("Please enter a valid 10-digit Indian mobile number.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setError("Please enter a valid email address.");
      return;
    }
    if (cleanCity.length < 2) {
      setError("Please enter your city or state.");
      return;
    }

    setError("");
    setSubmittedInfo({
      program: selectedFormProgram,
      name: cleanName,
      city: cleanCity,
    });
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM);
    setError("");
    setSubmittedInfo(null);
    setTimeout(() => nameInputRef.current?.focus(), 0);
  };

  return (
    <section className="hero">
      <div className="hero-bg" aria-hidden="true">
        <img src="/images/campus4.jpg" alt="" />
        <div className="hero-overlay" />
      </div>

      <div className="container hero-grid">
        <div className="hero-content">
          <div className="hero-kicker">Suresh Gyan Vihar University &middot; Jaipur</div>

          <h1 className="hero-title">
            School of <em>Pharmacy</em>
          </h1>

          <p className="hero-subtitle">
            Build your career in pharmaceutical sciences, clinical care, and drug research (Est.{" "}
            {SCHOOL_INFO.established}). Explore our PCI &amp; AICTE approved <strong>D.Pharm</strong>,{" "}
            <strong>B.Pharm</strong>, and <strong>M.Pharm</strong> programs in one place.
          </p>

          <div className="hero-program-pills" role="group" aria-label="Jump to program details">
            {PROGRAMS.map((program) => (
              <button
                key={program.key}
                type="button"
                className="program-jump-pill"
                onClick={() => onJumpToProgram(program.key)}
              >
                <span className="pill-code">{program.code}</span>
                <span className="pill-meta">{program.levelShort}</span>
              </button>
            ))}
          </div>

          <div className="hero-ctas">
            <a href="#programs" className="btn btn-accent btn-lg">
              Explore Course Details
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="#compare" className="btn btn-outline btn-lg">
              Compare Eligibility &amp; Fees
            </a>
          </div>

          <div className="hero-stats-bar">
            {HERO_STATS.map((stat) => (
              <div className="stat-item" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <aside className="enquiry-card" id="apply-form" aria-labelledby="enquiryTitle">
          <div className="enquiry-header">
            <span className="enquiry-badge">Admissions 2026</span>
            <h2 id="enquiryTitle">Get Fee Details &amp; Counselling</h2>
            <p>Connect with an SGVU Pharmacy advisor for 2026 admissions.</p>
          </div>

          {!submittedInfo ? (
            <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
              <div className="form-group">
                <label htmlFor="programSelect">Select Pharmacy Program *</label>
                <select
                  id="programSelect"
                  name="program"
                  value={selectedFormProgram}
                  onChange={(e) => onFormProgramChange(e.target.value)}
                  required
                >
                  <option value="B.Pharm">B.Pharm — Bachelor of Pharmacy (4 Yrs | ₹1,40,000/yr)</option>
                  <option value="D.Pharm">D.Pharm — Diploma in Pharmacy (2 Yrs | ₹80,000/yr)</option>
                  <option value="M.Pharm">M.Pharm — Pharmaceutics (2 Yrs | ₹1,20,000/yr)</option>
                </select>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="applicantName">Full Name *</label>
                  <input
                    ref={nameInputRef}
                    type="text"
                    id="applicantName"
                    name="name"
                    placeholder="e.g., Aarav Sharma"
                    value={formData.name}
                    onChange={handleFieldChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="applicantPhone">Mobile Number *</label>
                  <input
                    type="tel"
                    id="applicantPhone"
                    name="phone"
                    placeholder="10-digit mobile"
                    maxLength={10}
                    value={formData.phone}
                    onChange={handleFieldChange}
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="applicantEmail">Email Address *</label>
                  <input
                    type="email"
                    id="applicantEmail"
                    name="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleFieldChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="applicantCity">City / State *</label>
                  <input
                    type="text"
                    id="applicantCity"
                    name="city"
                    placeholder="e.g., Jaipur, RJ"
                    value={formData.city}
                    onChange={handleFieldChange}
                    required
                  />
                </div>
              </div>

              {error && (
                <p className="form-error" role="alert">
                  {error}
                </p>
              )}

              <button type="submit" className="btn btn-primary btn-block btn-lg">
                Submit Admission Enquiry
              </button>

              <p className="form-footnote">
                Accepts <strong>CUET-UG / CUET-PG / SGVUEE</strong> &amp; Direct Merit Counselling.
              </p>
            </form>
          ) : (
            <div className="enquiry-success" aria-live="polite">
              <div className="success-icon" aria-hidden="true">
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3>Enquiry Recorded for {submittedInfo.program}</h3>
              <p>
                Thank you, {submittedInfo.name}. Your {submittedInfo.program} enquiry from {submittedInfo.city} has
                been captured. An SGVU School of Pharmacy advisor can assist you immediately on the helpline below.
              </p>
              <div className="success-contacts">
                <div>
                  <strong>Admissions Helpline:</strong> {SCHOOL_INFO.helpline} &middot; {SCHOOL_INFO.tollFree}
                </div>
                <div>
                  <strong>Email:</strong> {SCHOOL_INFO.email}
                </div>
              </div>
              <button type="button" className="btn btn-ghost btn-sm" onClick={handleReset}>
                Submit Another Enquiry
              </button>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
