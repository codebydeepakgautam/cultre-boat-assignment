
import React, { useState } from "react";
import "./Products.css";

const products = [
  {
    id: 1,
    name: "Floral Printed Dress",
    category: "Dresses",
    price: 2499,
    image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=700",
    tag: "NEW",
  },
  {
    id: 2,
    name: "Elegant Summer Top",
    category: "Tops",
    price: 1599,
    image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?w=700",
    tag: "TRENDING",
  },
  {
    id: 3,
    name: "Classic Designer Bag",
    category: "Accessories",
    price: 3299,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",
    tag: "BESTSELLER",
  },
  {
    id: 4,
    name: "Modern Casual Outfit",
    category: "Dresses",
    price: 2799,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=700",
    tag: "NEW",
  },
  {
    id: 5,
    name: "Stylish Handbag",
    category: "Accessories",
    price: 1999,
    image: "https://images.unsplash.com/photo-1590877627699-9c9c8a1e9e4c?w=700",
    tag: "POPULAR",
  },
  {
    id: 6,
    name: "Fashion Summer Top",
    category: "Tops",
    price: 1899,
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=700",
    tag: "NEW",
  },
  {
    id: 7,
    name: "Designer Party Dress",
    category: "Dresses",
    price: 3599,
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=700",
    tag: "TRENDING",
  },
  {
    id: 8,
    name: "Elegant Fashion Bag",
    category: "Accessories",
    price: 2299,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700",
    tag: "POPULAR",
  },
];

function Products() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((previousCart) => [...previousCart, product]);
  };

  const filteredProducts = products
    .filter((product) => {
      const matchesCategory =
        category === "All" || product.category === category;

      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sort === "low") return a.price - b.price;
      if (sort === "high") return b.price - a.price;
      return 0;
    });

  return (
    <div className="products-page">

      {/* Header */}
      <header className="products-header">
        <a href="/" className="products-brand">
          Once Upon a Trunk
        </a>

        <nav className="products-nav">
          <a href="/">HOME</a>
          <a href="/products">SHOP ALL</a>
          <span>♡</span>
          <span> BAG ({cart.length})</span>
        </nav>
      </header>

      {/* Banner */}
      <section className="products-banner">
        <p>EXPLORE OUR COLLECTION</p>
        <h1>Shop All Products</h1>
        <span>Discover styles that make every moment beautiful.</span>
      </section>

      {/* Products */}
      <section className="products-section">

        <div className="products-heading">
          <div>
            <p>OUR COLLECTION</p>
            <h2>All Products</h2>
          </div>

          <span>{filteredProducts.length} Products</span>
        </div>

        {/* Search and Sorting */}
        <div className="products-tools">

          <input
            type="search"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">Sort By: Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>

        </div>

        {/* Categories */}
        <div className="category-filters">
          {["All", "Dresses", "Tops", "Accessories"].map((item) => (
            <button
              key={item}
              className={category === item ? "selected" : ""}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="products-grid">

          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div className="product-card" key={product.id}>

                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <span className="product-tag">{product.tag}</span>
                  <button
                    className="wishlist-btn"
                    aria-label="Add to wishlist"
                  >
                    ♡
                  </button>
                </div>

                <div className="product-info">
                  <p>{product.category}</p>
                  <h3>{product.name}</h3>

                  <div className="product-price">
                    ₹{product.price.toLocaleString("en-IN")}
                  </div>

                  <button
                    className="add-cart-btn"
                    onClick={() => addToCart(product)}
                  >
                    ADD TO BAG
                  </button>
                </div>

              </div>
            ))
          ) : (
            <div className="no-products">
              <h3>No Products Found</h3>
              <p>Try searching for another product.</p>
            </div>
          )}

        </div>

      </section>

      {/* Footer */}
      <footer className="products-footer">
        <h2>Once Upon a Trunk</h2>
        <p>Fashion is an expression of who you are.</p>
        <p>© 2026 Once Upon a Trunk. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default Products;
