import { useEffect, useState } from "react";
import { CAMPUS_GALLERY } from "../data/pharmacyData";

export default function CampusGallerySection() {
  const [lightboxIndex, setLightboxIndex] = useState(-1);
  const activePhoto = lightboxIndex >= 0 ? CAMPUS_GALLERY[lightboxIndex] : null;

  useEffect(() => {
    if (lightboxIndex < 0) return;

    const handleKey = (event) => {
      if (event.key === "Escape") {
        setLightboxIndex(-1);
      } else if (event.key === "ArrowRight") {
        setLightboxIndex((prev) => (prev + 1) % CAMPUS_GALLERY.length);
      } else if (event.key === "ArrowLeft") {
        setLightboxIndex((prev) => (prev - 1 + CAMPUS_GALLERY.length) % CAMPUS_GALLERY.length);
      }
    };

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [lightboxIndex]);

  return (
    <section className="section gallery-section" id="campus-life">
      <div className="container">
        <div className="section-header center">
          <span className="section-kicker">SGVU Jaipur</span>
          <h2>Life in SGVU</h2>
        </div>

        <div className="gallery-mosaic">
          {CAMPUS_GALLERY.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="gallery-tile"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`View photo: ${item.title}`}
            >
              <img src={item.src} alt={item.title} loading="lazy" />
            </button>
          ))}
        </div>
      </div>

      {activePhoto && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={() => setLightboxIndex(-1)}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              aria-label="Close photo viewer"
              onClick={() => setLightboxIndex(-1)}
            >
              &times;
            </button>

            <div className="lightbox-media">
              <img src={activePhoto.src} alt={activePhoto.title} />
            </div>

            <div className="lightbox-footer">
              <div>
                <strong>{activePhoto.title}</strong>
                <p>{activePhoto.caption}</p>
              </div>
              <div className="lightbox-controls">
                <span className="lightbox-counter">
                  {lightboxIndex + 1} / {CAMPUS_GALLERY.length}
                </span>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() =>
                    setLightboxIndex((prev) => (prev - 1 + CAMPUS_GALLERY.length) % CAMPUS_GALLERY.length)
                  }
                >
                  &larr; Prev
                </button>
                <button
                  type="button"
                  className="btn btn-accent btn-sm"
                  onClick={() => setLightboxIndex((prev) => (prev + 1) % CAMPUS_GALLERY.length)}
                >
                  Next &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
