import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  CheckCircle2,
  Clock3,
  FileText,
  Globe,
  MapPin,
  UploadCloud,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import Container from "../../components/layout/Container";

import { getJobById } from "../../services/jobService";
import { getMyProfile } from "../../services/profileService";
import { applyForJob, uploadResume } from "../../services/applicationService";

function ApplyJob() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState(null);
  const [profile, setProfile] = useState(null);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [formData, setFormData] = useState({
    phone: "",
    portfolioUrl: "",
    githubUrl: "",
    coverLetter: "",
  });

  const [resumeFile, setResumeFile] = useState(null);

  useEffect(() => {
    const loadPageData = async () => {
      try {
        setLoading(true);
        setError("");

        const jobData = await getJobById(id);

        if (!jobData) {
          throw new Error("Job not found.");
        }

        setJob(jobData);

        try {
          const profileData = await getMyProfile();

          if (!profileData) {
            throw new Error("Please log in to apply for this job.");
          }

          setProfile(profileData);

          setFormData((previous) => ({
            ...previous,
            phone: profileData.phone || "",
          }));
        } catch {
          navigate("/login", {
            state: {
              from: `/jobs/${id}/apply`,
            },
          });
        }
      } catch (err) {
        setError(err.message || "Unable to load the application page.");
      } finally {
        setLoading(false);
      }
    };

    loadPageData();
  }, [id, navigate]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleResumeChange = (event) => {
    const file = event.target.files?.[0];

    setError("");
    setResumeFile(null);

    if (!file) return;

    if (file.type !== "application/pdf") {
      setError("Please upload your resume in PDF format.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Your resume must be smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    setResumeFile(file);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.phone.trim()) {
      setError("Please enter your phone number.");
      return;
    }

    if (!resumeFile) {
      setError("Please upload your resume in PDF format.");
      return;
    }

    try {
      setSubmitting(true);

      // Upload resume to Supabase Storage
      const resumeUrl = await uploadResume(resumeFile);

      // Save application in Supabase
      await applyForJob({
        jobId: job.id,
        coverLetter: formData.coverLetter,
        resumeUrl,
        phone: formData.phone,
        portfolioUrl: formData.portfolioUrl,
        githubUrl: formData.githubUrl,
      });

      setSuccess("Your application has been submitted successfully!");
      setResumeFile(null);
    } catch (err) {
      if (err.code === "23505") {
        setError("You have already applied for this job.");
      } else {
        setError(err.message || "Failed to submit your application.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const formatSalary = () => {
    if (!job) return "Not specified";

    if (job.salary_min && job.salary_max) {
      return `PKR ${Number(job.salary_min).toLocaleString()} - ${Number(
        job.salary_max,
      ).toLocaleString()}`;
    }

    if (job.salary_min) {
      return `From PKR ${Number(job.salary_min).toLocaleString()}`;
    }

    if (job.salary_max) {
      return `Up to PKR ${Number(job.salary_max).toLocaleString()}`;
    }

    return "Not specified";
  };

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
      </div>
    );
  }

  if (!job) {
    return (
      <div className="min-h-[70vh] bg-slate-50 px-4 py-20 text-center dark:bg-slate-950">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Job not found
        </h2>

        <Link
          to="/jobs"
          className="mt-5 inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-700"
        >
          <ArrowLeft size={18} />
          Browse Jobs
        </Link>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-slate-50 py-10 dark:bg-slate-950">
      <Container>
        <Link
          to={`/jobs/${job.id}`}
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-600 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
        >
          <ArrowLeft size={18} />
          Back to Job Details
        </Link>

        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
            Job Application
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
            Apply for this position
          </h1>

          <p className="mt-2 text-slate-600 dark:text-slate-400">
            Review the job information and submit your application.
          </p>
        </div>

        <div className="grid items-start gap-7 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Job Details */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <Building2 size={27} />
            </div>

            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              {job.title}
            </h2>

            <p className="mt-2 font-medium text-slate-600 dark:text-slate-400">
              {job.company || job.company_name || "Company"}
            </p>

            <div className="mt-6 space-y-4 border-y border-slate-100 py-6 dark:border-slate-800">
              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                <MapPin size={18} className="shrink-0 text-blue-500" />
                {job.location || "Location not specified"}
              </div>

              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                <BriefcaseBusiness
                  size={18}
                  className="shrink-0 text-blue-500"
                />
                {job.job_type || "Not specified"}
              </div>

              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                <Banknote size={18} className="shrink-0 text-blue-500" />
                {formatSalary()}
              </div>

              <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                <GraduationCapFallback />
                {job.experience_level || "Experience not specified"}
              </div>

              {job.deadline && (
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <CalendarDays size={18} className="shrink-0 text-blue-500" />
                  Application deadline:{" "}
                  {new Date(job.deadline).toLocaleDateString()}
                </div>
              )}

              {job.category && (
                <div className="flex items-center gap-3 text-sm text-slate-600 dark:text-slate-300">
                  <Clock3 size={18} className="shrink-0 text-blue-500" />
                  {job.category}
                </div>
              )}
            </div>

            <div className="mt-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Job Description
              </h3>

              <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-600 dark:text-slate-400">
                {job.description || "No job description available."}
              </p>
            </div>

            {Array.isArray(job.skills) && job.skills.length > 0 && (
              <div className="mt-6">
                <h3 className="mb-3 font-bold text-slate-900 dark:text-white">
                  Required Skills
                </h3>

                <div className="flex flex-wrap gap-2">
                  {job.skills.map((skill, index) => (
                    <span
                      key={`${skill}-${index}`}
                      className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <Link
              to={`/jobs/${job.id}`}
              className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
            >
              View Full Job Details
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Application Form */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
            <div className="mb-7">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Application Form
              </h2>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Complete the following information to apply.
              </p>
            </div>

            {error && (
              <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-500/10 dark:text-red-400">
                {error}
              </div>
            )}

            {success && (
              <div className="mb-5 rounded-xl border border-green-200 bg-green-50 p-4 dark:border-green-900/50 dark:bg-green-500/10">
                <div className="flex items-center gap-2 font-semibold text-green-700 dark:text-green-400">
                  <CheckCircle2 size={19} />
                  Application submitted!
                </div>

                <p className="mt-2 text-sm text-green-700 dark:text-green-400">
                  {success}
                </p>

                <Link
                  to="/candidate/applications"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-green-700 hover:underline dark:text-green-400"
                >
                  View My Applications
                  <ArrowRight size={16} />
                </Link>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Full Name */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Full Name
                </label>

                <input
                  type="text"
                  value={profile?.full_name || ""}
                  disabled
                  className="w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm text-slate-600 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
                />
              </div>

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Email Address
                </label>

                <input
                  type="email"
                  value={profile?.email || ""}
                  disabled
                  className="w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm text-slate-600 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400"
                />
              </div>

              {/* Phone */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Phone Number <span className="text-red-500">*</span>
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter your phone number"
                  required
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              {/* Resume */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Upload Resume (PDF) <span className="text-red-500">*</span>
                </label>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-5 py-7 text-center transition hover:border-blue-500 hover:bg-blue-50/50 dark:border-slate-700 dark:bg-slate-800/50 dark:hover:bg-blue-500/5">
                  <UploadCloud size={30} className="mb-3 text-blue-500" />

                  <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                    {resumeFile
                      ? resumeFile.name
                      : "Click to upload your resume"}
                  </span>

                  <span className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    PDF format only · Maximum size 5 MB
                  </span>

                  <input
                    type="file"
                    accept=".pdf,application/pdf"
                    onChange={handleResumeChange}
                    className="hidden"
                  />
                </label>

                {resumeFile && (
                  <div className="mt-3 flex items-center gap-2 text-sm text-green-600 dark:text-green-400">
                    <FileText size={17} />
                    Resume selected successfully
                  </div>
                )}
              </div>

              {/* Portfolio */}
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                  <Globe size={16} />
                  Portfolio Website
                </label>

                <input
                  type="url"
                  name="portfolioUrl"
                  value={formData.portfolioUrl}
                  onChange={handleChange}
                  placeholder="https://yourportfolio.com"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              {/* GitHub */}
              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                  <FaGithub size={32} /> GitHub Profile
                </label>

                <input
                  type="url"
                  name="githubUrl"
                  value={formData.githubUrl}
                  onChange={handleChange}
                  placeholder="https://github.com/username"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              {/* Cover Letter */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                  Cover Letter
                </label>

                <textarea
                  name="coverLetter"
                  value={formData.coverLetter}
                  onChange={handleChange}
                  rows={6}
                  placeholder="Tell the employer why you are a good fit for this position..."
                  className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={submitting || !!success}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitting ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Submitting Application...
                  </>
                ) : success ? (
                  <>
                    <CheckCircle2 size={19} />
                    Application Submitted
                  </>
                ) : (
                  <>
                    Submit Application
                    <ArrowRight size={19} />
                  </>
                )}
              </button>

              <p className="text-center text-xs text-slate-500 dark:text-slate-400">
                Please review your information before submitting.
              </p>
            </form>
          </div>
        </div>
      </Container>
    </section>
  );
}

function GraduationCapFallback() {
  return <BriefcaseBusiness size={18} className="shrink-0 text-blue-500" />;
}

export default ApplyJob;
