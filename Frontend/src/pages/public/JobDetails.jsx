import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { applyForJob } from "../../services/applicationService";

import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  MapPin,
  Clock3,
  Banknote,
  Building2,
  CalendarDays,
  Bookmark,
  CheckCircle2,
  Globe,
  Users,
  GraduationCap,
  Share2,
} from "lucide-react";

import Container from "../../components/layout/Container";
import { getJobById, getAllJobs } from "../../services/jobService";
import { useSavedJobs } from "../../context/SavedJobsContext";

// Format Supabase job data for the existing UI
const formatJob = (job) => {
  const company = job.company_name || "Company";

  const salary =
    job.salary_min && job.salary_max
      ? `${job.salary_currency || "PKR"} ${Number(
          job.salary_min,
        ).toLocaleString()} - ${Number(job.salary_max).toLocaleString()}`
      : job.salary_min
        ? `${job.salary_currency || "PKR"} ${Number(
            job.salary_min,
          ).toLocaleString()}+`
        : "Salary not specified";

  return {
    ...job,
    title: job.title || "Untitled Job",
    company,
    initials: company
      .split(" ")
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase(),
    location: job.location || "Location not specified",
    type: job.job_type || "Full-time",
    salary,
    category: job.category || "Other",
    experience: job.experience_level || "Not specified",
    posted: job.created_at
      ? new Date(job.created_at).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        })
      : "Recently posted",
    deadline: job.application_deadline
      ? new Date(job.application_deadline).toLocaleDateString("en-US", {
          month: "long",
          day: "numeric",
          year: "numeric",
        })
      : "Not specified",
    skills: Array.isArray(job.skills) ? job.skills : [],
    responsibilities: [],
    qualifications: [],
    about: "",
    website: "",
    employees: "",
  };
};

function JobDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [applying, setApplying] = useState(false);
  const [applicationMessage, setApplicationMessage] = useState("");

  const [job, setJob] = useState(null);
  const [relatedJobs, setRelatedJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const { toggleSavedJob, isJobSaved } = useSavedJobs();

  // Fetch selected job and related jobs from Supabase
  useEffect(() => {
    let isMounted = true;

    const loadJob = async () => {
      try {
        setLoading(true);
        setError("");

        const [jobData, allJobs] = await Promise.all([
          getJobById(id),
          getAllJobs(),
        ]);

        if (!isMounted) return;

        setJob(formatJob(jobData));

        const related = allJobs
          .filter((item) => item.id !== jobData.id)
          .slice(0, 2)
          .map(formatJob);

        setRelatedJobs(related);
      } catch (err) {
        console.error("Error loading job details:", err);

        if (isMounted) {
          setError(err.message || "Unable to load job details.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    if (id) {
      loadJob();
    } else {
      setLoading(false);
    }

    return () => {
      isMounted = false;
    };
  }, [id]);

  const isSaved = job ? isJobSaved(job.id) : false;

  // Save or remove job using Supabase
  const handleSaveJob = async () => {
    if (!job) return;

    try {
      await toggleSavedJob(job);
    } catch (err) {
      console.error("Error saving job:", err);
    }
  };

  // Apply for the current job

  const handleApplyJob = async () => {
    if (!job || applying) return;

    try {
      setApplying(true);
      setApplicationMessage("");

      await applyForJob({
        jobId: job.id,
        coverLetter: "",
      });

      setApplicationMessage(
        "Your application has been submitted successfully!",
      );
    } catch (error) {
      console.error("Application error:", error);

      if (error.message?.includes("User is not authenticated")) {
        navigate("/login", {
          state: { from: `/jobs/${job.id}` },
        });
        return;
      }

      if (error.code === "23505") {
        setApplicationMessage("You have already applied for this job.");
        return;
      }

      setApplicationMessage(
        error.message || "Unable to submit your application. Please try again.",
      );
    } finally {
      setApplying(false);
    }
  };

  // Share job
  const handleShareJob = async () => {
    if (!job) return;

    try {
      if (navigator.share) {
        await navigator.share({
          title: job.title,
          text: `Check out this job at ${job.company}`,
          url: window.location.href,
        });
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
        alert("Job link copied to clipboard!");
      } else {
        alert("Sharing is not supported in this browser.");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Unable to share job:", error);
      }
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center bg-slate-50 px-5 dark:bg-slate-950">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600 dark:border-slate-700 dark:border-t-blue-400" />

          <p className="mt-4 text-sm font-medium text-slate-600 dark:text-slate-400">
            Loading job details...
          </p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center bg-slate-50 px-5 dark:bg-slate-950">
        <div className="text-center">
          <BriefcaseBusiness
            size={45}
            className="mx-auto mb-5 text-slate-400"
          />

          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Unable to Load Job
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            {error}
          </p>

          <Link
            to="/jobs"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <ArrowLeft size={17} />
            Back to Jobs
          </Link>
        </div>
      </div>
    );
  }

  // Job not found
  if (!job) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center bg-slate-50 px-5 transition-colors dark:bg-slate-950">
        <div className="text-center">
          <BriefcaseBusiness
            size={45}
            className="mx-auto mb-5 text-slate-400"
          />

          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Job Not Found
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            This job may have been removed or is no longer available.
          </p>

          <Link
            to="/jobs"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <ArrowLeft size={17} />
            Back to Jobs
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 transition-colors duration-300 dark:bg-slate-950">
      <Container>
        {/* Back Navigation */}
        <Link
          to="/jobs"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
        >
          <ArrowLeft size={17} />
          Back to Jobs
        </Link>

        {/* Job Header */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-start">
            <div className="flex flex-col gap-5 sm:flex-row">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-xl font-extrabold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                {job.initials}
              </div>

              <div>
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
                    {job.category}
                  </span>

                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                    Actively Hiring
                  </span>
                </div>

                <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                  {job.title}
                </h1>

                <p className="mt-2 flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                  <Building2 size={17} />
                  {job.company}
                </p>

                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-2">
                    <MapPin size={16} />
                    {job.location}
                  </span>

                  <span className="flex items-center gap-2">
                    <BriefcaseBusiness size={16} />
                    {job.type}
                  </span>

                  <span className="flex items-center gap-2">
                    <Clock3 size={16} />
                    {job.posted}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleSaveJob}
                className={`flex h-12 w-12 items-center justify-center rounded-xl border transition ${
                  isSaved
                    ? "border-blue-200 bg-blue-50 text-blue-600 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-400"
                    : "border-slate-200 text-slate-500 hover:border-blue-200 hover:text-blue-600 dark:border-slate-700 dark:text-slate-400 dark:hover:text-blue-400"
                }`}
                aria-label={isSaved ? "Unsave job" : "Save job"}
                title={isSaved ? "Unsave job" : "Save job"}
              >
                <Bookmark size={20} fill={isSaved ? "currentColor" : "none"} />
              </button>

              <button
                type="button"
                onClick={handleShareJob}
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-blue-200 hover:text-blue-600 dark:border-slate-700 dark:text-slate-400 dark:hover:text-blue-400"
                aria-label="Share job"
                title="Share job"
              >
                <Share2 size={19} />
              </button>

              <button
                type="button"
                onClick={handleApplyJob}
                disabled={applying}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {applying ? "Applying..." : "Apply Now"}
                {!applying && <ArrowRight size={17} />}
              </button>
            </div>
          </div>

          {/* Job Highlights */}
          <div className="mt-8 grid gap-4 border-t border-slate-100 pt-7 dark:border-slate-800 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                <Banknote size={19} />
              </div>

              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Salary Range
                </p>
                <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                  {job.salary}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                <GraduationCap size={19} />
              </div>

              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Experience
                </p>
                <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                  {job.experience}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                <CalendarDays size={19} />
              </div>

              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Posted
                </p>
                <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                  {job.posted}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                <Clock3 size={19} />
              </div>

              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Apply Before
                </p>
                <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                  {job.deadline}
                </p>
              </div>
            </div>

            {applicationMessage && (
              <div
                className={`mt-6 rounded-xl border p-4 text-sm font-medium ${
                  applicationMessage.includes("successfully")
                    ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-emerald-400"
                    : "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-400"
                }`}
              >
                {applicationMessage}
              </div>
            )}
          </div>
        </section>

        {/* Main Content */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_340px]">
          <div className="space-y-7">
            {/* Job Description */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Job Description
              </h2>

              <p className="mt-4 text-sm leading-8 text-slate-600 dark:text-slate-400">
                {job.description}
              </p>
            </section>

            {/* Responsibilities */}
            {job.responsibilities.length > 0 && (
              <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Key Responsibilities
                </h2>

                <ul className="mt-5 space-y-4">
                  {job.responsibilities.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm leading-7 text-slate-600 dark:text-slate-400"
                    >
                      <CheckCircle2
                        size={18}
                        className="mt-1 shrink-0 text-blue-600 dark:text-blue-400"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Qualifications */}
            {job.qualifications.length > 0 && (
              <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Requirements & Qualifications
                </h2>

                <ul className="mt-5 space-y-4">
                  {job.qualifications.map((item, index) => (
                    <li
                      key={index}
                      className="flex items-start gap-3 text-sm leading-7 text-slate-600 dark:text-slate-400"
                    >
                      <CheckCircle2
                        size={18}
                        className="mt-1 shrink-0 text-blue-600 dark:text-blue-400"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {/* Skills */}
            {job.skills.length > 0 && (
              <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  Required Skills
                </h2>

                <div className="mt-5 flex flex-wrap gap-2">
                  {job.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {/* Company Information */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                About the Company
              </h2>

              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 font-bold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  {job.initials}
                </div>

                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    {job.company}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {job.employees || "Company details not provided"}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-8 text-slate-600 dark:text-slate-400">
                {job.about || "Company information has not been provided yet."}
              </p>

              {(job.website || job.employees) && (
                <div className="mt-5 flex flex-wrap gap-5 border-t border-slate-100 pt-5 dark:border-slate-800">
                  {job.website && (
                    <a
                      href={job.website}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400"
                    >
                      <Globe size={16} />
                      Company Website
                    </a>
                  )}

                  {job.employees && (
                    <span className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                      <Users size={16} />
                      {job.employees}
                    </span>
                  )}
                </div>
              )}
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-28">
            {/* Job Overview */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Job Overview
              </h2>
              <div className="mt-6 space-y-5">
                {[
                  {
                    icon: BriefcaseBusiness,
                    label: "Job Type",
                    value: job.type,
                  },
                  {
                    icon: MapPin,
                    label: "Location",
                    value: job.location,
                  },
                  {
                    icon: Banknote,
                    label: "Salary",
                    value: job.salary,
                  },
                  {
                    icon: GraduationCap,
                    label: "Experience",
                    value: job.experience,
                  },
                  {
                    icon: CalendarDays,
                    label: "Deadline",
                    value: job.deadline,
                  },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3">
                    <Icon
                      size={18}
                      className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400"
                    />

                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {label}
                      </p>

                      <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                        {value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={handleApplyJob}
                disabled={applying}
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {applying ? "Applying..." : "Apply for This Job"}
                {!applying && <ArrowRight size={17} />}
              </button>
              <p className="mt-4 text-center text-xs leading-5 text-slate-400">
                Make sure your resume is updated before applying.
              </p>
            </section>

            {/* Related Jobs */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Related Jobs
              </h2>

              <div className="mt-5 space-y-5">
                {relatedJobs.length > 0 ? (
                  relatedJobs.map((item) => (
                    <div
                      key={item.id}
                      className="border-b border-slate-100 pb-5 last:border-0 last:pb-0 dark:border-slate-800"
                    >
                      <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                        {item.company}
                      </p>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                          {item.salary}
                        </span>

                        <Link
                          to={`/jobs/${item.id}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                        >
                          View
                          <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    No related jobs available.
                  </p>
                )}
              </div>

              <Link
                to="/jobs"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
              >
                Explore All Jobs
                <ArrowRight size={16} />
              </Link>
            </section>
          </aside>
        </div>
      </Container>
    </div>
  );
}

export default JobDetails;
