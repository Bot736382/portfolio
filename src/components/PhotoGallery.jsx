import { useLayoutEffect, useRef, useState } from "react";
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

function shufflePhotos(items, seed) {
  const shuffled = [...items];
  let state = seed;
  for (let i = shuffled.length - 1; i > 0; i--) {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    const j = Math.floor((state / 2 ** 32) * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// Start from sorted paths so the same files always produce the same shuffle.
const photos = collection.length ? shufflePhotos(collection, 930) : campuses;

function arrangePhotos(grid) {
  const cards = Array.from(grid.children);
  const styles = getComputedStyle(grid);
  const gap = parseFloat(styles.columnGap);
  const heights = Array(Math.min(3, cards.length)).fill(0);
  if (cards.length > 1) heights[1] = parseFloat(getComputedStyle(cards[1]).marginTop);
  const sizes = cards.map(card => {
    const image = card.firstElementChild;
    return image.naturalWidth
      ? card.getBoundingClientRect().width * image.naturalHeight / image.naturalWidth
      : card.getBoundingClientRect().width;
  });

  cards.forEach((card, position) => {
    const column = position < heights.length ? position : heights.indexOf(Math.min(...heights));
    card.style.gridColumn = `${column + 1} / span 1`;
    const offset = position === 1 ? 0 : heights[column];
    card.style.setProperty("--photo-top", offset + "px");
    heights[column] += sizes[position] + gap;
  });
  grid.style.setProperty("--gallery-height", Math.max(...heights) - gap + "px");
}

export default function PhotoGallery() {
  const grid = useRef(null);

  useLayoutEffect(() => {
    const element = grid.current;
    const observer = new ResizeObserver(() => arrangePhotos(element));
    for (const card of element.children) observer.observe(card);
    arrangePhotos(element);
    return () => observer.disconnect();
  }, []);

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
        <div className="gallery-grid" ref={grid}>
          {photos.map(({ src, caption }, position) => (
            <button
              className="gallery-card"
              key={src}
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
