import { TRUST_BADGES } from "../data/pharmacyData";

export default function TrustStrip() {
  return (
    <section className="trust-strip" aria-label="Accreditations and Approvals">
      <div className="container trust-grid">
        {TRUST_BADGES.map((badge) => (
          <div className="trust-item" key={badge.title}>
            {badge.image ? (
              <div className="trust-logo-box" aria-hidden="true">
                <img src={badge.image} alt={badge.title} />
              </div>
            ) : (
              <div className="trust-icon" aria-hidden="true">
                {badge.code}
              </div>
            )}
            <div>
              <strong>{badge.title}</strong>
              <span>{badge.subtitle}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
