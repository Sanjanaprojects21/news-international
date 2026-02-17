import { Newspaper } from "lucide-react";

const Footer = () => (
  <footer className="border-t border-border bg-card mt-12">
    <div className="container py-8 flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <div className="bg-primary rounded-lg p-1.5">
          <Newspaper className="h-4 w-4 text-primary-foreground" />
        </div>
        <span className="font-heading text-lg font-bold text-foreground">
          News<span className="text-primary">Pulse</span>
        </span>
      </div>
      <p className="text-sm text-muted-foreground">
        © 2026 NewsPulse. All rights reserved.
      </p>
    </div>
  </footer>
);

export default Footer;
