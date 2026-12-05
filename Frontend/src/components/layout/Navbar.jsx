import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { BriefcaseBusiness, Menu, X, ArrowRight } from "lucide-react";

import Container from "./Container";
import ThemeToggle from "../common/ThemeToggle";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Find Jobs", path: "/jobs" },
  { label: "For Employers", path: "/register" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  const navLinkClasses = ({ isActive }) =>
    `relative py-2 text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "text-blue-600 dark:text-blue-400"
        : "text-slate-600 hover:text-blue-600 dark:text-slate-300 dark:hover:text-blue-400"
    }`;

  const primaryButton =
    "inline-flex items-center justify-center gap-2 rounded-lg border border-blue-600 bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/30 dark:border-slate-600 dark:bg-white dark:text-black dark:hover:bg-slate-200 dark:focus-visible:ring-slate-400/30";

  const secondaryButton =
    "inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-800";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950/90">
      <Container>
        <div className="flex h-[76px] items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="group flex items-center gap-2.5"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20 transition-transform duration-200 group-hover:scale-105">
              <BriefcaseBusiness size={23} strokeWidth={2.2} />
            </div>

            <div className="flex flex-col">
              <span className="text-[23px] font-extrabold leading-none tracking-tight text-slate-900 dark:text-white">
                Hire<span className="text-blue-600">Hub</span>
              </span>
              <span className="mt-1 text-[10px] font-medium tracking-[0.18em] text-slate-500 dark:text-slate-400">
                CAREER STARTS HERE
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-9 md:flex"
            aria-label="Main navigation"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={navLinkClasses}
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    <span
                      className={`absolute -bottom-1 left-0 h-0.5 rounded-full bg-blue-600 transition-all duration-200 dark:bg-blue-400 ${
                        isActive ? "w-full" : "w-0"
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 md:flex">
            <ThemeToggle />

            <Link to="/login" className={secondaryButton}>
              Sign In
            </Link>

            <Link to="/register" className={primaryButton}>
              Get Started
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />

            <button
              type="button"
              onClick={() => setIsOpen((previous) => !previous)}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              aria-label={isOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
            >
              {isOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div
            id="mobile-navigation"
            className="border-t border-slate-200 py-5 dark:border-slate-800 md:hidden"
          >
            <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  end={link.path === "/"}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"
                        : "text-slate-700 hover:bg-slate-50 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-blue-400"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}

              <div className="mt-3 grid grid-cols-2 gap-3 border-t border-slate-200 pt-5 dark:border-slate-800">
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className={secondaryButton}
                >
                  Sign In
                </Link>

                <Link
                  to="/register"
                  onClick={closeMenu}
                  className={primaryButton}
                >
                  Get Started
                  <ArrowRight size={16} />
                </Link>
              </div>
            </nav>
          </div>
        )}
      </Container>
    </header>
  );
}

export default Navbar;
