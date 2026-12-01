
import { useState } from "react";
import "./TrunkShowcase.css";

const TRUNKS = [
  {
    name: "AYESHA'S TRUNK",
    quote:
      "Once you complete your style survey, we'll connect you with a real person who will find the best clothes for your size, style, and preferences.",
    stylist: "SHIVAANI JAIN",
    img: "/images/co.jpeg",
  },
  {
    name: "ANANYA'S TRUNK",
    quote:
      "Handpicked festive and everyday pieces tailored to your silhouette, delivered straight to your doorstep.",
    stylist: "RHEA KAPOOR",
    img: "/images/sh.jpeg",
  },
];

export default function TrunkShowcase() {
  const [index, setIndex] = useState(0);
  const current = TRUNKS[index];

  const prev = () =>
    setIndex((i) => (i === 0 ? TRUNKS.length - 1 : i - 1));

  const next = () =>
    setIndex((i) => (i === TRUNKS.length - 1 ? 0 : i + 1));

  return (
    <section className="cb-trunk-section" aria-label="Featured Trunk">
      <button
        type="button"
        className="cb-carousel-btn prev"
        onClick={prev}
        aria-label="Previous trunk"
      >
        ‹
      </button>

      <div className="cb-trunk-inner">
        <div className="cb-trunk-info">
          <h2 className="cb-trunk-title">{current.name}</h2>
          <p className="cb-trunk-quote">{current.quote}</p>
          <div className="cb-stylist-label">STYLIST</div>
          <div className="cb-stylist-name">{current.stylist}</div>
        </div>

        <div className="cb-trunk-img-wrap">
          <img src={current.img} alt={current.name} />
        </div>
      </div>

      <button
        type="button"
        className="cb-carousel-btn next"
        onClick={next}
        aria-label="Next trunk"
      >
        ›
      </button>
    </section>
  );
}
