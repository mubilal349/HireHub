import { useCallback, useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  FileText,
  RefreshCw,
  Users,
} from "lucide-react";

import Container from "../../components/layout/Container";
import RecruiterStatCard from "../../components/recruiter/RecruiterStatCard";
import RecentApplicants from "../../components/recruiter/RecentApplicants";

import {
  getRecruiterDashboardStats,
  getRecentApplicants,
} from "../../services/recruiterService";

function RecruiterDashboard() {
  const [stats, setStats] = useState({
    totalJobs: 0,
    activeJobs: 0,
    totalApplications: 0,
    pendingApplications: 0,
    shortlistedApplications: 0,
    rejectedApplications: 0,
  });

  const [applicants, setApplicants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const [statsData, applicantsData] = await Promise.all([
        getRecruiterDashboardStats(),
        getRecentApplicants(5),
      ]);

      setStats(statsData);
      setApplicants(applicantsData);
    } catch (err) {
      console.error("Recruiter dashboard error:", err);
      setError(err.message || "Unable to load dashboard data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  const statCards = [
    {
      title: "Total Jobs",
      value: stats.totalJobs,
      description: "Jobs posted by you",
      icon: BriefcaseBusiness,
      iconColor: "text-blue-600 dark:text-blue-400",
      iconBackground: "bg-blue-100 dark:bg-blue-500/10",
    },
    {
      title: "Active Jobs",
      value: stats.activeJobs,
      description: "Currently accepting applications",
      icon: CheckCircle2,
      iconColor: "text-emerald-600 dark:text-emerald-400",
      iconBackground: "bg-emerald-100 dark:bg-emerald-500/10",
    },
    {
      title: "Total Applications",
      value: stats.totalApplications,
      description: "Applications received",
      icon: Users,
      iconColor: "text-violet-600 dark:text-violet-400",
      iconBackground: "bg-violet-100 dark:bg-violet-500/10",
    },
    {
      title: "Pending Applications",
      value: stats.pendingApplications,
      description: "Awaiting your review",
      icon: Clock3,
      iconColor: "text-amber-600 dark:text-amber-400",
      iconBackground: "bg-amber-100 dark:bg-amber-500/10",
    },
  ];

  return (
    <Container>
      <div className="space-y-8 py-6 sm:py-8">
        {/* Dashboard Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-blue-600 dark:text-blue-400">
              Recruiter Workspace
            </p>

            <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Recruiter Dashboard
            </h1>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Manage your job postings and keep track of your applicants.
            </p>
          </div>

          <button
            type="button"
            onClick={loadDashboard}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {/* Error State */}
        {error && (
          <div
            role="alert"
            className="flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 dark:border-red-900/50 dark:bg-red-950/30 sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="text-sm text-red-700 dark:text-red-400">{error}</p>

            <button
              type="button"
              onClick={loadDashboard}
              className="shrink-0 text-sm font-semibold text-red-700 hover:underline dark:text-red-400"
            >
              Try again
            </button>
          </div>
        )}

        {/* Statistics */}
        <section>
          <div className="mb-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Overview
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Your recruitment activity at a glance.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {statCards.map((card) => (
              <RecruiterStatCard
                key={card.title}
                {...card}
                value={loading ? "—" : card.value}
              />
            ))}
          </div>
        </section>

        {/* Application Summary */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400">
                <CheckCircle2 size={20} />
              </div>

              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Shortlisted
                </p>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {loading ? "—" : stats.shortlistedApplications}
                </h3>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-400">
                <FileText size={20} />
              </div>

              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Rejected
                </p>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {loading ? "—" : stats.rejectedApplications}
                </h3>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                <Users size={20} />
              </div>

              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Total Candidates
                </p>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {loading ? "—" : stats.totalApplications}
                </h3>
              </div>
            </div>
          </div>
        </section>

        {/* Recent Applicants */}
        <RecentApplicants applicants={applicants} loading={loading} />
      </div>
    </Container>
  );
}

export default RecruiterDashboard;
