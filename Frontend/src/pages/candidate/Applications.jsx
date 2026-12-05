import { Link } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { getMyApplications } from "../../services/applicationService";
import {
  Search,
  FileText,
  Clock3,
  CheckCircle2,
  XCircle,
  MapPin,
  CalendarDays,
  ArrowUpRight,
  ChevronDown,
  BriefcaseBusiness,
} from "lucide-react";

const statusStyles = {
  Pending: "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
  "Under Review":
    "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400",
  Shortlisted:
    "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400",
  Interview:
    "bg-purple-100 text-purple-700 dark:bg-purple-500/10 dark:text-purple-400",
  Accepted:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
  Rejected: "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400",
};

const formatStatus = (status) => {
  const normalized = (status || "pending")
    .toLowerCase()
    .replace(/[\s-]+/g, "_");

  const statusMap = {
    pending: "Pending",
    reviewing: "Under Review",
    under_review: "Under Review",
    shortlisted: "Shortlisted",
    interview: "Interview",
    interview_scheduled: "Interview",
    rejected: "Rejected",
    accepted: "Accepted",
    hired: "Accepted",
  };

  return statusMap[normalized] || status;
};

function Applications() {
  const [applications, setApplications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  useEffect(() => {
    const fetchApplications = async () => {
      try {
        setIsLoading(true);
        setError("");

        const data = await getMyApplications();

        const formattedApplications = data.map((application) => {
          const job = application.jobs;

          return {
            id: application.id,
            title: job?.title || "Job no longer available",
            company: job?.company_name || "Unknown Company",
            location: job?.location || "Not specified",
            type: job?.job_type || "Not specified",
            appliedDate: application.applied_at
              ? new Date(application.applied_at).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "2-digit",
                })
              : "Not available",
            status: formatStatus(application.status),
          };
        });

        setApplications(formattedApplications);
      } catch (err) {
        console.error("Applications loading error:", err);
        setError(err.message || "Unable to load applications.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchApplications();
  }, []);

  const summary = [
    {
      title: "Total Applications",
      value: applications.length,
      icon: FileText,
      color: "bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    },
    {
      title: "Under Review",
      value: applications.filter((app) => app.status === "Under Review").length,
      icon: Clock3,
      color:
        "bg-yellow-100 text-yellow-600 dark:bg-yellow-500/10 dark:text-yellow-400",
    },
    {
      title: "Shortlisted",
      value: applications.filter((app) => app.status === "Shortlisted").length,
      icon: CheckCircle2,
      color:
        "bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400",
    },
    {
      title: "Rejected",
      value: applications.filter((app) => app.status === "Rejected").length,
      icon: XCircle,
      color: "bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-400",
    },
  ];

  const filteredApplications = useMemo(() => {
    return applications.filter((app) => {
      const matchesSearch =
        app.title.toLowerCase().includes(search.toLowerCase()) ||
        app.company.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || app.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [applications, search, statusFilter]);

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />

          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            Loading your applications...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 dark:border-red-900 dark:bg-red-950/30">
        <p className="font-semibold text-red-600 dark:text-red-400">
          Unable to load applications
        </p>

        <p className="mt-2 text-sm text-red-500">{error}</p>

        <button
          onClick={() => window.location.reload()}
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <section>
        <p className="mb-2 text-sm font-medium text-blue-600 dark:text-blue-400">
          Candidate Portal
        </p>

        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          My Applications
        </h1>

        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Track and manage all your job applications in one place.
        </p>
      </section>

      {/* Summary Cards */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summary.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}
              >
                <Icon size={21} />
              </div>

              <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                {item.title}
              </p>

              <h2 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                {item.value.toString().padStart(2, "0")}
              </h2>
            </div>
          );
        })}
      </section>

      {/* Applications List */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        {/* Search and Filters */}
        <div className="flex flex-col gap-4 border-b border-slate-200 p-5 dark:border-slate-800 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              All Applications
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {filteredApplications.length} applications found
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search jobs or companies..."
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-950 dark:text-white sm:w-64"
              />
            </div>

            <div className="relative">
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 bg-white px-4 py-2.5 pr-10 text-sm text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white sm:w-44"
              >
                <option value="All">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Under Review">Under Review</option>
                <option value="Shortlisted">Shortlisted</option>
                <option value="Rejected">Rejected</option>
                <option value="Interview">Interview</option>
                <option value="Accepted">Accepted</option>
              </select>

              <ChevronDown
                size={16}
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>
          </div>
        </div>

        {/* Application Cards */}
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {filteredApplications.length > 0 ? (
            filteredApplications.map((app) => (
              <article
                key={app.id}
                className="flex flex-col justify-between gap-5 p-5 transition hover:bg-slate-50 dark:hover:bg-slate-800/40 lg:flex-row lg:items-center"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                    <BriefcaseBusiness size={22} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-slate-900 dark:text-white">
                      {app.title}
                    </h3>

                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                      {app.company}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} />
                        {app.location}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <BriefcaseBusiness size={14} />
                        {app.type}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <CalendarDays size={14} />
                        Applied {app.appliedDate}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-4 lg:justify-end">
                  <span
                    className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[app.status]}`}
                  >
                    {app.status}
                  </span>
                </div>

                <Link
                  to={`/candidate/applications/${app.id}`}
                  className="group mt-5 inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2.5 text-sm font-semibold text-blue-700 transition-all duration-200 hover:border-blue-600 hover:bg-blue-600 hover:text-white dark:border-blue-900 dark:bg-blue-950/40 dark:text-blue-400 dark:hover:border-blue-500 dark:hover:bg-blue-600 dark:hover:text-white"
                >
                  View Application Details
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </article>
            ))
          ) : (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400 dark:bg-slate-800">
                <FileText size={25} />
              </div>

              <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">
                No applications found
              </h3>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Try changing your search or status filter.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export default Applications;
