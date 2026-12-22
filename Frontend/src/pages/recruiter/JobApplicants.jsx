import { useCallback, useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  AlertCircle,
  RefreshCw,
  Search,
  Users,
  Clock3,
  CheckCircle2,
  XCircle,
} from "lucide-react";

import Container from "../../components/layout/Container";
import ApplicantCard from "../../components/recruiter/ApplicantCard";
import { getJobApplicants } from "../../services/recruiterApplicationService";

const STATUS_FILTERS = [
  { label: "All", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Under Review", value: "under_review" },
  { label: "Shortlisted", value: "shortlisted" },
  { label: "Accepted", value: "accepted" },
  { label: "Rejected", value: "rejected" },
];

function JobApplicants() {
  const { id: jobId } = useParams();

  const [applications, setApplications] = useState([]);
  const [status, setStatus] = useState("all");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const loadApplicants = useCallback(
    async (refresh = false) => {
      try {
        if (refresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setError("");

        const data = await getJobApplicants(jobId);
        setApplications(data || []);
      } catch (err) {
        console.error("Job applicants error:", err);
        setError(err.message || "Unable to load applicants.");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [jobId],
  );

  useEffect(() => {
    loadApplicants();
  }, [loadApplicants]);

  const job = applications[0]?.job;
  const jobTitle = job?.title || "Job Applicants";

  const filteredApplications = useMemo(() => {
    const query = search.trim().toLowerCase();

    return applications.filter((application) => {
      const candidate = application.candidate || {};

      const matchesStatus = status === "all" || application.status === status;

      const searchableText = [
        candidate.full_name,
        candidate.email,
        candidate.headline,
        candidate.location,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return matchesStatus && searchableText.includes(query);
    });
  }, [applications, search, status]);

  const stats = useMemo(
    () => ({
      total: applications.length,
      pending: applications.filter((item) => item.status === "pending").length,
      under_review: applications.filter(
        (item) => item.status === "under_review",
      ).length,
      shortlisted: applications.filter((item) => item.status === "shortlisted")
        .length,
      accepted: applications.filter((item) => item.status === "accepted")
        .length,
      rejected: applications.filter((item) => item.status === "rejected")
        .length,
    }),
    [applications],
  );

  const statCards = [
    {
      label: "Total Applicants",
      value: stats.total,
      icon: Users,
      color: "text-blue-600 dark:text-blue-400",
      background: "bg-blue-100 dark:bg-blue-500/10",
    },
    {
      label: "Pending",
      value: stats.pending,
      icon: Clock3,
      color: "text-amber-600 dark:text-amber-400",
      background: "bg-amber-100 dark:bg-amber-500/10",
    },
    {
      label: "Shortlisted",
      value: stats.shortlisted,
      icon: CheckCircle2,
      color: "text-emerald-600 dark:text-emerald-400",
      background: "bg-emerald-100 dark:bg-emerald-500/10",
    },
    {
      label: "Rejected",
      value: stats.rejected,
      icon: XCircle,
      color: "text-red-600 dark:text-red-400",
      background: "bg-red-100 dark:bg-red-500/10",
    },
  ];

  return (
    <Container>
      <div className="space-y-7 pb-10">
        <div>
          <Link
            to="/recruiter/jobs"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
          >
            <ArrowLeft size={16} />
            Back to Manage Jobs
          </Link>

          <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
                Recruiter Workspace
              </p>

              <h1 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                {jobTitle}
              </h1>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Review and manage candidates who applied for this position.
              </p>
            </div>

            <button
              type="button"
              onClick={() => loadApplicants(true)}
              disabled={loading || refreshing}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <RefreshCw
                size={16}
                className={refreshing ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>
        </div>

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
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.background}`}
                  >
                    <Icon size={21} className={card.color} />
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        <section className="space-y-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Applicants
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {loading
                  ? "Loading applicants..."
                  : `${filteredApplications.length} of ${applications.length} applicants shown`}
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative sm:min-w-64">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search candidates..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>

              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                {STATUS_FILTERS.map((filter) => (
                  <option key={filter.value} value={filter.value}>
                    {filter.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {error ? (
            <div
              role="alert"
              className="rounded-2xl border border-red-200 bg-red-50 p-5 dark:border-red-900/50 dark:bg-red-950/30"
            >
              <div className="flex items-start gap-3">
                <AlertCircle
                  className="mt-0.5 shrink-0 text-red-600 dark:text-red-400"
                  size={20}
                />
                <div>
                  <h3 className="font-semibold text-red-700 dark:text-red-400">
                    Unable to load applicants
                  </h3>
                  <p className="mt-1 text-sm text-red-600 dark:text-red-300">
                    {error}
                  </p>
                  <button
                    type="button"
                    onClick={() => loadApplicants()}
                    className="mt-3 text-sm font-semibold text-red-700 underline dark:text-red-400"
                  >
                    Try again
                  </button>
                </div>
              </div>
            </div>
          ) : loading ? (
            <div className="rounded-2xl border border-slate-200 bg-white py-16 text-center dark:border-slate-800 dark:bg-slate-900">
              <RefreshCw
                className="mx-auto animate-spin text-blue-600 dark:text-blue-400"
                size={25}
              />
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                Loading applicants...
              </p>
            </div>
          ) : filteredApplications.length > 0 ? (
            <div className="space-y-4">
              {filteredApplications.map((application) => (
                <ApplicantCard key={application.id} application={application} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
              <Users className="mx-auto text-slate-400" size={30} />

              <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">
                {applications.length === 0
                  ? "No applicants yet"
                  : "No matching applicants"}
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
                {applications.length === 0
                  ? "Candidates who apply for this job will appear here."
                  : "Try changing your search or status filter."}
              </p>

              {(search || status !== "all") && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch("");
                    setStatus("all");
                  }}
                  className="mt-4 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
                >
                  Clear filters
                </button>
              )}
            </div>
          )}
        </section>
      </div>
    </Container>
  );
}

export default JobApplicants;
