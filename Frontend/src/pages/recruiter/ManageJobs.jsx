import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  BriefcaseBusiness,
  Plus,
  Search,
  RefreshCw,
  MapPin,
  CalendarDays,
  Pencil,
  Trash2,
  Eye,
  AlertCircle,
  CheckCircle2,
  Clock3,
  XCircle,
  Filter,
  Users,
} from "lucide-react";

import {
  getMyRecruiterJobs,
  updateRecruiterJobStatus,
  deleteRecruiterJob,
} from "../../services/recruiterjobService";

const STATUS_OPTIONS = ["all", "active", "draft", "closed"];

const statusStyles = {
  active:
    "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
  draft: "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
  closed: "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300",
};

const formatDate = (date) => {
  if (!date) return "Not available";

  return new Date(`${date}T00:00:00`).toLocaleDateString("en-PK", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
};

const formatSalary = (job) => {
  const { salary_min, salary_max, salary_currency } = job;
  const currency = salary_currency || "PKR";

  if (salary_min == null && salary_max == null) {
    return "Salary not specified";
  }

  const formatAmount = (amount) =>
    new Intl.NumberFormat("en-PK", {
      maximumFractionDigits: 0,
    }).format(amount);

  if (salary_min != null && salary_max != null) {
    return `${currency} ${formatAmount(salary_min)} – ${formatAmount(salary_max)}`;
  }

  if (salary_min != null) {
    return `From ${currency} ${formatAmount(salary_min)}`;
  }

  return `Up to ${currency} ${formatAmount(salary_max)}`;
};

function ManageJobs() {
  const [jobs, setJobs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");
  const [processingJobId, setProcessingJobId] = useState(null);

  const loadJobs = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true);
      } else {
        setLoading(true);
      }

      setError("");
      const data = await getMyRecruiterJobs();
      setJobs(data);
    } catch (err) {
      console.error("Manage jobs error:", err);
      setError(err.message || "Unable to load your jobs.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  const filteredJobs = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    return jobs.filter((job) => {
      const matchesStatus =
        statusFilter === "all" || job.status === statusFilter;

      const searchableText = [
        job.title,
        job.company_name,
        job.location,
        job.category,
        job.job_type,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return matchesStatus && searchableText.includes(query);
    });
  }, [jobs, searchTerm, statusFilter]);

  const counts = useMemo(
    () => ({
      total: jobs.length,
      active: jobs.filter((job) => job.status === "active").length,
      draft: jobs.filter((job) => job.status === "draft").length,
      closed: jobs.filter((job) => job.status === "closed").length,
    }),
    [jobs],
  );

  const handleStatusChange = async (jobId, newStatus) => {
    try {
      setProcessingJobId(jobId);
      setActionError("");

      const updatedJob = await updateRecruiterJobStatus(jobId, newStatus);

      setJobs((currentJobs) =>
        currentJobs.map((job) => (job.id === jobId ? updatedJob : job)),
      );
    } catch (err) {
      console.error("Job status update error:", err);
      setActionError(err.message || "Unable to update job status.");
    } finally {
      setProcessingJobId(null);
    }
  };

  const handleDelete = async (job) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${job.title}"? This action cannot be undone.`,
    );

    if (!confirmed) return;

    try {
      setProcessingJobId(job.id);
      setActionError("");

      await deleteRecruiterJob(job.id);

      setJobs((currentJobs) =>
        currentJobs.filter((item) => item.id !== job.id),
      );
    } catch (err) {
      console.error("Job deletion error:", err);
      setActionError(err.message || "Unable to delete this job.");
    } finally {
      setProcessingJobId(null);
    }
  };

  const statCards = [
    {
      label: "Total Jobs",
      value: counts.total,
      icon: BriefcaseBusiness,
      color: "text-blue-600 dark:text-blue-400",
      background: "bg-blue-100 dark:bg-blue-500/10",
    },
    {
      label: "Active Jobs",
      value: counts.active,
      icon: CheckCircle2,
      color: "text-emerald-600 dark:text-emerald-400",
      background: "bg-emerald-100 dark:bg-emerald-500/10",
    },
    {
      label: "Draft Jobs",
      value: counts.draft,
      icon: Clock3,
      color: "text-amber-600 dark:text-amber-400",
      background: "bg-amber-100 dark:bg-amber-500/10",
    },
    {
      label: "Closed Jobs",
      value: counts.closed,
      icon: XCircle,
      color: "text-slate-600 dark:text-slate-400",
      background: "bg-slate-100 dark:bg-slate-800",
    },
  ];

  return (
    <div className="space-y-8 py-2">
      {/* Page heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
            Recruiter Workspace
          </p>

          <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Manage Jobs
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            View, organize, and manage all your job postings.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => loadJobs(true)}
            disabled={loading || refreshing}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
            Refresh
          </button>

          <Link
            to="/recruiter/jobs/create"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          >
            <Plus size={17} />
            Post a Job
          </Link>
        </div>
      </div>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.label}
              className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                    {card.label}
                  </p>

                  <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
                    {loading ? "—" : card.value}
                  </p>
                </div>

                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.background} ${card.color}`}
                >
                  <Icon size={21} />
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Errors */}
      {(error || actionError) && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 dark:border-red-900/50 dark:bg-red-950/30"
        >
          <AlertCircle
            size={19}
            className="mt-0.5 shrink-0 text-red-600 dark:text-red-400"
          />

          <div className="min-w-0 flex-1">
            <p className="text-sm text-red-700 dark:text-red-400">
              {actionError || error}
            </p>

            {error && (
              <button
                type="button"
                onClick={() => loadJobs()}
                className="mt-2 text-sm font-semibold text-red-700 hover:underline dark:text-red-400"
              >
                Try again
              </button>
            )}
          </div>

          {actionError && (
            <button
              type="button"
              aria-label="Dismiss error"
              onClick={() => setActionError("")}
              className="text-red-500 hover:text-red-700 dark:text-red-400"
            >
              <XCircle size={18} />
            </button>
          )}
        </div>
      )}

      {/* Search and filters */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-md">
            <Search
              size={18}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search by title, company, or location..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
              <Filter size={16} />
              Status:
            </span>

            {STATUS_OPTIONS.map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`rounded-lg px-3 py-2 text-xs font-semibold capitalize transition ${
                  statusFilter === status
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700"
                }`}
              >
                {status === "all" ? "All Jobs" : status}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Jobs list */}
      <section>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Your Job Postings
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {loading
                ? "Loading your jobs..."
                : `${filteredJobs.length} of ${jobs.length} jobs shown`}
            </p>
          </div>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="h-5 w-1/3 rounded bg-slate-200 dark:bg-slate-700" />
                <div className="mt-4 h-4 w-1/2 rounded bg-slate-100 dark:bg-slate-800" />
                <div className="mt-6 h-9 w-full rounded bg-slate-100 dark:bg-slate-800" />
              </div>
            ))}
          </div>
        ) : filteredJobs.length > 0 ? (
          <div className="space-y-4">
            {filteredJobs.map((job) => (
              <article
                key={job.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-200 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-900 sm:p-6"
              >
                <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {job.title}
                      </h3>

                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusStyles[job.status] || statusStyles.closed}`}
                      >
                        {job.status}
                      </span>
                    </div>

                    <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                      {job.company_name}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-500 dark:text-slate-400">
                      {job.location && (
                        <span className="flex items-center gap-1.5">
                          <MapPin size={15} />
                          {job.location}
                        </span>
                      )}

                      <span className="flex items-center gap-1.5">
                        <BriefcaseBusiness size={15} />
                        {job.job_type}
                      </span>

                      <span className="flex items-center gap-1.5">
                        <CalendarDays size={15} />
                        Posted {formatDate(job.created_at)}
                      </span>
                    </div>

                    <p className="mt-3 text-sm font-semibold text-slate-700 dark:text-slate-300">
                      {formatSalary(job)}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4 dark:border-slate-800 xl:border-t-0 xl:pt-0">
                    <Link
                      to={`/recruiter/jobs/${job.id}/applicants`}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-100 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-400 dark:hover:bg-blue-500/20"
                    >
                      <Users size={16} />
                      Applicants
                    </Link>

                    <Link
                      to={`/jobs/${job.id}`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      <Eye size={16} />
                      View
                    </Link>

                    <Link
                      to={`/recruiter/jobs/${job.id}/edit`}
                      className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-blue-500/10 dark:hover:text-blue-400"
                    >
                      <Pencil size={16} />
                      Edit
                    </Link>

                    <button
                      type="button"
                      disabled={processingJobId === job.id}
                      onClick={() =>
                        handleStatusChange(
                          job.id,
                          job.status === "active" ? "closed" : "active",
                        )
                      }
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                      {job.status === "active" ? (
                        <>
                          <XCircle size={16} />
                          Close Job
                        </>
                      ) : (
                        <>
                          <CheckCircle2 size={16} />
                          Activate
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      disabled={processingJobId === job.id}
                      onClick={() => handleDelete(job)}
                      aria-label={`Delete ${job.title}`}
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50 dark:border-red-900/50 dark:text-red-400 dark:hover:bg-red-950/30"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>
                </div>

                {processingJobId === job.id && (
                  <p className="mt-3 text-xs font-medium text-blue-600 dark:text-blue-400">
                    Processing your request...
                  </p>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-14 text-center dark:border-slate-700 dark:bg-slate-900">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <BriefcaseBusiness size={26} />
            </div>

            <h3 className="mt-5 text-lg font-bold text-slate-900 dark:text-white">
              {jobs.length === 0
                ? "No jobs posted yet"
                : "No matching jobs found"}
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
              {jobs.length === 0
                ? "Create your first job posting to start receiving applications from candidates."
                : "Try changing your search term or selecting a different status filter."}
            </p>

            {jobs.length === 0 && (
              <Link
                to="/recruiter/jobs/create"
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                <Plus size={17} />
                Post Your First Job
              </Link>
            )}
          </div>
        )}
      </section>
    </div>
  );
}

export default ManageJobs;
