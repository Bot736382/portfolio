import { useRef, useState } from "react";
import cmu from "../../Education_images/CMU.jpeg";
import iitb from "../../Education_images/IITB-1.jpeg";
import dtu from "../../Education_images/DTU.jpg";

const campuses = [
  { src: cmu, caption: "Carnegie Mellon University" },
  { src: iitb, caption: "IIT Bombay" },
  { src: dtu, caption: "Technical University of Denmark" },
];

const files = import.meta.glob("../../Gallery/**/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG,WEBP,AVIF}", {
  eager: true,
  import: "default",
});

const collection = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b, "en", { numeric: true }))
  .map(([path, src]) => ({
    src,
    caption: path.split("/").pop().replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "),
  }));

const photos = collection.length ? collection : campuses;

const columns = Array.from({ length: Math.min(3, photos.length) }, () => []);
photos.forEach((photo, position) => {
  columns[position % columns.length].push({ ...photo, position });
});

export default function PhotoGallery() {
  const viewer = useRef(null);
  const [index, setIndex] = useState(0);

  function move(step) {
    setIndex(current => (current + step + photos.length) % photos.length);
  }

  function handleKey(event) {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
  }

  return (
    <section className="photo-gallery" id="gallery">
      <div className="container">
        <header className="gallery-header">
          <h1>Gallery</h1>
          <span>{photos.length} {photos.length === 1 ? "photo" : "photos"}</span>
        </header>
        <div className="gallery-grid">
          {columns.map((column, columnIndex) => (
            <div className="gallery-column" key={columnIndex}>
              {column.map(({ src, caption, position }) => (
                <button
                  className="gallery-card"
                  key={src}
                  style={{ order: position }}
                  aria-label={`Enlarge ${caption}`}
                  onClick={() => {
                    setIndex(position);
                    viewer.current.showModal();
                  }}
                >
                  <img src={src} alt="" loading={position < 3 ? "eager" : "lazy"} />
                  {/* Uncomment when naming - name */}
                  {/* <span>{caption}</span> */}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
      <dialog
        className="gallery-viewer"
        ref={viewer}
        aria-label="Photo viewer"
        onKeyDown={handleKey}
        onClick={event => {
          if (event.target === viewer.current) viewer.current.close();
        }}
      >
        <button className="gallery-close" aria-label="Close" onClick={() => viewer.current.close()}>×</button>
        <img src={photos[index].src} alt={photos[index].caption} />
        <div className="gallery-controls">
          {photos.length > 1 && (
            <button aria-label="Previous photo" onClick={() => move(-1)}>←</button>
          )}
          <span aria-live="polite">
            {/* Uncomment when naming - name */}
            {/* {photos[index].caption} · */}
            {index + 1} / {photos.length}
          </span>
          {photos.length > 1 && (
            <button aria-label="Next photo" onClick={() => move(1)}>→</button>
          )}
        </div>
      </dialog>
    </section>
  );
}
