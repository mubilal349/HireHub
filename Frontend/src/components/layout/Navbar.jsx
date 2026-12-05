import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { BriefcaseBusiness, Menu, X, ArrowRight } from "lucide-react";

import Container from "./Container";
import Button from "../common/Button";
import ThemeToggle from "../common/ThemeToggle";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "Find Jobs", path: "/jobs" },
  { label: "For Employers", path: "/register" },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <Container>
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link to="/" onClick={closeMenu} className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <BriefcaseBusiness size={22} />
            </div>

            <span className="text-2xl font-bold tracking-tight text-slate-900">
              Hire<span className="text-blue-600">Hub</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `text-sm font-medium transition ${
                    isActive
                      ? "text-blue-600"
                      : "text-slate-600 hover:text-blue-600"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-3 md:flex">
            <ThemeToggle />
            <Link to="/login">
              <Button variant="outline">Sign In</Button>
            </Link>

            <Link to="/register">
              <Button>
                Get Started <ArrowRight size={16} />
              </Button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 text-slate-700 hover:bg-slate-100 md:hidden"
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="border-t border-slate-100 py-5 md:hidden">
            <nav className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={closeMenu}
                  className={({ isActive }) =>
                    `text-sm font-medium ${
                      isActive ? "text-blue-600" : "text-slate-600"
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}

              <div className="flex flex-col gap-3 border-t border-slate-100 pt-4">
                <Link to="/login" onClick={closeMenu}>
                  <Button variant="outline" className="w-full">
                    Sign In
                  </Button>
                </Link>

                <Link to="/register" onClick={closeMenu}>
                  <Button className="w-full">
                    Get Started <ArrowRight size={16} />
                  </Button>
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
