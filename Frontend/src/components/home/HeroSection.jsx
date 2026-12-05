import { ArrowRight, Search, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../layout/Container";

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-slate-950 py-20 text-white lg:py-28">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <div className="space-y-7">
            <span className="inline-flex rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-blue-300">
              Your Career Starts Here
            </span>

            <h1 className="max-w-2xl text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              Find the job that
              <span className="text-blue-400"> moves you forward.</span>
            </h1>

            <p className="max-w-xl text-base leading-8 text-slate-300">
              Discover exciting opportunities, connect with leading companies,
              and take the next step in your professional journey.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/jobs"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
              >
                Explore Jobs <ArrowRight size={18} />
              </Link>

              <Link
                to="/register"
                className="rounded-lg border border-slate-600 px-6 py-3 font-semibold text-white hover:bg-white/10"
              >
                Create Account
              </Link>
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl">
            <h2 className="mb-2 text-2xl font-bold text-white">
              Find your perfect role
            </h2>

            <p className="mb-6 text-sm text-slate-400">
              Search thousands of career opportunities.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-4 text-slate-500">
                <Search size={20} />
                <input
                  placeholder="Job title or keyword"
                  className="w-full bg-transparent text-sm text-slate-900 outline-none"
                />
              </div>

              <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-4 text-slate-500">
                <MapPin size={20} />
                <input
                  placeholder="City or location"
                  className="w-full bg-transparent text-sm text-slate-900 outline-none"
                />
              </div>

              <Link
                to="/jobs"
                className="block rounded-xl bg-blue-600 py-4 text-center font-semibold text-white hover:bg-blue-700"
              >
                Search Opportunities
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default HeroSection;
