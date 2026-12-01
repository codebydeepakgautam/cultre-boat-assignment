
import "./CategoryGrid.css";

const TILES = [
  {
    label: "STYLED LOOKS",
    img: "/images/ye.jpeg",
  },
  {
    label: "RIDHI MEHRA",
    img: "/images/tr.jpeg",
  },
  {
    label: "PENDANTS",
    img: "/images/loket.jpeg",
  },
  {
    label: "ACCESSORIES",
    img: "/images/coat.jpeg",
  },
  {
    label: "GIRLS",
    img: "/images/skil.jpeg",
  },
  {
    label: "LINEN SHIRTS",
    img: "/images/pa.jpeg",
  },
];

export default function CategoryGrid({
  searchQuery = "",
  onSelectCategory = () => {},
}) {
  const filtered = TILES.filter((t) =>
    t.label.toLowerCase().includes(searchQuery.trim().toLowerCase())
  );

  return (
    <section className="cb-category-grid-section" aria-label="Categories">
      <div className="cb-category-grid">
        {filtered.map((tile) => (
          <button
            type="button"
            className="cb-category-tile"
            key={tile.label}
            onClick={() => onSelectCategory(tile.label)}
          >
            <img src={tile.img} alt={tile.label} />
            <span className="cb-category-label">{tile.label}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
