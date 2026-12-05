import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  ArrowLeft,
  Building2,
  MapPin,
  CalendarDays,
  BriefcaseBusiness,
  Loader2,
  AlertCircle,
  FileText,
  Eye,
  Download,
} from "lucide-react";

import Container from "../../components/layout/Container";
import {
  getApplicationDetails,
  getApplicationStatusHistory,
  getApplicationResumeUrl,
} from "../../services/applicationService";

function ApplicationDetails() {
  const { id } = useParams();

  const [application, setApplication] = useState(null);
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [isResumeLoading, setIsResumeLoading] = useState(false);
  const [resumeError, setResumeError] = useState("");

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setIsLoading(true);
        setError("");

        const [applicationData, historyData] = await Promise.all([
          getApplicationDetails(id),
          getApplicationStatusHistory(id),
        ]);

        setApplication(applicationData);
        setHistory(historyData);
      } catch (err) {
        console.error("Application details error:", err);
        setError(err.message || "Unable to load application details.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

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
      interview_scheduled: "Interview Scheduled",
      rejected: "Rejected",
      accepted: "Accepted",
      hired: "Hired",
    };

    return statusMap[normalized] || status;
  };

  const handleResumeAction = async (action) => {
    try {
      setIsResumeLoading(true);
      setResumeError("");

      const signedUrl = await getApplicationResumeUrl(id);

      if (action === "view") {
        window.open(signedUrl, "_blank", "noopener,noreferrer");
      } else {
        const link = document.createElement("a");
        link.href = signedUrl;
        link.download = "HireHub-Application-Resume.pdf";
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        document.body.appendChild(link);
        link.click();
        link.remove();
      }
    } catch (error) {
      console.error("Resume action error:", error);
      setResumeError(error.message || "Unable to access resume.");
    } finally {
      setIsResumeLoading(false);
    }
  };

  if (isLoading) {
    return (
      <Container>
        <div className="flex min-h-[400px] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
        </div>
      </Container>
    );
  }

  if (error || !application) {
    return (
      <Container>
        <div className="py-12">
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 dark:border-red-900 dark:bg-red-950/30">
            <AlertCircle className="mb-3 h-8 w-8 text-red-500" />
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Unable to load application
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {error || "Application not found."}
            </p>
            <Link
              to="/candidate/applications"
              className="mt-4 inline-flex text-sm font-semibold text-blue-600 hover:underline"
            >
              Back to Applications
            </Link>
          </div>
        </div>
      </Container>
    );
  }

  const job = application.jobs;

  return (
    <Container>
      <div className="py-8">
        <Link
          to="/candidate/applications"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-blue-600 dark:text-slate-400"
        >
          <ArrowLeft size={18} />
          Back to Applications
        </Link>

        <div className="mt-6">
          <p className="text-sm font-medium text-blue-600">
            Application Details
          </p>

          <h1 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            {job?.title || "Job no longer available"}
          </h1>

          <div className="mt-4 flex flex-wrap gap-4 text-sm text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-2">
              <Building2 size={16} />
              {job?.company_name || "Unknown Company"}
            </span>

            <span className="flex items-center gap-2">
              <MapPin size={16} />
              {job?.location || "Not specified"}
            </span>

            <span className="flex items-center gap-2">
              <BriefcaseBusiness size={16} />
              {job?.job_type || "Not specified"}
            </span>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                Application Information
              </h2>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Current Status
                  </p>
                  <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                    {formatStatus(application.status)}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Applied On
                  </p>
                  <p className="mt-1 flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                    <CalendarDays size={16} />
                    {application.applied_at
                      ? new Date(application.applied_at).toLocaleDateString()
                      : "Not available"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Phone
                  </p>
                  <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                    {application.phone || "Not provided"}
                  </p>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                Cover Letter
              </h2>

              <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-600 dark:text-slate-300">
                {application.cover_letter || "No cover letter was submitted."}
              </p>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                Application Timeline
              </h2>

              {history.length > 0 ? (
                <div className="mt-6 space-y-6">
                  {history.map((item, index) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="h-3 w-3 rounded-full bg-blue-600" />
                        {index !== history.length - 1 && (
                          <div className="mt-2 h-full w-px bg-slate-200 dark:bg-slate-700" />
                        )}
                      </div>

                      <div className="pb-4">
                        <h3 className="font-semibold text-slate-900 dark:text-white">
                          {formatStatus(item.status)}
                        </h3>

                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                          {item.note || "Application status updated"}
                        </p>

                        <p className="mt-2 text-xs text-slate-400">
                          {new Date(item.created_at).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                  No status history is available yet.
                </p>
              )}
            </section>
          </div>

          <aside className="space-y-6">
            {/* Submitted Resume */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-3 dark:bg-blue-950/50">
                  <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>

                <div>
                  <h2 className="font-semibold text-slate-900 dark:text-white">
                    Submitted Resume
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    PDF document
                  </p>
                </div>
              </div>

              {resumeError && (
                <p className="mt-4 text-sm text-red-500">{resumeError}</p>
              )}

              <div className="mt-5 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleResumeAction("view")}
                  disabled={isResumeLoading || !application.resume_url}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-200 px-3 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-blue-900 dark:text-blue-400 dark:hover:bg-blue-950"
                >
                  <Eye size={17} />
                  View
                </button>

                <button
                  type="button"
                  onClick={() => handleResumeAction("download")}
                  disabled={isResumeLoading || !application.resume_url}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Download size={17} />
                  Download
                </button>
              </div>

              {!application.resume_url && (
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  No resume was submitted with this application.
                </p>
              )}

              {isResumeLoading && (
                <p className="mt-3 text-center text-xs text-slate-500 dark:text-slate-400">
                  Preparing your resume...
                </p>
              )}
            </section>

            {/* Additional Links */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
                Additional Links
              </h2>

              <div className="mt-5 space-y-5">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Portfolio
                  </p>

                  {application.portfolio_url ? (
                    <a
                      href={application.portfolio_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block break-all text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
                    >
                      Visit Portfolio
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      Not provided
                    </p>
                  )}
                </div>

                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    GitHub
                  </p>

                  {application.github_url ? (
                    <a
                      href={application.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 block break-all text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
                    >
                      Visit GitHub
                    </a>
                  ) : (
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      Not provided
                    </p>
                  )}
                </div>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </Container>
  );
}

export default ApplicationDetails;
