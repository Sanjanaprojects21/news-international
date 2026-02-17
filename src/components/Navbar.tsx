import { Newspaper, Search, Menu, X } from "lucide-react";
import { useState } from "react";

const categories = ["Top Stories", "World", "Business", "Technology", "Sports", "Entertainment", "Health"];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-card border-b border-border shadow-sm">
      <div className="container flex items-center justify-between h-16">
        <div className="flex items-center gap-2">
          <div className="bg-primary rounded-lg p-1.5">
            <Newspaper className="h-5 w-5 text-primary-foreground" />
          </div>
          <span className="font-heading text-xl font-bold tracking-tight text-foreground">
            News<span className="text-primary">Pulse</span>
          </span>
        </div>

        <nav className="hidden md:flex items-center gap-6">
          {categories.slice(0, 5).map((cat) => (
            <button
              key={cat}
              className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              {cat}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button className="p-2 rounded-full hover:bg-muted transition-colors">
            <Search className="h-5 w-5 text-muted-foreground" />
          </button>
          <button
            className="md:hidden p-2 rounded-full hover:bg-muted transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav className="md:hidden border-t border-border bg-card px-4 pb-4">
          {categories.map((cat) => (
            <button
              key={cat}
              className="block w-full text-left py-2.5 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
            >
              {cat}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
