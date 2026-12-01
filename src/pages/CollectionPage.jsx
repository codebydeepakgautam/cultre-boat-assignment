
import React, { useState } from "react";
import "./CollectionPage.css";

const PRODUCTS = [
  { id: 1, designer: "CULTRE EDIT", title: "Emerald Botanical Drape Dress", category: "STYLED LOOKS", price: 6800, img: "/images/ye.jpeg" },
  { id: 2, designer: "CULTRE STUDIO", title: "Handloom Olive Linen Shirt", category: "LINEN SHIRTS", price: 2499, img: "/images/pa.jpeg" },
  { id: 3, designer: "ATELIER GOLD", title: "Raw Amethyst & Brass Pendant", category: "PENDANTS", price: 1599, img: "/images/loket.jpeg" },
  { id: 4, designer: "TRUNK EDIT", title: "Woven Heritage Clutch Bag", category: "ACCESSORIES", price: 2199, img: "/images/coat.jpeg" },
  { id: 5, designer: "CULTRE EDIT", title: "Tropical Print Resort Set", category: "DESIGNERS", price: 5400, img: "/images/tr.jpeg" },
  { id: 6, designer: "LITTLE TRUNK", title: "Teal Polka Festive Dress", category: "GIRLS", price: 1899, img: "/images/skil.jpeg" },
  { id: 7, designer: "ATELIER GOLD", title: "Layered Gold Coin Necklace", category: "PENDANTS", price: 1750, img: "/images/loket.jpeg" },
  { id: 8, designer: "CULTRE STUDIO", title: "Textured Sand Linen Tunic", category: "LINEN SHIRTS", price: 2799, img: "/images/pa.jpeg" },
];

export default function CollectionPage({
  searchQuery = "",
  initialCategory = "ALL",
  trunkIds = [],
  onToggleTrunk = () => {},
  savedIds = [],
  onToggleSaved = () => {},
}) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);

  const categories = [
    "ALL",
    "STYLED LOOKS",
    "LINEN SHIRTS",
    "PENDANTS",
    "ACCESSORIES",
    "DESIGNERS",
    "GIRLS",
  ];

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      activeCategory === "ALL" || product.category === activeCategory;

    const matchesSearch =
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.designer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="cb-collection-page">
      <div className="cb-collection-header">
        <p className="cb-collection-subtitle">DISCOVER OUR COLLECTION</p>
        <h1>THE COLLECTION</h1>
        <p>Explore thoughtfully curated styles for every occasion.</p>
      </div>

      <div className="cb-category-filters">
        {categories.map((category) => (
          <button
            key={category}
            className={activeCategory === category ? "active" : ""}
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="cb-products-grid">
        {filteredProducts.map((product) => (
          <article className="cb-product-card" key={product.id}>
            <div className="cb-product-image">
              <img src={product.img} alt={product.title} />
            </div>

            <div className="cb-product-info">
              <p className="cb-product-designer">{product.designer}</p>
              <h3>{product.title}</h3>
              <p className="cb-product-category">{product.category}</p>
              <p className="cb-product-price">
                ₹{product.price.toLocaleString("en-IN")}
              </p>

              <div className="cb-product-actions">
                <button onClick={() => onToggleSaved(product.id)}>
                  {savedIds.includes(product.id) ? "♥ Saved" : "♡ Wishlist"}
                </button>

                <button onClick={() => onToggleTrunk(product.id)}>
                  {trunkIds.includes(product.id) ? "Added to Trunk" : "Add to Trunk"}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="cb-no-products">No products found.</p>
      )}
    </main>
  );
}
