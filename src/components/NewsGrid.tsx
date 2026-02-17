import { Clock, ArrowRight } from "lucide-react";

const countries = [
  { code: "us", name: "United States" },
  { code: "gb", name: "United Kingdom" },
  { code: "in", name: "India" },
  { code: "ca", name: "Canada" },
  { code: "au", name: "Australia" },
];

interface Article {
  title: string;
  category: string;
  time: string;
  img: string;
  link: string;
}

interface NewsGridProps {
  articles: Article[];
  selectedCountry: string;
  onSelectCountry: (code: string) => void;
}

const NewsGrid = ({ articles, selectedCountry, onSelectCountry }: NewsGridProps) => {
  return (
    <section className="container py-8">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-2xl font-bold text-foreground">Latest News</h2>
      </div>

      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
        {countries.map((country) => (
          <button
            key={country.code}
            onClick={() => onSelectCountry(country.code)}
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${selectedCountry === country.code
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-secondary hover:text-secondary-foreground"
              }`}
          >
            {country.name}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article, i) => (
          <a
            key={`${article.title}-${i}`}
            href={article.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block group"
          >
            <article
              className="bg-card rounded-lg border border-border overflow-hidden hover:shadow-lg transition-all duration-300 h-full flex flex-col animate-fade-in"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img
                  src={article.img}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <span className="text-xs font-semibold text-primary">{article.category}</span>
                <h3 className="font-heading text-base font-bold mt-1 leading-snug text-foreground line-clamp-2 mb-auto">
                  {article.title}
                </h3>
                <span className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {article.time}
                </span>
              </div>
            </article>
          </a>
        ))}
      </div>
    </section>
  );
};

export default NewsGrid;
