import { Link } from "react-router-dom";
import { ArrowRight, Clock3, Mail, MapPin, UserRound } from "lucide-react";

const statusStyles = {
  pending:
    "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
  under_review:
    "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
  shortlisted:
    "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400",
  rejected: "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400",
  accepted:
    "bg-purple-100 text-purple-700 dark:bg-purple-500/10 dark:text-purple-400",
};

const formatDate = (date) => {
  if (!date) return "Date unavailable";

  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};

function ApplicantCard({ application }) {
  const candidate = application?.candidate;
  const job = application?.job;
  const status = application?.status || "pending";

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-blue-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/40">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
            {candidate?.avatar_url ? (
              <img
                src={candidate.avatar_url}
                alt={candidate.full_name || "Candidate"}
                className="h-full w-full object-cover"
              />
            ) : (
              <UserRound
                className="text-slate-500 dark:text-slate-400"
                size={25}
              />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <h3 className="truncate text-base font-bold text-slate-900 dark:text-white">
              {candidate?.full_name || "Candidate"}
            </h3>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              {candidate?.headline || "No professional headline"}
            </p>

            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
              {candidate?.email && (
                <span className="flex items-center gap-1.5">
                  <Mail size={14} />
                  {candidate.email}
                </span>
              )}

              {candidate?.location && (
                <span className="flex items-center gap-1.5">
                  <MapPin size={14} />
                  {candidate.location}
                </span>
              )}

              <span className="flex items-center gap-1.5">
                <Clock3 size={14} />
                Applied {formatDate(application?.applied_at)}
              </span>
            </div>

            <div className="mt-4">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                Applied for
              </p>
              <p className="mt-1 truncate text-sm font-semibold text-blue-600 dark:text-blue-400">
                {job?.title || "Job unavailable"}
              </p>
              {job?.company_name && (
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {job.company_name}
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end">
          <span
            className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
              statusStyles[status] ||
              "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            {status.replaceAll("_", " ")}
          </span>

          <Link
            to={`/recruiter/applicants/${application.id}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400"
          >
            Review application
            <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ApplicantCard;
