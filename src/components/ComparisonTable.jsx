import { COMPARISON_ROWS } from "../data/pharmacyData";

export default function ComparisonTable({ onApplyForProgram }) {
  return (
    <section className="section compare-section" id="compare">
      <div className="compare-bg" aria-hidden="true">
        <img src="/images/campus2.jpg" alt="" loading="lazy" />
        <div className="compare-overlay" />
      </div>

      <div className="container compare-inner">
        <div className="section-header center">
          <span className="section-kicker">Quick Comparison</span>
          <h2>Compare Pharmacy Programs</h2>
          <p>Duration, fees, and eligibility across D.Pharm, B.Pharm &amp; M.Pharm.</p>
        </div>

        <div className="table-scroll-hint" aria-hidden="true">
          Swipe horizontally to compare all courses &rarr;
        </div>

        <div className="table-wrap" role="region" aria-label="Course comparison table" tabIndex={0}>
          <table className="compare-table">
            <thead>
              <tr>
                <th scope="col">Parameter</th>
                <th scope="col">
                  <span className="th-level">Diploma</span>
                  D.Pharm
                </th>
                <th scope="col" className="th-featured">
                  <span className="th-level">Undergraduate &middot; Popular</span>
                  B.Pharm
                </th>
                <th scope="col">
                  <span className="th-level">Postgraduate</span>
                  M.Pharm
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row) => (
                <tr key={row.parameter}>
                  <th scope="row">{row.parameter}</th>
                  <td>{row.isFee ? <span className="fee-chip">{row.dPharm}</span> : row.dPharm}</td>
                  <td className="td-featured">
                    {row.isFee ? <span className="fee-chip fee-chip-featured">{row.bPharm}</span> : row.bPharm}
                  </td>
                  <td>{row.isFee ? <span className="fee-chip">{row.mPharm}</span> : row.mPharm}</td>
                </tr>
              ))}
              <tr>
                <th scope="row">Action</th>
                <td>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => onApplyForProgram("D.Pharm")}
                  >
                    Select D.Pharm
                  </button>
                </td>
                <td className="td-featured">
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onApplyForProgram("B.Pharm")}
                  >
                    Select B.Pharm
                  </button>
                </td>
                <td>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    onClick={() => onApplyForProgram("M.Pharm")}
                  >
                    Select M.Pharm
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
