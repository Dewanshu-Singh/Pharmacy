import { useEffect, useRef, useState } from "react";
import { ADMISSION_STEPS, FAQS } from "../data/pharmacyData";

const STEP_ICONS = [
  <svg key="s1" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  <svg key="s2" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="8" r="6" />
    <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  <svg key="s3" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" />
    <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  <svg key="s4" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
];

export default function AdmissionsFaqSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % ADMISSION_STEPS.length);
    }, 2800);
    return () => clearInterval(timer);
  }, [isPaused]);

  const toggleFaq = (index) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  const progressWidth = `${(activeStep / (ADMISSION_STEPS.length - 1)) * 100}%`;

  return (
    <section
      ref={sectionRef}
      className={`section admissions-section${inView ? " is-visible" : ""}`}
      id="admissions"
    >
      <div className="admissions-orb admissions-orb-1" aria-hidden="true" />
      <div className="admissions-orb admissions-orb-2" aria-hidden="true" />

      <div className="container admissions-inner">
        <div className="section-header center">
          <span className="section-kicker">How to Apply</span>
          <h2>4-Step Admission Process</h2>
        </div>

        <div
          className="steps-timeline"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="steps-track" aria-hidden="true">
            <div className="steps-track-fill" style={{ width: progressWidth }} />
          </div>

          <div className="steps-grid">
            {ADMISSION_STEPS.map((item, idx) => {
              const isActive = idx === activeStep;
              const isDone = idx < activeStep;
              return (
                <button
                  type="button"
                  key={item.step}
                  className={`step-card${isActive ? " is-active" : ""}${isDone ? " is-completed" : ""}`}
                  style={{ transitionDelay: `${idx * 90}ms` }}
                  onClick={() => {
                    setActiveStep(idx);
                    setIsPaused(true);
                  }}
                  onFocus={() => setActiveStep(idx)}
                >
                  <div className="step-card-top">
                    <div className="step-icon-ring" aria-hidden="true">
                      {STEP_ICONS[idx]}
                    </div>
                    <span className="step-number">{item.step}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="faq-layout">
          <aside className="faq-sidebar-card">
            <div className="faq-live-pill">
              <span className="faq-live-dot" aria-hidden="true" />
              Admissions Desk Active
            </div>
            <h3 className="faq-heading">Frequently Asked Questions</h3>
            <p className="faq-sidebar-copy">
              Quick clarity on PCI approval, D.Pharm vs. B.Pharm career routes, M.Pharm Pharmaceutics research, and
              2026 admissions.
            </p>
          </aside>

          <div className="faq-list">
            {FAQS.map((faq, index) => {
              const isOpen = openIndex === index;
              const numLabel = String(index + 1).padStart(2, "0");
              return (
                <div
                  className={`faq-item${isOpen ? " is-open" : ""}`}
                  style={{ transitionDelay: `${index * 70}ms` }}
                  key={faq.question}
                >
                  <button
                    type="button"
                    className="faq-question"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(index)}
                  >
                    <span className="faq-q-left">
                      <span className="faq-num-badge">{numLabel}</span>
                      <span className="faq-q-text">{faq.question}</span>
                    </span>
                    <span className="faq-icon" aria-hidden="true">
                      +
                    </span>
                  </button>
                  <div className="faq-answer-wrap" aria-hidden={!isOpen}>
                    <div className="faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
