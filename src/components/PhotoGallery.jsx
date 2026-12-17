import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import PhotoViewer from "./PhotoViewer";
import { motion, useReducedMotion } from "motion/react";

function PhotoGallery({ photos, item }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [viewing, setViewing] = useState(false);
  const thumbnailRefs = useRef([]);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    setActiveIndex(0);
  }, [photos]);

  useEffect(() => {
    thumbnailRefs.current[activeIndex]?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  }, [activeIndex]);

  useEffect(() => {
    if (!photos.length) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActiveIndex((current) => (current - 1 + photos.length) % photos.length);
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        setActiveIndex((current) => (current + 1) % photos.length);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [photos.length]);

  if (!photos.length) return null;

  const activePhoto = photos[activeIndex];
  const goToPhoto = (index) => setActiveIndex(index);
  const goPrevious = () => setActiveIndex((current) => (current - 1 + photos.length) % photos.length);
  const goNext = () => setActiveIndex((current) => (current + 1) % photos.length);

  function openViewer(event) {
    event.currentTarget.focus({ preventScroll: true });
    setViewing(true);
  }

  return (
    <div className={activePhoto.zoomable ? "photo-gallery photo-gallery--photos" : "photo-gallery"}>
      {viewing && (
        <PhotoViewer
          photo={activePhoto}
          index={activeIndex}
          count={photos.length}
          onPrevious={goPrevious}
          onNext={goNext}
          onClose={() => setViewing(false)}
        />
      )}
      <div className="photo-gallery__media">
        <div className="photo-gallery__image-wrap">
          <motion.img
            className="photo-gallery__image"
            key={activePhoto.id}
            layoutId={activeIndex === 0 ? item.layoutId : undefined}
            src={activePhoto.image}
            alt={activePhoto.alt || `${item.title} - ${activePhoto.title}`}
            loading="lazy"
            decoding="async"
            initial={reducedMotion ? false : { opacity: 0, scale: 1.025 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: reducedMotion ? 0 : 0.32, ease: "easeOut" }}
          />
          <span className="photo-gallery__number" aria-hidden="true">{item.number}</span>
          {activePhoto.zoomable && (
            <button
              type="button"
              className="photo-gallery__zoom"
              aria-haspopup="dialog"
              aria-label={`Enlarge ${activePhoto.title}`}
              onClick={openViewer}
            >
              <ZoomIn aria-hidden="true" />
            </button>
          )}
        </div>

        {(!activePhoto.zoomable || photos.length > 1) && (
          <>
            <div className="photo-gallery__navigation">
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  goPrevious();
                }}
                aria-label="Foto sebelumnya"
              >
                <ChevronLeft aria-hidden="true" size={18} />
                <span>Previous</span>
              </button>
              <span className="photo-gallery__counter" aria-live="polite">
                {String(activeIndex + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
              </span>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  goNext();
                }}
                aria-label="Foto berikutnya"
              >
                <span>Next</span>
                <ChevronRight aria-hidden="true" size={18} />
              </button>
            </div>

            <div className="photo-gallery__thumbnails" aria-label="Pilih foto">
              {photos.map((photo, index) => (
                <button
                  className={`photo-gallery__thumbnail${index === activeIndex ? " photo-gallery__thumbnail--active" : ""}`}
                  key={photo.id}
                  type="button"
                  ref={(element) => {
                    thumbnailRefs.current[index] = element;
                  }}
                  onClick={(event) => {
                    event.stopPropagation();
                    goToPhoto(index);
                    if (photo.zoomable) openViewer(event);
                  }}
                  aria-haspopup={photo.zoomable ? "dialog" : undefined}
                  aria-current={index === activeIndex ? "true" : undefined}
                  aria-label={`Tampilkan foto ${index + 1}: ${photo.title}`}
                >
                  <img
                    src={photo.thumbnail ?? photo.image}
                    style={{ objectPosition: photo.objectPosition }}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </button>
              ))}
            </div>
          </>
        )}
      </div>

      <motion.div
        className="photo-gallery__details"
        aria-live="polite"
        key={activePhoto.id}
        initial={reducedMotion ? false : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.28, ease: "easeOut" }}
      >
        {item.category && <p className="photo-gallery__category">{item.category}</p>}
        <h2 id="detail-modal-title">{item.title}</h2>
        <p className="photo-gallery__introduction">{item.description}</p>
        {item.period && <p className="photo-gallery__period">{item.period}</p>}

        <div className="photo-gallery__photo-copy">
          <p className="photo-gallery__photo-label">Current photo</p>
          <h3>{activePhoto.title}</h3>
          {activePhoto.description && <p>{activePhoto.description}</p>}
          {(activePhoto.date || activePhoto.location) && (
            <p className="photo-gallery__metadata">
              {[activePhoto.date, activePhoto.location].filter(Boolean).join(" · ")}
            </p>
          )}
        </div>
      </motion.div>
    </div>
  );
}

export default PhotoGallery;
