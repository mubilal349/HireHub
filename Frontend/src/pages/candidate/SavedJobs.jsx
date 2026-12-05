import { useMemo, useState } from "react";
import {
  Bookmark,
  Search,
  MapPin,
  BriefcaseBusiness,
  CalendarDays,
  Trash2,
  ArrowUpRight,
  Building2,
} from "lucide-react";
import { Link } from "react-router-dom";

const initialSavedJobs = [
  {
    id: 1,
    title: "Frontend React Developer",
    company: "TechNova Solutions",
    location: "Lahore, Pakistan",
    type: "Full-time",
    salary: "PKR 60k - 90k",
    savedDate: "Dec 06, 2026",
  },
  {
    id: 2,
    title: "MERN Stack Developer",
    company: "Digital Sphere",
    location: "Remote",
    type: "Remote",
    salary: "PKR 80k - 120k",
    savedDate: "Dec 04, 2026",
  },
  {
    id: 3,
    title: "Junior Backend Developer",
    company: "CodeCraft",
    location: "Islamabad, Pakistan",
    type: "Full-time",
    salary: "PKR 50k - 75k",
    savedDate: "Dec 02, 2026",
  },
  {
    id: 4,
    title: "Frontend Developer Intern",
    company: "Creative Minds",
    location: "Karachi, Pakistan",
    type: "Internship",
    salary: "PKR 25k - 40k",
    savedDate: "Nov 28, 2026",
  },
];

function SavedJobs() {
  const [savedJobs, setSavedJobs] = useState(initialSavedJobs);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");

  const filteredJobs = useMemo(() => {
    return savedJobs.filter((job) => {
      const searchTerm = search.toLowerCase();

      const matchesSearch =
        job.title.toLowerCase().includes(searchTerm) ||
        job.company.toLowerCase().includes(searchTerm);

      const matchesType = typeFilter === "All" || job.type === typeFilter;

      return matchesSearch && matchesType;
    });
  }, [savedJobs, search, typeFilter]);

  const removeJob = (id) => {
    setSavedJobs((previousJobs) => previousJobs.filter((job) => job.id !== id));
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-medium text-blue-600 dark:text-blue-400">
            Candidate Portal
          </p>

          <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            Saved Jobs
          </h1>

          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Keep track of opportunities you want to explore.
          </p>
        </div>

        <Link
          to="/jobs"
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Explore Jobs
          <ArrowUpRight size={17} />
        </Link>
      </section>

      {/* Summary */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
            <Bookmark size={23} />
          </div>

          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Total Saved Jobs
            </p>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              {savedJobs.length.toString().padStart(2, "0")}
            </h2>
          </div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="flex flex-col gap-4 sm:flex-row">
        <div className="relative flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />

          <input
            type="text"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search saved jobs..."
            className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-sm text-slate-900 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
          />
        </div>

        <select
          value={typeFilter}
          onChange={(event) => setTypeFilter(event.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
        >
          <option value="All">All Job Types</option>
          <option value="Full-time">Full-time</option>
          <option value="Remote">Remote</option>
          <option value="Internship">Internship</option>
        </select>
      </section>

      {/* Saved Jobs List */}
      <section className="space-y-4">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <article
              key={job.id}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                    <Building2 size={23} />
                  </div>

                  <div>
                    <h2 className="font-bold text-slate-900 dark:text-white">
                      {job.title}
                    </h2>

                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      {job.company}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} />
                        {job.location}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <BriefcaseBusiness size={14} />
                        {job.type}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <CalendarDays size={14} />
                        Saved {job.savedDate}
                      </span>
                    </div>

                    <p className="mt-3 text-sm font-semibold text-blue-600 dark:text-blue-400">
                      {job.salary}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => removeJob(job.id)}
                  className="inline-flex w-fit items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 dark:border-red-500/20 dark:text-red-400 dark:hover:bg-red-500/10"
                >
                  <Trash2 size={15} />
                  Remove
                </button>
              </div>

              <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
                <Link
                  to="/jobs"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
                >
                  View Job
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          ))
        ) : (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-16 text-center dark:border-slate-800 dark:bg-slate-900">
            <Bookmark size={30} className="mx-auto text-slate-400" />

            <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">
              No saved jobs found
            </h3>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Try another search or explore available opportunities.
            </p>

            <Link
              to="/jobs"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              Browse Jobs
              <ArrowUpRight size={16} />
            </Link>
          </div>
        )}
      </section>
    </div>
  );
}

export default SavedJobs;
