import Link from "next/link";
import { Trophy } from "lucide-react";

export const Navbar = () => (
  <header className="sticky top-0 z-40 border-b border-white/10 bg-bg/80 backdrop-blur-xl">
    <div className="container-lux flex h-16 items-center justify-between">
      <Link href="/" className="flex items-center gap-2 text-sm font-semibold tracking-wide">
        <Trophy className="h-4 w-4 text-gold" /> Global Prestige Awards
      </Link>
      <nav className="flex items-center gap-4 text-sm text-muted">
        <a href="#map" className="hover:text-text">Countries</a>
        <a href="#winners" className="hover:text-text">Winners</a>
      </nav>
    </div>
  </header>
);