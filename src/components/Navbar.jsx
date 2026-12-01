
import { useState } from "react";
import "./Navbar.css";

const NAV_ITEMS = [
  { label: "WHAT'S", italicWord: "NEW", page: "home" },
  { label: "DESIGNERS", page: "collection" },
  { label: "CLOTHING", page: "collection" },
  { label: "ACCESSORIES", page: "collection" },
  { label: "STYLED LOOKS", page: "collection" },
  { label: "COUTURE", page: "home" },
  { label: "GIRLS", page: "collection" },
  { label: "SALE", page: "collection" },
];

export default function Navbar({
  searchQuery = "",
  onSearchChange = () => {},
  currentPage = "home",
  onNavigate = () => {},
  savedCount = 0,
  trunkCount = 0,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavClick = (page) => {
    onNavigate(page);
    setMenuOpen(false);
  };

  const handleSearch = (value) => {
    onSearchChange(value);
    onNavigate("collection");
    setMenuOpen(false);
  };

  return (
    <header className="cb-navbar">
      <div className="cb-navbar-inner">
        <button
          type="button"
          className="cb-brand-logo"
          onClick={() => handleNavClick("home")}
          aria-label="Cultre Boat Home"
        >
          <span className="cb-logo-line-1">Cultre</span>
          <span className="cb-logo-line-2">Boat</span>
          <span className="cb-logo-line-3">Trunk</span>
        </button>

        <div className="cb-header-right">
          <div className="cb-top-utility">
            <div className="cb-auth-links">
              <button type="button" className="cb-link-btn"
                onClick={() => handleNavClick("collection")}>
                Register
              </button>
              <span className="cb-divider">|</span>
              <button type="button" className="cb-link-btn"
                onClick={() => handleNavClick("collection")}>
                Sign In
              </button>
            </div>

            <div className="cb-utility-actions">
              <form
                className="cb-search-form"
                onSubmit={(e) => {
                  e.preventDefault();
                  handleNavClick("collection");
                }}
              >
                <input
                  type="text"
                  placeholder="Search"
                  aria-label="Search products"
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                />

                <button type="submit" className="cb-search-btn"
                  aria-label="Search">
                  <svg viewBox="0 0 24 24" width="16" height="16"
                    fill="none" stroke="currentColor" strokeWidth="1.8">
                    <circle cx="11" cy="11" r="7" />
                    <line x1="16.5" y1="16.5" x2="21" y2="21" />
                  </svg>
                </button>
              </form>

              <span className="cb-divider">|</span>

              <button type="button" className="cb-gold-icon-btn"
                onClick={() => handleNavClick("collection")}
                aria-label="Saved items">
                <svg viewBox="0 0 24 24" width="16" height="16"
                  fill="currentColor">
                  <path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5-4.8-4.6 6.6-.9z" />
                </svg>
                {savedCount > 0 && <span className="cb-badge">{savedCount}</span>}
              </button>

              <button type="button" className="cb-gold-icon-btn"
                onClick={() => handleNavClick("collection")}
                aria-label="Shopping Bag">
                <svg viewBox="0 0 24 24" width="17" height="17"
                  fill="currentColor">
                  <path d="M7 7V6a5 5 0 0 1 10 0v1h3v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7h3zm2 0h6V6a3 3 0 0 0-6 0v1z" />
                </svg>
              </button>

              <button type="button" className="cb-gold-icon-btn"
                onClick={() => handleNavClick("collection")}
                aria-label="My Trunk">
                <svg viewBox="0 0 26 22" width="21" height="18"
                  fill="currentColor">
                  <path d="M9 4V2.5A1.5 1.5 0 0 1 10.5 1h5A1.5 1.5 0 0 1 17 2.5V4h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h5zm2 0h4V2.5h-4V4zM6 6v12h2V6H6zm12 0v12h2V6h-2z" />
                </svg>
                {trunkCount > 0 && <span className="cb-badge">{trunkCount}</span>}
              </button>

              <button type="button" className="cb-mobile-toggle"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-label="Toggle navigation">
                {menuOpen ? "✕" : "☰"}
              </button>
            </div>
          </div>

          <nav className={`cb-main-nav ${menuOpen ? "open" : ""}`}
            aria-label="Main Navigation">
            <ul>
              {NAV_ITEMS.map((item) => {
                const keyText = `${item.label}-${item.italicWord || ""}`;

                return (
                  <li key={keyText}>
                    <button
                      type="button"
                      className={`cb-nav-link ${
                        currentPage === item.page ? "active" : ""
                      }`}
                      onClick={() => handleNavClick(item.page)}
                    >
                      {item.label} {item.italicWord && <em>{item.italicWord}</em>}
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
