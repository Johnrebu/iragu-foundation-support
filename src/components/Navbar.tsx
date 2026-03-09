import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/dalphina-logo.jpeg";
import { useTheme } from "@/hooks/use-theme";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/courses", label: "Courses" },
  { to: "/blogs", label: "Blog" },
  { to: "/contact", label: "Contact" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-50 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="container mx-auto flex h-18 items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
        <Link to="/" className="group flex items-center gap-3">
          <img
            src={logo}
            alt="Dalphina Academy Logo"
            className="h-11 w-11 rounded-2xl object-cover ring-2 ring-primary/10 transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-kids text-xl font-bold tracking-tight text-primary transition-colors group-hover:text-primary/80">
            Dalphina Academy
          </span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-2 rounded-full border border-border/70 bg-card/80 p-1 shadow-sm backdrop-blur-sm lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                location.pathname === link.to
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-primary/5 hover:text-primary"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/contact">
            <Button size="sm" className="ml-1 rounded-full bg-primary px-5 text-primary-foreground hover:bg-primary/90">
              Enquire Now
            </Button>
          </Link>
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="ml-1 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border/70 bg-background text-foreground transition-colors hover:bg-muted"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>

        {/* Mobile toggle */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-full border border-border/70 bg-card/90 p-2 text-foreground"
          >
            {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
          </button>
          <button
            className="rounded-full border border-border/70 bg-card/90 p-2 text-foreground"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-border/60 bg-background/95 px-4 pb-4 sm:px-6 lg:hidden">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              onClick={() => setMobileOpen(false)}
              className={`mt-2 block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                location.pathname === link.to
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-primary/5 hover:text-primary"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link to="/contact" onClick={() => setMobileOpen(false)}>
            <Button size="sm" className="mt-3 w-full rounded-xl bg-primary text-primary-foreground hover:bg-primary/90">
              Enquire Now
            </Button>
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
