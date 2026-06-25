import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/courses", label: "Courses" },
  { to: "/faculty", label: "Faculty" },
  { to: "/results", label: "Results" },
  { to: "/gallery", label: "Gallery" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl border-b border-white/10 shadow-sm transition-all duration-300">
      <div className="max-w-container-max mx-auto px-gutter flex justify-between items-center h-20">
        {/* Logo */}
        <Link to="/" className="font-display-md text-2xl font-bold tracking-tighter text-on-surface">
          A² Institute
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              className={`transition-colors font-medium text-sm ${
                location.pathname === to
                  ? "text-primary border-b-2 border-primary pb-1"
                  : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* CTA + Hamburger */}
        <div className="flex items-center gap-4">
          <Link to="/admissions">
            <button className="hidden sm:block bg-primary-container text-on-primary-container px-6 py-2 rounded-xl font-bold text-sm hover:shadow-lg active:scale-95 transition-all">
              Apply Now
            </button>
          </Link>
          <button
            className="md:hidden material-symbols-outlined text-on-surface-variant"
            onClick={() => setOpen(!open)}
          >
            {open ? "close" : "menu"}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-surface-container border-t border-white/10 px-gutter py-4 flex flex-col gap-3">
          {navLinks.map(({ to, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setOpen(false)}
              className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                location.pathname === to
                  ? "bg-primary/10 text-primary"
                  : "text-on-surface-variant hover:text-on-surface hover:bg-white/5"
              }`}
            >
              {label}
            </Link>
          ))}
          <Link to="/admissions" onClick={() => setOpen(false)}>
            <button className="w-full bg-primary-container text-on-primary-container px-6 py-3 rounded-xl font-bold text-sm mt-2">
              Apply Now
            </button>
          </Link>
        </div>
      )}
    </nav>
  );
}
