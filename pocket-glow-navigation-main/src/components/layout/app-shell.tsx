import { Link, useLocation } from "@tanstack/react-router";
import { GraduationCap, Menu, Moon, Sun, X, LogIn, UserPlus } from "lucide-react";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme/theme-provider";
import { BRAND } from "@/lib/brand";

const plainRoutes = [
  { to: "/", label: "Home" },
  { to: "/companies", label: "Companies" },
  { to: "/interview-prep", label: "Interview Prep" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = useLocation({ select: (l) => l.pathname });
  const themeLabel = theme === "light" ? "Switch to dark theme" : "Switch to light theme";

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <header className="shell-header">
        <div className="shell-width header-inner">
          {/* Brand */}
          <Link
            to="/"
            className="brand-link"
            aria-label={`${BRAND.name} home`}
            onClick={() => setMenuOpen(false)}
          >
            <span className="brand-mark">
              <GraduationCap size={26} strokeWidth={1.7} />
            </span>
            <span className="brand-name">
              {BRAND.name}
              <span>{BRAND.descriptor}</span>
            </span>
          </Link>

          {/* Desktop nav + actions */}
          <div className="header-actions">
            <nav className="desktop-nav" aria-label="Main navigation">
              {/* Opportunities needs an explicit search prop */}
              <Link
                to="/opportunities"
                search={{}}
                className="nav-link"
                data-active={pathname.startsWith("/opportunities")}
                aria-current={pathname.startsWith("/opportunities") ? "page" : undefined}
              >
                Opportunities
              </Link>

              {plainRoutes.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="nav-link"
                  data-active={item.to === "/" ? pathname === "/" : pathname.startsWith(item.to)}
                  aria-current={pathname === item.to ? "page" : undefined}
                >
                  {item.label}
                </Link>
              ))}
            </nav>

            {/* Auth buttons — desktop */}
            <div className="header-auth">
              <Button variant="ghost" size="sm" asChild>
                <Link to="/login">
                  <LogIn size={15} />
                  Sign in
                </Link>
              </Button>
              <Button size="sm" asChild>
                <Link to="/register">
                  <UserPlus size={15} />
                  Register
                </Link>
              </Button>
            </div>

            <Button
              variant="outline"
              size="icon"
              className="theme-button"
              aria-label={themeLabel}
              title={themeLabel}
              onClick={toggleTheme}
            >
              {theme === "light" ? <Moon /> : <Sun />}
            </Button>

            <Button
              variant="ghost"
              size="icon"
              className="mobile-menu"
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((o) => !o)}
            >
              {menuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>

        {/* Mobile nav */}
        {menuOpen && (
          <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
            <Link
              to="/opportunities"
              search={{}}
              aria-current={pathname.startsWith("/opportunities") ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
            >
              Opportunities
            </Link>

            {plainRoutes.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                aria-current={pathname === item.to ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}

            <div className="mobile-nav-auth">
              <Button variant="outline" size="sm" asChild>
                <Link to="/login" onClick={() => setMenuOpen(false)}>
                  <LogIn size={14} />
                  Sign in
                </Link>
              </Button>
              <Button size="sm" asChild>
                <Link to="/register" onClick={() => setMenuOpen(false)}>
                  <UserPlus size={14} />
                  Register
                </Link>
              </Button>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" tabIndex={-1}>
        {children}
      </main>

      <footer className="shell-footer">
        <div className="shell-width footer-inner">
          <div className="footer-brand">
            <GraduationCap size={18} strokeWidth={1.7} />
            {BRAND.name}
          </div>
          <nav className="footer-links" aria-label="Footer navigation">
            <Link to="/opportunities" search={{}}>
              Opportunities
            </Link>
            <Link to="/companies">Companies</Link>
            <Link to="/interview-prep">Interview Prep</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
          </nav>
        </div>
        <div className="shell-width footer-bottom">
          <p>{BRAND.tagline}</p>
          <p>For students. For what comes next.</p>
        </div>
      </footer>
    </div>
  );
}
