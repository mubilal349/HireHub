import { useState } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Search,
} from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../layout/Container";
import SearchBar from "./SearchBar";

const POPULAR_SEARCHES = ["React Developer", "UI/UX Designer", "Remote Jobs"];

const BENEFITS = ["Discover opportunities", "Connect with employers"];

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 dark:focus-visible:ring-offset-slate-950";

function HeroSection() {
  const [searchKeyword, setSearchKeyword] = useState("");

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-slate-50 py-20 transition-colors duration-300 dark:bg-slate-950 lg:py-28"
    >
      {/* Background: soft glows + faint grid that fades out */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background-image:linear-gradient(to_right,rgba(100,116,139,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(100,116,139,0.08)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-200/50 blur-3xl dark:bg-blue-600/10"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-indigo-200/50 blur-3xl dark:bg-indigo-600/10"
      />

      <Container>
        <div className="relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Left content */}
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200/70 bg-white/70 px-4 py-1.5 text-sm font-medium text-blue-700 shadow-sm backdrop-blur dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-300">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-blue-600" />
              </span>
              Your career starts here
            </div>

            <div className="space-y-5">
              <h1
                id="hero-heading"
                className="max-w-2xl text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl"
              >
                Find the job that
                <span className="block bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-indigo-400">
                  moves you forward.
                </span>
              </h1>

              <p className="max-w-xl text-base leading-8 text-slate-600 dark:text-slate-400 sm:text-lg">
                Discover exciting opportunities, connect with leading companies,
                and take the next step in your professional journey.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                to="/jobs"
                className={`group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition-all duration-200 hover:bg-blue-700 hover:shadow-xl hover:shadow-blue-600/30 ${focusRing}`}
              >
                Explore jobs
                <ArrowRight
                  size={18}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/register"
                className={`inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition-colors duration-200 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800 dark:hover:text-blue-400 ${focusRing}`}
              >
                Create account
              </Link>
            </div>

            <ul className="flex flex-wrap gap-x-6 gap-y-3 pt-2">
              {BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400"
                >
                  <CheckCircle2
                    size={18}
                    className="shrink-0 text-blue-600 dark:text-blue-400"
                    aria-hidden="true"
                  />
                  {benefit}
                </li>
              ))}
            </ul>
          </div>

          {/* Right search card */}
          <div className="relative">
            {/* Card glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-1 rounded-[28px] bg-gradient-to-br from-blue-500/20 via-transparent to-indigo-500/20 blur-lg"
            />

            <div className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/60 transition-colors duration-300 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/30 sm:p-8">
              {/* Card heading */}
              <div className="mb-7 flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-md shadow-blue-600/30">
                  <Search size={20} aria-hidden="true" />
                </div>

                <div className="space-y-1">
                  <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                    Find your perfect role
                  </h2>
                  <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">
                    Search opportunities that match your skills and ambitions.
                  </p>
                </div>
              </div>

              {/* key remounts SearchBar so a clicked suggestion fills the input */}
              <SearchBar key={searchKeyword} initialKeyword={searchKeyword} />

              {/* Popular searches */}
              <div className="mt-7 border-t border-slate-100 pt-6 dark:border-slate-800">
                <p className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                  <BriefcaseBusiness size={15} aria-hidden="true" />
                  Popular searches
                </p>

                <div className="flex flex-wrap gap-2">
                  {POPULAR_SEARCHES.map((item) => {
                    const active = searchKeyword === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSearchKeyword(item)}
                        className={`rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${focusRing} ${
                          active
                            ? "border-blue-300 bg-blue-50 text-blue-700 dark:border-blue-500/40 dark:bg-blue-500/10 dark:text-blue-400"
                            : "border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-blue-500/40 dark:hover:bg-blue-500/10 dark:hover:text-blue-400"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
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
