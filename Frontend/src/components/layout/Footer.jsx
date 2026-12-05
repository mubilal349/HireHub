import { Link } from "react-router-dom";
import { BriefcaseBusiness, Mail, MapPin, ArrowRight } from "lucide-react";

import Container from "./Container";
import { FaGithub, FaLinkedin } from "react-icons/fa";

const candidateLinks = [
  { label: "Browse Jobs", path: "/jobs" },
  { label: "Create Account", path: "/register" },
  { label: "Candidate Login", path: "/login" },
];

const employerLinks = [
  { label: "Post a Job", path: "/register" },
  { label: "Find Candidates", path: "/register" },
  { label: "Employer Login", path: "/login" },
];

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-600 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
      <Container>
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand */}
          <div className="space-y-5">
            <Link to="/" className="inline-flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
                <BriefcaseBusiness size={22} />
              </div>

              <span className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Hire
                <span className="text-blue-600 dark:text-blue-400">Hub</span>
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-7 text-slate-500 dark:text-slate-400">
              Connecting talented people with meaningful career opportunities
              and helping companies discover the right talent.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-sm font-bold transition hover:bg-blue-600 hover:text-white dark:border-slate-700"
              >
                <FaLinkedin size={17} />
              </a>

              <a
                href="https://x.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="X"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-sm font-bold transition hover:bg-blue-600 hover:text-white dark:border-slate-700"
              >
                X
              </a>

              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 transition hover:bg-blue-600 hover:text-white dark:border-slate-700"
              >
                <FaGithub size={17} />
              </a>
            </div>
          </div>

          {/* For Candidates */}
          <div>
            <h3 className="mb-5 text-sm font-bold text-slate-900 dark:text-white">
              For Candidates
            </h3>

            <ul className="space-y-4">
              {candidateLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.path}
                    className="text-sm text-slate-500 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* For Employers */}
          <div>
            <h3 className="mb-5 text-sm font-bold text-slate-900 dark:text-white">
              For Employers
            </h3>

            <ul className="space-y-4">
              {employerLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.path}
                    className="text-sm text-slate-500 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-sm font-bold text-slate-900 dark:text-white">
              Contact Us
            </h3>

            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
                <Mail
                  size={17}
                  className="shrink-0 text-blue-600 dark:text-blue-400"
                />
                <a
                  href="mailto:support@hirehub.com"
                  className="transition hover:text-blue-600 dark:hover:text-blue-400"
                >
                  support@hirehub.com
                </a>
              </li>

              <li className="flex items-center gap-3 text-sm text-slate-500 dark:text-slate-400">
                <MapPin
                  size={17}
                  className="shrink-0 text-blue-600 dark:text-blue-400"
                />
                Available Worldwide
              </li>
            </ul>

            <Link
              to="/jobs"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-600 transition hover:gap-3 dark:text-blue-400"
            >
              Explore opportunities
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col justify-between gap-4 border-t border-slate-200 py-6 dark:border-slate-800 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-500 dark:text-slate-500">
            © {new Date().getFullYear()} HireHub. All rights reserved.
          </p>

          <div className="flex flex-wrap gap-6 text-xs">
            <Link
              to="/login"
              className="text-slate-500 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
            >
              Privacy Policy
            </Link>

            <Link
              to="/login"
              className="text-slate-500 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
