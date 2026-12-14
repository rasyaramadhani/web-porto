import { useState } from "react";
import "./ProfilePhotoStack.css";
import profilePhotoTwo from "../../W.jpeg";
import profilePhotoThree from "../../WhatsApp Image 2026-07-22 at 13.37.46.jpeg";
import profilePhotoFour from "../../IMG_5962.JPEG";

const photos = [
  { src: "/images/portfolio/photo-1.jpg", alt: "Foto profil Rasya" },
  { src: profilePhotoTwo, alt: "Foto profil Rasya" },
  { src: profilePhotoThree, alt: "Foto profil Rasya" },
  { src: profilePhotoFour, alt: "Foto profil Rasya" },
];

const stackPositions = [
  { x: "0px", y: "0px", rotation: "0deg", scale: "1", opacity: "1" },
  { x: "15px", y: "-8px", rotation: "4deg", scale: "0.97", opacity: "0.9" },
  { x: "-18px", y: "-17px", rotation: "-5deg", scale: "0.94", opacity: "0.78" },
  { x: "22px", y: "-25px", rotation: "7deg", scale: "0.91", opacity: "0.64" },
];

function ProfilePhotoStack() {
  const [activePhoto, setActivePhoto] = useState(0);

  function showNextPhoto() {
    setActivePhoto((current) => (current + 1) % photos.length);
  }

  return (
    <div className="photo-stack-wrap">
      <div className="photo-stack" aria-label="Interactive profile photo carousel">
        {photos.map((photo, index) => {
          const depth = (index - activePhoto + photos.length) % photos.length;
          const isActive = depth === 0;
          const position = stackPositions[depth];

          return (
            <div
              className={`photo-stack__card${isActive ? " photo-stack__card--active" : ""}`}
              key={photo.src}
              style={{
                "--stack-depth": depth,
                "--stack-x": position.x,
                "--stack-y": position.y,
                "--stack-rotation": position.rotation,
                "--stack-scale": position.scale,
                "--card-opacity": position.opacity,
              }}
              aria-hidden={!isActive}
            >
              {isActive ? (
                <button
                  className="photo-stack__button"
                  type="button"
                  onClick={showNextPhoto}
                  aria-label={`Foto ${activePhoto + 1} dari ${photos.length}. Klik untuk melihat foto berikutnya.`}
                >
                  <img src={photo.src} alt={photo.alt} draggable="false" />
                </button>
              ) : (
                <img src={photo.src} alt="" aria-hidden="true" draggable="false" />
              )}
            </div>
          );
        })}
      </div>

      <div className="photo-stack__meta">
        <p className="photo-stack__hint">Click to explore <span aria-hidden="true">↗</span></p>
        <p className="photo-stack__count" aria-live="polite">
          {String(activePhoto + 1).padStart(2, "0")} <span>/</span> {String(photos.length).padStart(2, "0")}
        </p>
      </div>
    </div>
  );
}

export default ProfilePhotoStack;
