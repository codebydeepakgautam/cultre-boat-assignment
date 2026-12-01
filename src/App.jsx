import { useState } from "react";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import HowItWorks from "./components/HowItWorks";
import TrunkShowcase from "./components/TrunkShowcase";
import CategoryGrid from "./components/CategoryGrid";
import Footer from "./components/Footer";
import CollectionPage from "./pages/CollectionPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [trunkIds, setTrunkIds] = useState([]);
  const [savedIds, setSavedIds] = useState([]);

  const handleToggleTrunk = (id) => {
    setTrunkIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleSaved = (id) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSelectCategory = (categoryLabel) => {
    setSelectedCategory(categoryLabel);
    setCurrentPage("collection");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div>
      <Navbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        currentPage={currentPage}
        onNavigate={(page) => {
          if (page === "collection") setSelectedCategory("ALL");
          setCurrentPage(page);
        }}
        savedCount={savedIds.length}
        trunkCount={trunkIds.length}
      />

      {currentPage === "home" ? (
        <>
          <HeroSection />
          <HowItWorks />
          <TrunkShowcase />
          <CategoryGrid
            searchQuery={searchQuery}
            onSelectCategory={handleSelectCategory}
          />
        </>
      ) : (
        <CollectionPage
          key={selectedCategory}
          searchQuery={searchQuery}
          initialCategory={selectedCategory}
          trunkIds={trunkIds}
          onToggleTrunk={handleToggleTrunk}
          savedIds={savedIds}
          onToggleSaved={handleToggleSaved}
        />
      )}

      <Footer />
    </div>
  );
}