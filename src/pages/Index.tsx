import { useState } from "react";
import Navbar from "@/components/Navbar";
import HeroArticle from "@/components/HeroArticle";
import NewsGrid from "@/components/NewsGrid";
import Footer from "@/components/Footer";
import { useNews } from "@/hooks/useNews";

const Index = () => {
  const [selectedCountry, setSelectedCountry] = useState("us");
  const { news, loading, error } = useNews(selectedCountry);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-foreground">Loading latest news...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <p className="text-red-500">Error loading news: {error}</p>
      </div>
    );
  }

  const mainArticle = news[0];
  const sideArticles = news.slice(1, 4);
  const gridArticles = news.slice(4);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroArticle mainArticle={mainArticle} sideArticles={sideArticles} />
      <NewsGrid
        articles={gridArticles}
        selectedCountry={selectedCountry}
        onSelectCountry={setSelectedCountry}
      />
      <Footer />
    </div>
  );
};

export default Index;
