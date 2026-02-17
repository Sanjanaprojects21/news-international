import { Clock, TrendingUp } from "lucide-react";

const HeroArticle = ({ mainArticle, sideArticles }: { mainArticle: any; sideArticles: any[] }) => {
  if (!mainArticle) return null;

  return (
    <section className="container py-8">
      <div className="grid md:grid-cols-2 gap-6">
        <a
          href={mainArticle.link}
          target="_blank"
          rel="noopener noreferrer"
          className="relative overflow-hidden rounded-lg aspect-[4/3] md:aspect-auto bg-muted group cursor-pointer block"
        >
          <img
            src={mainArticle.img}
            alt={mainArticle.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent" />
          <div className="absolute bottom-0 left-0 p-6">
            <span className="inline-flex items-center gap-1 bg-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full mb-3">
              <TrendingUp className="h-3 w-3" /> Trending
            </span>
            <h1 className="font-heading text-2xl md:text-3xl font-bold text-card leading-tight mb-2">
              {mainArticle.title}
            </h1>
            <div className="flex items-center gap-3 text-card/70 text-sm">
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" /> {mainArticle.time}
              </span>
              <span>•</span>
              <span>{mainArticle.category}</span>
            </div>
          </div>
        </a>

        <div className="flex flex-col gap-4">
          {sideArticles.map((item) => (
            <a
              key={item.title}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="block group"
            >
              <article
                className="flex gap-4 p-3 rounded-lg bg-card border border-border hover:shadow-md transition-shadow cursor-pointer h-full"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-28 h-20 object-cover rounded-md flex-shrink-0 group-hover:scale-105 transition-transform duration-300"
                />
                <div className="flex flex-col justify-center min-w-0">
                  <span className="text-xs font-semibold text-primary mb-1">{item.category}</span>
                  <h3 className="font-heading text-sm font-bold leading-snug text-foreground line-clamp-2">
                    {item.title}
                  </h3>
                  <span className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {item.time}
                  </span>
                </div>
              </article>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroArticle;
