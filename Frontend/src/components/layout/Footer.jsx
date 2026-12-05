import { Link } from "react-router-dom";
import { BriefcaseBusiness, Mail, MapPin, ArrowRight } from "lucide-react";

import Container from "./Container";

function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <Container>
        <div className="grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-5">
            <Link to="/" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                <BriefcaseBusiness size={22} />
              </div>

              <span className="text-2xl font-bold text-white">
                Hire<span className="text-blue-400">Hub</span>
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-7 text-slate-400">
              Connecting talented people with meaningful career opportunities
              and helping companies find the right talent.
            </p>

            <div className="flex gap-3">
              {["LinkedIn", "Twitter"].map((social) => (
                <a
                  key={social}
                  href="#"
                  aria-label={social}
                  className="rounded-lg bg-slate-800 px-4 py-2 text-xs font-semibold text-slate-300 transition hover:bg-blue-600 hover:text-white"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* For Candidates */}
          <div>
            <h3 className="mb-5 font-semibold text-white">For Candidates</h3>

            <ul className="space-y-4 text-sm text-slate-400">
              <li>
                <Link to="/jobs" className="hover:text-white">
                  Browse Jobs
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-white">
                  Create Account
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white">
                  Candidate Login
                </Link>
              </li>
            </ul>
          </div>

          {/* For Employers */}
          <div>
            <h3 className="mb-5 font-semibold text-white">For Employers</h3>

            <ul className="space-y-4 text-sm text-slate-400">
              <li>
                <Link to="/register" className="hover:text-white">
                  Post a Job
                </Link>
              </li>
              <li>
                <Link to="/register" className="hover:text-white">
                  Find Candidates
                </Link>
              </li>
              <li>
                <Link to="/login" className="hover:text-white">
                  Employer Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-5 font-semibold text-white">Contact Us</h3>

            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-center gap-3">
                <Mail size={17} />
                support@hirehub.com
              </li>

              <li className="flex items-center gap-3">
                <MapPin size={17} />
                Available Worldwide
              </li>
            </ul>

            <Link
              to="/jobs"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300"
            >
              Explore opportunities <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-slate-800 py-6 text-sm text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} HireHub. All rights reserved.</p>

          <div className="flex gap-6">
            <Link to="/login" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link to="/login" className="hover:text-white">
              Terms of Service
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
