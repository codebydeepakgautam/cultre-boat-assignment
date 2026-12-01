
import "./HeroSection.css";

export default function HeroSection() {
  return (
    <section
      className="cb-hero"
      aria-label="Personal Stylist Banner"
      style={{
        backgroundImage: "url('/images/wall.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="cb-hero-inner">
        <div className="cb-hero-content">
          <p className="cb-hero-text">
            Your personal stylist will
            <br />
            find the best clothes to
            <br />
            fit your style, budget, and
            <br />
            existing wardrobe.
          </p>
        </div>
      </div>
    </section>
  );
}
