import { useEffect, useState } from "react";
import { useSavedJobs } from "../../context/SavedJobsContext";
import { getAllJobs } from "../../services/jobService";
import {
  Search,
  MapPin,
  BriefcaseBusiness,
  Clock3,
  Bookmark,
  ArrowRight,
  SlidersHorizontal,
  Building2,
  Banknote,
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";

import Container from "../../components/layout/Container";

const formatJob = (job) => {
  const company = job.company_name || "Company";

  const salary =
    job.salary_min && job.salary_max
      ? `${job.salary_currency || "PKR"} ${Number(job.salary_min).toLocaleString()} - ${Number(job.salary_max).toLocaleString()}`
      : job.salary_min
        ? `${job.salary_currency || "PKR"} ${Number(job.salary_min).toLocaleString()}+`
        : "Salary not specified";

  return {
    ...job,
    title: job.title || "Untitled Job",
    company,
    location: job.location || "Location not specified",
    description: job.description || "No description available.",
    type: job.job_type || "Full-time",
    salary,
    category: job.category || "Other",
    posted: "Recently posted",
    initials: company
      .split(" ")
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase(),
  };
};

const categories = [
  "All Jobs",
  "Development",
  "Design",
  "Marketing",
  "Finance & Accounting",
  "Customer Support",
  "Human Resources",
];

const inputStyle =
  "w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500";

function Job() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [keyword, setKeyword] = useState(searchParams.get("keyword") || "");

  const [location, setLocation] = useState(searchParams.get("location") || "");

  const [activeCategory, setActiveCategory] = useState(() => {
    const category = searchParams.get("category");

    if (category === "Design & Creative") {
      return "Design";
    }

    return categories.includes(category) ? category : "All Jobs";
  });
  const [activeType, setActiveType] = useState("All Types");
  const [jobsData, setJobsData] = useState([]);
  const [jobsLoading, setJobsLoading] = useState(true);
  const [jobsError, setJobsError] = useState("");

  const { toggleSavedJob, isJobSaved } = useSavedJobs();

  useEffect(() => {
    const loadJobs = async () => {
      try {
        setJobsLoading(true);
        setJobsError("");

        const data = await getAllJobs();

        setJobsData(data.map(formatJob));
      } catch (error) {
        console.error("Jobs Fetch Error:", error);
        setJobsError(error.message || "Unable to load jobs.");
      } finally {
        setJobsLoading(false);
      }
    };

    loadJobs();
  }, []);

  const filteredJobs = jobsData.filter((job) => {
    const searchText = keyword.toLowerCase().trim();
    const searchLocation = location.toLowerCase().trim();

    const matchesKeyword =
      !searchText ||
      job.title.toLowerCase().includes(searchText) ||
      job.company.toLowerCase().includes(searchText) ||
      job.category.toLowerCase().includes(searchText) ||
      job.description.toLowerCase().includes(searchText) ||
      job.type.toLowerCase().includes(searchText) ||
      job.location.toLowerCase().includes(searchText);

    const matchesLocation =
      !searchLocation ||
      job.location.toLowerCase().includes(searchLocation) ||
      job.type.toLowerCase().includes(searchLocation);

    const matchesCategory =
      activeCategory === "All Jobs" || job.category === activeCategory;

    const matchesType = activeType === "All Types" || job.type === activeType;

    return matchesKeyword && matchesLocation && matchesCategory && matchesType;
  });

  const resetFilters = () => {
    setKeyword("");
    setLocation("");
    setActiveCategory("All Jobs");
    setActiveType("All Types");
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 transition-colors duration-300 dark:bg-slate-950">
      <Container>
        {/* Page Heading */}
        <div className="mb-10">
          <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400">
            <BriefcaseBusiness size={15} />
            Career Opportunities
          </span>

          <h1 className="mb-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-4xl">
            Find Your Next{" "}
            <span className="text-blue-600 dark:text-blue-400">
              Opportunity
            </span>
          </h1>

          <p className="max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
            Explore opportunities from companies looking for talented
            professionals like you.
          </p>
        </div>

        {/* Search Panel */}
        <div className="mb-10 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6">
          <div className="grid gap-4 md:grid-cols-[1fr_1fr_auto]">
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
              <Search size={19} className="shrink-0 text-slate-400" />
              <input
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
                placeholder="Job title or keyword"
                className={inputStyle}
              />
            </div>

            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 focus-within:border-blue-500 dark:border-slate-700 dark:bg-slate-800">
              <MapPin size={19} className="shrink-0 text-slate-400" />
              <input
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                placeholder="City or location"
                className={inputStyle}
              />
            </div>

            <button
              type="button"
              onClick={resetFilters}
              className="rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              Reset Filters
            </button>
          </div>
        </div>

        {/* Category Filters */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                  activeCategory === category
                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-blue-200 hover:text-blue-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-blue-400"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <SlidersHorizontal
              size={17}
              className="text-slate-500 dark:text-slate-400"
            />

            <select
              value={activeType}
              onChange={(event) => setActiveType(event.target.value)}
              className="rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <option>All Types</option>
              <option>Full-time</option>
              <option>Part-time</option>
              <option>Remote</option>
              <option>Contract</option>
            </select>
          </div>
        </div>

        {/* Results Heading */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Available Jobs
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Showing {filteredJobs.length} of {jobsData.length} opportunities
            </p>
          </div>
        </div>

        {/* Job Listings */}

        <div className="grid gap-5">
          {jobsLoading ? (
            <div className="rounded-2xl border border-slate-200 bg-white px-5 py-16 text-center dark:border-slate-800 dark:bg-slate-900">
              <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
              <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                Loading available jobs...
              </p>
            </div>
          ) : jobsError ? (
            <div className="rounded-2xl border border-red-200 bg-white px-5 py-16 text-center dark:border-red-900 dark:bg-slate-900">
              <h3 className="text-lg font-bold text-red-600 dark:text-red-400">
                Unable to load jobs
              </h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                {jobsError}
              </p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Try Again
              </button>
            </div>
          ) : filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <article
                key={job.id}
                className="group rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/40 dark:hover:shadow-black/20 sm:p-6"
              >
                <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-lg font-extrabold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                    {job.initials}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                          {job.title}
                        </h3>

                        <p className="mt-1 flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                          <Building2 size={15} />
                          {job.company}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleSavedJob(job)}
                        aria-label={
                          isJobSaved(job.id) ? "Remove saved job" : "Save job"
                        }
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border transition ${
                          isJobSaved(job.id)
                            ? "border-blue-200 bg-blue-50 text-blue-600 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-400"
                            : "border-slate-200 text-slate-500 hover:border-blue-200 hover:text-blue-600 dark:border-slate-700 dark:text-slate-400 dark:hover:text-blue-400"
                        }`}
                      >
                        <Bookmark
                          size={19}
                          fill={isJobSaved(job.id) ? "currentColor" : "none"}
                        />
                      </button>
                    </div>

                    <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-600 dark:text-slate-400">
                      {job.description}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        <MapPin size={14} />
                        {job.location}
                      </span>

                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        <BriefcaseBusiness size={14} />
                        {job.type}
                      </span>

                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        <Banknote size={14} />
                        {job.salary}
                      </span>

                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-slate-100 px-3 py-2 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                        <Clock3 size={14} />
                        {job.posted}
                      </span>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-5 dark:border-slate-800">
                      <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                        {job.category}
                      </span>

                      <Link
                        to={`/jobs/${job.id}`}
                        className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:gap-3 dark:text-blue-400"
                      >
                        View Details
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
              <Search size={35} className="mx-auto mb-4 text-slate-400" />

              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                No jobs found
              </h3>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Try adjusting your search keywords or filters.
              </p>

              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </Container>
    </div>
  );
}

export default Job;
