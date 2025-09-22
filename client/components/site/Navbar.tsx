import { Link, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { Menu, X } from 'lucide-react'; // Import icons for the hamburger menu

const NavLink = ({ to, children, onClick }: { to: string; children: React.ReactNode; onClick?: () => void }) => {
  const location = useLocation();
  const isActive =
    (to === "/" && location.pathname === "/") ||
    (to !== "/" && location.pathname.startsWith(to));
  return (
    <Link
      to={to}
      onClick={onClick}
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
  const [isOpen, setIsOpen] = useState(false); // State to manage mobile menu

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Effect to lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <>
      <header
        className={`sticky top-0 z-50 w-full transition-all ${
          scrolled || isOpen
            ? "backdrop-blur bg-background/80 border-b border-border"
            : "bg-transparent"
        }`}
      >
        <nav className="container mx-auto flex h-16 items-center justify-between gap-4">
          <Link to="/" className="inline-flex items-baseline gap-2" onClick={closeMenu}>
            <span className="inline-block h-8 w-8 rounded-md bg-gradient-to-tr from-primary to-accent" aria-hidden="true" />
            <span className="font-display text-2xl font-extrabold tracking-tight">Tadka</span>
          </Link>
          
          {/* Desktop Navigation */}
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
            {/* Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 md:hidden"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="fixed inset-0 top-16 z-40 bg-background/95 backdrop-blur-sm md:hidden">
          <div className="container flex flex-col items-center justify-center h-full gap-y-6 text-center">
            <a href="/#about" onClick={closeMenu} className="text-xl font-medium hover:text-primary">About</a>
            <a href="/#menu" onClick={closeMenu} className="text-xl font-medium hover:text-primary">Featured</a>
            <a href="/#testimonials" onClick={closeMenu} className="text-xl font-medium hover:text-primary">Testimonials</a>
            <NavLink to="/menu" onClick={closeMenu}>
                <span className="text-xl font-medium">Menu</span>
            </NavLink>
            <NavLink to="/gallery" onClick={closeMenu}>
                <span className="text-xl font-medium">Gallery</span>
            </NavLink>
            <NavLink to="/contact" onClick={closeMenu}>
                <span className="text-xl font-medium">Contact</span>
            </NavLink>
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link to="/reservations" onClick={closeMenu}>Book a Table</Link>
            </Button>
          </div>
        </div>
      )}
    </>
  );
}