import { Link, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

const NavLink = ({ to, children }: { to: string; children: React.ReactNode }) => {
  const location = useLocation();
  const isActive =
    (to === "/" && location.pathname === "/") ||
    (to !== "/" && location.pathname.startsWith(to));
  return (
    <Link
      to={to}
      className={`px-3 py-2 text-sm font-medium transition-colors ${
        isActive ? "text-primary" : "text-foreground/80 hover:text-foreground"
      }`}
    >
      {children}
    </Link>
  );
};

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all ${
        scrolled
          ? "backdrop-blur bg-background/70 border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="container mx-auto flex h-16 items-center justify-between gap-4">
        <Link to="/" className="inline-flex items-baseline gap-2">
          <span className="inline-block h-8 w-8 rounded-md bg-gradient-to-tr from-primary to-accent" aria-hidden="true" />
          <span className="font-display text-2xl font-extrabold tracking-tight">Tadka</span>
        </Link>
        <div className="hidden md:flex items-center gap-1">
          <a href="/#about" className="px-3 py-2 text-sm text-foreground/80 hover:text-foreground">About</a>
          <a href="/#menu" className="px-3 py-2 text-sm text-foreground/80 hover:text-foreground">Featured</a>
          <a href="/#testimonials" className="px-3 py-2 text-sm text-foreground/80 hover:text-foreground">Testimonials</a>
          <NavLink to="/menu">Menu</NavLink>
          <NavLink to="/gallery">Gallery</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button asChild className="hidden sm:inline-flex bg-primary hover:bg-primary/90">
            <Link to="/reservations">Book a Table</Link>
          </Button>
        </div>
      </nav>
    </header>
  );
}
