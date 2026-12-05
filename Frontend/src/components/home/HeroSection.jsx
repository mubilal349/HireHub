import { useState } from "react";
import {
  ArrowRight,
  Search,
  MapPin,
  BriefcaseBusiness,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import Container from "../layout/Container";

function HeroSection() {
  const navigate = useNavigate();

  const [keyword, setKeyword] = useState("");
  const [location, setLocation] = useState("");

  const handleSearch = (event) => {
    event.preventDefault();

    const params = new URLSearchParams();

    if (keyword.trim()) {
      params.set("keyword", keyword.trim());
    }

    if (location.trim()) {
      params.set("location", location.trim());
    }

    navigate(`/jobs${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 transition-colors duration-300 dark:bg-slate-950 lg:py-28">
      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-200/40 blur-3xl dark:bg-blue-600/10" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-indigo-200/40 blur-3xl dark:bg-indigo-600/10" />

      <Container>
        <div className="relative grid items-center gap-16 lg:grid-cols-2">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400">
              <BriefcaseBusiness size={15} />
              Your Career Starts Here
            </div>

            {/* Heading */}
            <div className="space-y-5">
              <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
                Find the job that
                <span className="block text-blue-600 dark:text-blue-400">
                  moves you forward.
                </span>
              </h1>

              <p className="max-w-xl text-base leading-8 text-slate-600 dark:text-slate-400 sm:text-lg">
                Discover exciting opportunities, connect with leading companies,
                and take the next step in your professional journey.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <Link
                to="/jobs"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-200 hover:-translate-y-1 hover:bg-blue-700 hover:shadow-xl"
              >
                Explore Jobs
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/register"
                className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition-all duration-200 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800 dark:hover:text-blue-400"
              >
                Create Account
              </Link>
            </div>

            {/* Benefits */}
            <div className="flex flex-wrap gap-x-6 gap-y-3 pt-2">
              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                <CheckCircle2
                  size={17}
                  className="text-blue-600 dark:text-blue-400"
                />
                Discover opportunities
              </div>

              <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                <CheckCircle2
                  size={17}
                  className="text-blue-600 dark:text-blue-400"
                />
                Connect with employers
              </div>
            </div>
          </div>

          {/* Right Search Card */}
          <div className="relative">
            {/* Floating Label */}
            <div className="absolute -top-5 left-6 z-10 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-lg dark:border-slate-700 dark:bg-slate-800">
              <BriefcaseBusiness
                size={17}
                className="text-blue-600 dark:text-blue-400"
              />
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Find your next opportunity
              </span>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20 sm:p-8">
              {/* Card Heading */}
              <div className="mb-8 space-y-2 pt-3">
                <p className="text-xs font-bold uppercase tracking-[0.15em] text-blue-600 dark:text-blue-400">
                  Job Search
                </p>

                <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                  Find your perfect role
                </h2>

                <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">
                  Search opportunities that match your skills and ambitions.
                </p>
              </div>

              {/* Search Form */}
              <form onSubmit={handleSearch} className="space-y-4">
                {/* Keyword */}
                <div className="space-y-2">
                  <label
                    htmlFor="hero-keyword"
                    className="text-sm font-semibold text-slate-700 dark:text-slate-300"
                  >
                    What are you looking for?
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 transition-all focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800/70">
                    <Search size={20} className="shrink-0 text-slate-400" />

                    <input
                      id="hero-keyword"
                      type="text"
                      value={keyword}
                      onChange={(event) => setKeyword(event.target.value)}
                      placeholder="Job title, skills or keywords"
                      className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"
                    />
                  </div>
                </div>

                {/* Location */}
                <div className="space-y-2">
                  <label
                    htmlFor="hero-location"
                    className="text-sm font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Where?
                  </label>

                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-4 transition-all focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800/70">
                    <MapPin size={20} className="shrink-0 text-slate-400" />

                    <input
                      id="hero-location"
                      type="text"
                      value={location}
                      onChange={(event) => setLocation(event.target.value)}
                      placeholder="City or remote"
                      className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"
                    />
                  </div>
                </div>

                {/* Search Button */}
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-4 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500/30"
                >
                  Search Opportunities
                  <ArrowRight size={18} />
                </button>
              </form>

              {/* Popular Searches */}
              <div className="mt-7 border-t border-slate-100 pt-6 dark:border-slate-800">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Popular searches
                </p>

                <div className="flex flex-wrap gap-2">
                  {["React Developer", "UI/UX Designer", "Remote Jobs"].map(
                    (item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => {
                          setKeyword(item);
                        }}
                        className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-blue-500/40 dark:hover:bg-blue-500/10 dark:hover:text-blue-400"
                      >
                        {item}
                      </button>
                    ),
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default HeroSection;
