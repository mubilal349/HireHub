import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  AlertCircle,
  CalendarDays,
  Building2,
  MapPin,
  BriefcaseBusiness,
  Mail,
  Phone,
  UserRound,
  GraduationCap,
  Briefcase,
  FileText,
  Eye,
  Download,
  Globe,
  Loader2,
  RefreshCw,
  Clock3,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

import Container from "../../components/layout/Container";

import {
  getRecruiterApplicationDetails,
  getRecruiterApplicationResumeUrl,
  getRecruiterApplicationStatusHistory,
  updateRecruiterApplicationStatus,
} from "../../services/recruiterApplicationService";

const APPLICATION_STATUSES = [
  "pending",
  "under_review",
  "shortlisted",
  "rejected",
  "accepted",
];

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

const formatStatus = (status) => {
  if (!status) return "Pending";

  const normalized = status.toLowerCase().replace(/[\s-]+/g, "_");

  const labels = {
    pending: "Pending",
    under_review: "Under Review",
    shortlisted: "Shortlisted",
    rejected: "Rejected",
    accepted: "Accepted",
  };

  return labels[normalized] || status;
};

const formatDate = (date) => {
  if (!date) return "Not available";

  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
};

const formatDateTime = (date) => {
  if (!date) return "Date unavailable";

  return new Date(date).toLocaleString("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

const formatExperience = (experience) => {
  if (!experience) return [];

  if (Array.isArray(experience)) {
    return experience
      .map((item) => {
        if (typeof item === "string") return item;

        if (typeof item !== "object" || !item) return "";

        return [
          item.position || item.title || item.role,
          item.company,
          item.duration,
          item.description,
        ]
          .filter(Boolean)
          .join(" • ");
      })
      .filter(Boolean);
  }

  if (typeof experience === "object") {
    const formatted = [
      experience.position || experience.title || experience.role,
      experience.company,
      experience.duration,
      experience.description,
    ]
      .filter(Boolean)
      .join(" • ");

    return formatted ? [formatted] : [];
  }

  return [String(experience)];
};

function ApplicantDetails() {
  const { applicationId } = useParams();

  const [application, setApplication] = useState(null);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [resumeLoading, setResumeLoading] = useState(false);
  const [resumeError, setResumeError] = useState("");

  // Application status management
  const [selectedStatus, setSelectedStatus] = useState("pending");
  const [statusNote, setStatusNote] = useState("");
  const [statusLoading, setStatusLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusError, setStatusError] = useState("");

  // Fetch application details and history
  useEffect(() => {
    let active = true;

    const fetchDetails = async () => {
      try {
        setLoading(true);
        setError("");

        const [applicationData, historyData] = await Promise.all([
          getRecruiterApplicationDetails(applicationId),
          getRecruiterApplicationStatusHistory(applicationId),
        ]);

        if (!active) return;

        setApplication(applicationData);
        setHistory(historyData || []);
        setSelectedStatus(applicationData.status || "pending");
      } catch (err) {
        console.error("Applicant details error:", err);

        if (active) {
          setError(err.message || "Unable to load applicant details.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchDetails();

    return () => {
      active = false;
    };
  }, [applicationId]);

  // Update application status
  const handleStatusUpdate = async (e) => {
    e.preventDefault();

    if (!application) return;

    if (!APPLICATION_STATUSES.includes(selectedStatus)) {
      setStatusError("Please select a valid application status.");
      setStatusMessage("");
      return;
    }

    if (selectedStatus === application.status) {
      setStatusError("Please select a different application status.");
      setStatusMessage("");
      return;
    }

    try {
      setStatusLoading(true);
      setStatusError("");
      setStatusMessage("");

      await updateRecruiterApplicationStatus(
        applicationId,
        selectedStatus,
        statusNote,
      );

      const [updatedApplication, updatedHistory] = await Promise.all([
        getRecruiterApplicationDetails(applicationId),
        getRecruiterApplicationStatusHistory(applicationId),
      ]);

      setApplication(updatedApplication);
      setHistory(updatedHistory || []);
      setSelectedStatus(updatedApplication.status || "pending");
      setStatusNote("");

      setStatusMessage("Application status updated successfully.");
    } catch (err) {
      console.error("Status update error:", err);

      setStatusError(err.message || "Unable to update application status.");
    } finally {
      setStatusLoading(false);
    }
  };

  // View or download private candidate resume
  const handleResumeAction = async (action) => {
    try {
      setResumeLoading(true);
      setResumeError("");

      const signedUrl = await getRecruiterApplicationResumeUrl(applicationId);

      if (action === "view") {
        const openedWindow = window.open(
          signedUrl,
          "_blank",
          "noopener,noreferrer",
        );

        if (!openedWindow) {
          setResumeError(
            "Your browser blocked the resume window. Please allow pop-ups and try again.",
          );
        }
      } else {
        const link = document.createElement("a");

        link.href = signedUrl;
        link.download = "HireHub-Candidate-Resume.pdf";
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        document.body.appendChild(link);
        link.click();
        link.remove();
      }
    } catch (err) {
      console.error("Resume access error:", err);

      setResumeError(err.message || "Unable to access candidate resume.");
    } finally {
      setResumeLoading(false);
    }
  };

  if (loading) {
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
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 dark:border-red-500/20 dark:bg-red-500/5">
            <AlertCircle className="mb-3 h-8 w-8 text-red-500" />

            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Unable to load applicant
            </h2>

            <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
              {error || "Application not found."}
            </p>

            <Link
              to="/recruiter/applications"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              <ArrowLeft size={16} />
              Back to Applications
            </Link>
          </div>
        </div>
      </Container>
    );
  }

  const candidate = application.candidate || {};
  const job = application.job || {};

  const skills = Array.isArray(candidate.skills)
    ? candidate.skills
    : typeof candidate.skills === "string"
      ? candidate.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean)
      : [];

  const experienceItems = formatExperience(candidate.experience);
  const status = application.status || "pending";

  return (
    <Container>
      <div className="space-y-7 py-8">
        <Link
          to="/recruiter/applications"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
        >
          <ArrowLeft size={18} />
          Back to Applications
        </Link>

        {/* Page heading */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
              Applicant Review
            </p>

            <h1 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              {candidate.full_name || "Candidate Details"}
            </h1>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Review candidate information and submitted application.
            </p>
          </div>

          <span
            className={`inline-flex w-fit items-center rounded-full px-4 py-2 text-sm font-semibold ${
              statusStyles[status] ||
              "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            {formatStatus(status)}
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main content */}
          <div className="space-y-6 lg:col-span-2">
            {/* Candidate profile */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
                  {candidate.avatar_url ? (
                    <img
                      src={candidate.avatar_url}
                      alt={candidate.full_name || "Candidate"}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <UserRound
                      size={34}
                      className="text-slate-500 dark:text-slate-400"
                    />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                    {candidate.full_name || "Candidate"}
                  </h2>

                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {candidate.headline || "No professional headline provided"}
                  </p>

                  {candidate.location && (
                    <p className="mt-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                      <MapPin size={15} />
                      {candidate.location}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-6 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2 dark:border-slate-800">
                <div className="flex items-start gap-3">
                  <Mail size={18} className="mt-0.5 text-slate-400" />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Email
                    </p>
                    <p className="mt-1 break-all text-sm font-medium text-slate-900 dark:text-white">
                      {candidate.email || "Not provided"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone size={18} className="mt-0.5 text-slate-400" />
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Phone
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-900 dark:text-white">
                      {application.phone || candidate.phone || "Not provided"}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Application information */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Application Information
              </h2>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Applied For
                  </p>
                  <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                    {job.title || "Job unavailable"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Company
                  </p>
                  <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                    {job.company_name || "Not available"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Current Status
                  </p>
                  <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                    {formatStatus(status)}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Application Date
                  </p>
                  <p className="mt-1 flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                    <CalendarDays size={16} />
                    {formatDate(application.applied_at)}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Job Location
                  </p>
                  <p className="mt-1 flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                    <MapPin size={16} />
                    {job.location || "Not specified"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Employment Type
                  </p>
                  <p className="mt-1 flex items-center gap-2 font-semibold text-slate-900 dark:text-white">
                    <BriefcaseBusiness size={16} />
                    {job.job_type || "Not specified"}
                  </p>
                </div>
              </div>
            </section>

            {/* Cover letter */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <FileText
                  className="text-blue-600 dark:text-blue-400"
                  size={21}
                />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Cover Letter
                </h2>
              </div>

              <p className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-600 dark:text-slate-300">
                {application.cover_letter ||
                  "No cover letter was submitted with this application."}
              </p>
            </section>

            {/* Education */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <GraduationCap
                  size={21}
                  className="text-blue-600 dark:text-blue-400"
                />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Education
                </h2>
              </div>

              <div className="mt-5 space-y-3">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Qualification
                  </p>
                  <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                    {candidate.education || "Not provided"}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Institution
                  </p>
                  <p className="mt-1 font-semibold text-slate-900 dark:text-white">
                    {candidate.institution || "Not provided"}
                  </p>
                </div>
              </div>
            </section>

            {/* Experience */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <Briefcase
                  size={21}
                  className="text-blue-600 dark:text-blue-400"
                />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Experience
                </h2>
              </div>

              {experienceItems.length > 0 ? (
                <div className="mt-5 space-y-4">
                  {experienceItems.map((item, index) => (
                    <div
                      key={index}
                      className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60"
                    >
                      <p className="text-sm leading-6 text-slate-700 dark:text-slate-300">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                  No experience information provided.
                </p>
              )}
            </section>

            {/* Skills */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Skills
              </h2>

              {skills.length > 0 ? (
                <div className="mt-4 flex flex-wrap gap-2">
                  {skills.map((skill, index) => (
                    <span
                      key={`${skill}-${index}`}
                      className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700 dark:bg-blue-500/10 dark:text-blue-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
                  No skills provided.
                </p>
              )}
            </section>

            {/* Application timeline */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <Clock3
                  size={21}
                  className="text-blue-600 dark:text-blue-400"
                />
                <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                  Application Timeline
                </h2>
              </div>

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

                      <div className="pb-3">
                        <h3 className="font-semibold text-slate-900 dark:text-white">
                          {formatStatus(item.status)}
                        </h3>

                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                          {item.note || "Application status updated"}
                        </p>

                        <p className="mt-2 text-xs text-slate-400">
                          {formatDateTime(item.created_at)}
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

          {/* Sidebar */}
          <aside className="space-y-6">
            {/* Application Status Management */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-3 dark:bg-blue-500/10">
                  <RefreshCw
                    size={22}
                    className="text-blue-600 dark:text-blue-400"
                  />
                </div>

                <div>
                  <h2 className="font-bold text-slate-900 dark:text-white">
                    Update Application
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Manage candidate application status
                  </p>
                </div>
              </div>

              <form onSubmit={handleStatusUpdate} className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="application-status"
                    className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    Application Status
                  </label>

                  <select
                    id="application-status"
                    value={selectedStatus}
                    onChange={(e) => {
                      setSelectedStatus(e.target.value);
                      setStatusError("");
                      setStatusMessage("");
                    }}
                    disabled={statusLoading}
                    className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  >
                    <option value="pending">Pending</option>
                    <option value="under_review">Under Review</option>
                    <option value="shortlisted">Shortlisted</option>
                    <option value="rejected">Rejected</option>
                    <option value="accepted">Accepted</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="status-note"
                    className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
                  >
                    Internal Note
                    <span className="ml-1 text-xs font-normal text-slate-400">
                      (Optional)
                    </span>
                  </label>

                  <textarea
                    id="status-note"
                    rows={3}
                    value={statusNote}
                    onChange={(e) => setStatusNote(e.target.value)}
                    disabled={statusLoading}
                    maxLength={1000}
                    placeholder="Add a note about this status update..."
                    className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 disabled:opacity-60 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  />

                  <p className="mt-1 text-right text-xs text-slate-400">
                    {statusNote.length}/1000
                  </p>
                </div>

                {statusError && (
                  <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400">
                    {statusError}
                  </div>
                )}

                {statusMessage && (
                  <div className="rounded-lg bg-emerald-50 p-3 text-sm text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                    {statusMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={
                    statusLoading || selectedStatus === application.status
                  }
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {statusLoading ? (
                    <>
                      <Loader2 size={17} className="animate-spin" />
                      Updating...
                    </>
                  ) : (
                    <>
                      <RefreshCw size={16} />
                      Save Status
                    </>
                  )}
                </button>
              </form>
            </section>

            {/* Resume */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-3 dark:bg-blue-500/10">
                  <FileText
                    size={24}
                    className="text-blue-600 dark:text-blue-400"
                  />
                </div>

                <div>
                  <h2 className="font-bold text-slate-900 dark:text-white">
                    Candidate Resume
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Private PDF document
                  </p>
                </div>
              </div>

              {resumeError && (
                <div className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400">
                  {resumeError}
                </div>
              )}

              <div className="mt-5 grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => handleResumeAction("view")}
                  disabled={resumeLoading || !application.resume_url}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-blue-200 px-3 py-2.5 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-blue-900 dark:text-blue-400 dark:hover:bg-blue-500/10"
                >
                  <Eye size={16} />
                  View
                </button>

                <button
                  type="button"
                  onClick={() => handleResumeAction("download")}
                  disabled={resumeLoading || !application.resume_url}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <Download size={16} />
                  Download
                </button>
              </div>

              {resumeLoading && (
                <p className="mt-3 flex items-center justify-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <RefreshCw size={13} className="animate-spin" />
                  Preparing resume...
                </p>
              )}

              {!application.resume_url && (
                <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
                  No resume was submitted with this application.
                </p>
              )}
            </section>

            {/* Additional links */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Additional Links
              </h2>

              <div className="mt-5 space-y-5">
                <div>
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                    <Globe size={16} />
                    Portfolio
                  </div>

                  {application.portfolio_url ? (
                    <a
                      href={application.portfolio_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 block break-all text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
                    >
                      Visit Portfolio
                    </a>
                  ) : (
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                      Not provided
                    </p>
                  )}
                </div>

                <div>
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                    <FaGithub size={16} />
                    GitHub
                  </div>

                  {application.github_url ? (
                    <a
                      href={application.github_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 block break-all text-sm font-semibold text-blue-600 hover:underline dark:text-blue-400"
                    >
                      Visit GitHub Profile
                    </a>
                  ) : (
                    <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                      Not provided
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* Job summary */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Job Summary
              </h2>

              <div className="mt-4 space-y-4">
                <div className="flex items-start gap-3">
                  <Building2 size={17} className="mt-0.5 text-slate-400" />
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Company
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-900 dark:text-white">
                      {job.company_name || "Not available"}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin size={17} className="mt-0.5 text-slate-400" />
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Location
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-900 dark:text-white">
                      {job.location || "Not specified"}
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </div>
    </Container>
  );
}

export default ApplicantDetails;
