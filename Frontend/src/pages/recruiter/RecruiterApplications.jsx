import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  BriefcaseBusiness,
  RefreshCw,
  Search,
  Users,
} from "lucide-react";

import Container from "../../components/layout/Container";
import ApplicantCard from "../../components/recruiter/ApplicantCard";

import {
  getRecruiterApplications,
  getRecruiterApplicationStats,
} from "../../services/recruiterApplicationService";

const statusFilters = [
  { label: "All Applications", value: "all" },
  { label: "Pending", value: "pending" },
  { label: "Under Review", value: "under_review" },
  { label: "Shortlisted", value: "shortlisted" },
  { label: "Accepted", value: "accepted" },
  { label: "Rejected", value: "rejected" },
];

function RecruiterApplications() {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    under_review: 0,
    shortlisted: 0,
    accepted: 0,
    rejected: 0,
  });

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const loadApplications = useCallback(
    async (showRefresh = false) => {
      try {
        if (showRefresh) {
          setRefreshing(true);
        } else {
          setLoading(true);
        }

        setError("");

        const [applicationResult, statsResult] = await Promise.all([
          getRecruiterApplications({
            status,
            search,
            limit: 100,
            offset: 0,
          }),
          getRecruiterApplicationStats(),
        ]);

        setApplications(applicationResult.applications || []);
        setStats(statsResult);
      } catch (err) {
        console.error("Recruiter applications error:", err);
        setError(err.message || "Unable to load applications.");
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [status, search],
  );

  useEffect(() => {
    const timeoutId = setTimeout(
      () => {
        loadApplications();
      },
      search ? 350 : 0,
    );

    return () => clearTimeout(timeoutId);
  }, [loadApplications]);

  const handleRefresh = () => {
    loadApplications(true);
  };

  const statCards = [
    {
      label: "Total Applications",
      value: stats.total,
      icon: Users,
      color: "text-blue-600 dark:text-blue-400",
      background: "bg-blue-100 dark:bg-blue-500/10",
    },
    {
      label: "Pending",
      value: stats.pending,
      icon: BriefcaseBusiness,
      color: "text-amber-600 dark:text-amber-400",
      background: "bg-amber-100 dark:bg-amber-500/10",
    },
    {
      label: "Under Review",
      value: stats.under_review,
      icon: AlertCircle,
      color: "text-indigo-600 dark:text-indigo-400",
      background: "bg-indigo-100 dark:bg-indigo-500/10",
    },
    {
      label: "Shortlisted",
      value: stats.shortlisted,
      icon: Users,
      color: "text-emerald-600 dark:text-emerald-400",
      background: "bg-emerald-100 dark:bg-emerald-500/10",
    },
  ];

  return (
    <Container>
      <div className="space-y-7 pb-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Applications
            </h1>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Review and manage candidates who applied to your jobs.
            </p>
          </div>

          <button
            type="button"
            onClick={handleRefresh}
            disabled={loading || refreshing}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RefreshCw size={16} className={refreshing ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.label}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                      {card.label}
                    </p>
                    <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">
                      {card.value}
                    </p>
                  </div>

                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${card.background}`}
                  >
                    <Icon size={22} className={card.color} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <section className="space-y-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                All Applicants
              </h2>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                {applications.length} applications displayed
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative min-w-0 sm:min-w-64">
                <Search
                  size={17}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="search"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search applicants..."
                  className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
                />
              </div>

              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
              >
                {statusFilters.map((filter) => (
                  <option key={filter.value} value={filter.value}>
                    {filter.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {error ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 p-5 dark:border-red-500/20 dark:bg-red-500/5">
              <div className="flex items-start gap-3">
                <AlertCircle
                  size={20}
                  className="mt-0.5 shrink-0 text-red-600 dark:text-red-400"
                />
                <div>
                  <h3 className="font-semibold text-red-700 dark:text-red-400">
                    Unable to load applications
                  </h3>
                  <p className="mt-1 text-sm text-red-600 dark:text-red-300">
                    {error}
                  </p>
                  <button
                    type="button"
                    onClick={handleRefresh}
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
                size={25}
                className="mx-auto animate-spin text-blue-600 dark:text-blue-400"
              />
              <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                Loading applications...
              </p>
            </div>
          ) : applications.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white px-5 py-16 text-center dark:border-slate-800 dark:bg-slate-900">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
                <Users
                  size={25}
                  className="text-slate-500 dark:text-slate-400"
                />
              </div>

              <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">
                {search || status !== "all"
                  ? "No matching applications"
                  : "No applications yet"}
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm text-slate-500 dark:text-slate-400">
                {search || status !== "all"
                  ? "Try changing your search or status filter."
                  : "Applications submitted to your jobs will appear here."}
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
          ) : (
            <div className="space-y-4">
              {applications.map((application) => (
                <ApplicantCard key={application.id} application={application} />
              ))}
            </div>
          )}
        </section>
      </div>
    </Container>
  );
}

export default RecruiterApplications;
