import { Link } from "react-router-dom";
import { ArrowRight, Clock3, Mail, UserRound } from "lucide-react";

const statusStyles = {
  pending:
    "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
  shortlisted:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
  rejected: "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400",
  reviewed: "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
};

const formatDate = (date) => {
  if (!date) return "Date unavailable";

  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

function RecentApplicants({ applicants = [], loading = false }) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-5 dark:border-slate-800 sm:px-6">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Recent Applicants
          </h2>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Candidates who recently applied to your jobs
          </p>
        </div>

        <Link
          to="/recruiter/applications"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400"
        >
          View all
          <ArrowRight size={16} />
        </Link>
      </div>

      <div className="divide-y divide-slate-100 dark:divide-slate-800">
        {loading ? (
          <div className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
            Loading recent applicants...
          </div>
        ) : applicants.length === 0 ? (
          <div className="flex flex-col items-center px-5 py-12 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-800">
              <UserRound
                size={25}
                className="text-slate-500 dark:text-slate-400"
              />
            </div>

            <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">
              No applicants yet
            </h3>

            <p className="mt-1 max-w-sm text-sm text-slate-500 dark:text-slate-400">
              Applications will appear here when candidates apply to your jobs.
            </p>
          </div>
        ) : (
          applicants.map((applicant) => {
            const candidate = applicant.profiles;
            const job = applicant.jobs;
            const status = applicant.status?.toLowerCase() || "pending";

            return (
              <div
                key={applicant.id}
                className="flex flex-col gap-4 px-5 py-5 transition hover:bg-slate-50 dark:hover:bg-slate-800/40 sm:flex-row sm:items-center sm:justify-between sm:px-6"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    {candidate?.avatar_url ? (
                      <img
                        src={candidate.avatar_url}
                        alt={candidate.full_name || "Candidate"}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <UserRound
                        size={21}
                        className="text-slate-500 dark:text-slate-400"
                      />
                    )}
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate font-semibold text-slate-900 dark:text-white">
                      {candidate?.full_name || "Candidate"}
                    </h3>

                    <p className="mt-1 truncate text-sm text-slate-500 dark:text-slate-400">
                      {candidate?.headline || "No professional headline"}
                    </p>

                    <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
                      {candidate?.email && (
                        <span className="flex items-center gap-1.5">
                          <Mail size={13} />
                          {candidate.email}
                        </span>
                      )}

                      <span className="flex items-center gap-1.5">
                        <Clock3 size={13} />
                        {formatDate(applicant.applied_at)}
                      </span>
                    </div>

                    <p className="mt-2 truncate text-sm font-medium text-blue-600 dark:text-blue-400">
                      {job?.title || "Job unavailable"}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
                      statusStyles[status] ||
                      "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {status.replaceAll("_", " ")}
                  </span>

                  <Link
                    to={`/recruiter/applicants/${applicant.id}`}
                    className="text-sm font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400"
                  >
                    Review applicant
                  </Link>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}

export default RecentApplicants;
