import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getAllJobs } from "../../services/jobService";
import {
  getMyApplications,
  getMyApplicationCount,
  getMyShortlistedCount,
} from "../../services/applicationService";
import { getMyProfile } from "../../services/profileService";
import { useSavedJobs } from "../../context/SavedJobsContext";

import {
  ArrowUpRight,
  BriefcaseBusiness,
  Bookmark,
  FileText,
  UserRound,
  MapPin,
  Clock3,
  Building2,
  ChevronRight,
  Plus,
  Sparkles,
  CheckCircle2,
} from "lucide-react";

// Format dates consistently
const formatDate = (date) => {
  if (!date) return "Date unavailable";

  return new Date(date).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
};

// Generate application status styling
const getStatusStyle = (status) => {
  const normalizedStatus = status?.toLowerCase().replace(/[\s-]+/g, "_");

  const styles = {
    shortlisted:
      "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400",
    accepted:
      "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400",
    rejected: "bg-red-100 text-red-700 dark:bg-red-500/10 dark:text-red-400",
    pending: "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
    under_review:
      "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400",
    reviewing:
      "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400",
  };

  return (
    styles[normalizedStatus] ||
    "bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300"
  );
};

// Make database status values readable
const formatStatus = (status) => {
  if (!status) return "Pending";

  return status
    .replace(/[_-]/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());
};

// Calculate profile completion using actual profile data
const calculateProfileCompletion = (profile) => {
  if (!profile) return 0;

  const fields = [
    profile.full_name,
    profile.email,
    profile.phone,
    profile.headline,
    profile.bio,
    profile.skills,
    profile.resume_url,
    profile.location,
    profile.education,
    profile.institution,
    profile.experience,
  ];

  const completedFields = fields.filter((value) => {
    if (Array.isArray(value)) return value.length > 0;

    if (typeof value === "string") return value.trim().length > 0;

    return Boolean(value);
  }).length;

  return Math.round((completedFields / fields.length) * 100);
};

// Normalize candidate and job skills
const normalizeSkills = (skills) => {
  if (!skills) return [];

  const skillList = Array.isArray(skills)
    ? skills
    : typeof skills === "string"
      ? skills.split(",")
      : [];

  return skillList
    .map((skill) => String(skill).trim().toLowerCase())
    .filter(Boolean);
};

// Generate skill-based job recommendations
const getRecommendedJobs = (jobs, applications, profile) => {
  const appliedJobIds = new Set(
    applications.map((application) => application.job_id),
  );

  const candidateSkills = normalizeSkills(profile?.skills);

  return jobs
    .filter((job) => !appliedJobIds.has(job.id))
    .map((job) => {
      const jobSkills = normalizeSkills(job.skills);

      const searchableContent = [job.title, job.category, job.description]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchingSkills = candidateSkills.filter(
        (skill) =>
          jobSkills.includes(skill) || searchableContent.includes(skill),
      );

      return {
        ...job,
        matchScore: matchingSkills.length,
      };
    })
    .sort((a, b) => {
      if (b.matchScore !== a.matchScore) {
        return b.matchScore - a.matchScore;
      }

      return (
        new Date(b.created_at || 0).getTime() -
        new Date(a.created_at || 0).getTime()
      );
    })
    .slice(0, 3);
};

function CandidateDashboard() {
  const {
    savedJobs,
    loading: savedJobsLoading,
    toggleSavedJob,
    isJobSaved,
  } = useSavedJobs();

  const [profile, setProfile] = useState(null);
  const [applications, setApplications] = useState([]);
  const [recommendedJobs, setRecommendedJobs] = useState([]);

  const [appliedCount, setAppliedCount] = useState(0);
  const [shortlistedCount, setShortlistedCount] = useState(0);

  const [dashboardLoading, setDashboardLoading] = useState(true);
  const [jobsLoading, setJobsLoading] = useState(true);

  const profileCompletion = calculateProfileCompletion(profile);

  useEffect(() => {
    let isMounted = true;

    const loadDashboard = async () => {
      setDashboardLoading(true);
      setJobsLoading(true);

      try {
        const results = await Promise.allSettled([
          getMyApplications(),
          getMyApplicationCount(),
          getMyShortlistedCount(),
          getMyProfile(),
          getAllJobs(),
        ]);

        if (!isMounted) return;

        const [
          applicationsResult,
          appliedCountResult,
          shortlistedResult,
          profileResult,
          jobsResult,
        ] = results;

        // Applications
        let candidateApplications = [];

        if (applicationsResult.status === "fulfilled") {
          candidateApplications = applicationsResult.value || [];

          setApplications(candidateApplications);
        } else {
          console.error("Applications Error:", applicationsResult.reason);
          setApplications([]);
        }

        // Applied jobs count
        if (appliedCountResult.status === "fulfilled") {
          setAppliedCount(appliedCountResult.value ?? 0);
        } else {
          console.error("Applied Jobs Count Error:", appliedCountResult.reason);

          setAppliedCount(candidateApplications.length);
        }

        // Shortlisted count
        if (shortlistedResult.status === "fulfilled") {
          setShortlistedCount(shortlistedResult.value ?? 0);
        } else {
          console.error("Shortlisted Count Error:", shortlistedResult.reason);

          setShortlistedCount(
            candidateApplications.filter(
              (application) =>
                application.status?.toLowerCase() === "shortlisted",
            ).length,
          );
        }

        // Candidate profile
        let candidateProfile = null;

        if (profileResult.status === "fulfilled") {
          const profileData = profileResult.value;

          candidateProfile = profileData?.profile ?? profileData;

          setProfile(candidateProfile);
        } else {
          console.error("Profile Error:", profileResult.reason);
          setProfile(null);
        }

        // Available jobs and recommendations
        if (jobsResult.status === "fulfilled") {
          const jobs = jobsResult.value || [];

          const recommendations = getRecommendedJobs(
            jobs,
            candidateApplications,
            candidateProfile,
          );

          setRecommendedJobs(recommendations);
        } else {
          console.error("Jobs Error:", jobsResult.reason);
          setRecommendedJobs([]);
        }
      } catch (error) {
        console.error("Dashboard Error:", error.message);
      } finally {
        if (isMounted) {
          setDashboardLoading(false);
          setJobsLoading(false);
        }
      }
    };

    loadDashboard();

    return () => {
      isMounted = false;
    };
  }, []);

  // Save or remove recommended jobs
  const handleToggleSavedJob = async (job) => {
    try {
      await toggleSavedJob(job);
    } catch (error) {
      console.error("Unable to update saved job:", error.message);
    }
  };

  const stats = [
    {
      title: "Applied Jobs",
      value: dashboardLoading ? "..." : appliedCount,
      description: "Jobs you've applied to",
      icon: FileText,
      path: "/candidate/applications",
      color: "bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
    },
    {
      title: "Shortlisted",
      value: dashboardLoading ? "..." : shortlistedCount,
      description: "Applications shortlisted",
      icon: CheckCircle2,
      path: "/candidate/applications",
      color:
        "bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400",
    },
    {
      title: "Saved Jobs",
      value: savedJobsLoading ? "..." : savedJobs.length,
      description: "Jobs saved for later",
      icon: Bookmark,
      path: "/candidate/saved-jobs",
      color:
        "bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
    },
  ];

  const candidateName = profile?.full_name?.trim()?.split(" ")[0] || "there";

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-medium text-blue-600 dark:text-blue-400">
            Candidate Overview
          </p>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Welcome back, {candidateName}!
          </h1>

          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Here's what's happening with your job search today.
          </p>
        </div>

        <Link
          to="/jobs"
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          <Plus size={18} />
          Find Jobs
        </Link>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Link
              key={stat.title}
              to={stat.path}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/40"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.color}`}
                >
                  <Icon size={21} />
                </div>

                <ArrowUpRight
                  size={19}
                  className="text-slate-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                />
              </div>

              <p className="mt-5 text-sm text-slate-500 dark:text-slate-400">
                {stat.title}
              </p>

              <h2 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                {stat.value}
              </h2>

              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {stat.description}
              </p>
            </Link>
          );
        })}
      </section>

      {/* Profile Completion */}
      <section className="rounded-2xl border border-blue-100 bg-blue-50 p-5 dark:border-blue-500/20 dark:bg-blue-500/5 sm:p-6">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div className="flex gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <UserRound size={23} />
            </div>

            <div>
              <h2 className="font-semibold text-slate-900 dark:text-white">
                Complete your profile
              </h2>

              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                A complete profile helps recruiters discover your skills.
              </p>
            </div>
          </div>

          <Link
            to="/candidate/profile"
            className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
          >
            {profileCompletion === 100 ? "View Profile" : "Complete Profile"}
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex justify-between text-xs font-medium">
            <span className="text-slate-600 dark:text-slate-400">
              Profile completion
            </span>

            <span className="text-blue-600 dark:text-blue-400">
              {dashboardLoading ? "..." : `${profileCompletion}%`}
            </span>
          </div>

          <div
            className="h-2 overflow-hidden rounded-full bg-blue-100 dark:bg-slate-800"
            role="progressbar"
            aria-valuenow={profileCompletion}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Profile completion"
          >
            <div
              className="h-full rounded-full bg-blue-600 transition-all duration-500"
              style={{ width: `${profileCompletion}%` }}
            />
          </div>
        </div>
      </section>

      {/* Recent Applications */}
      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 p-5 dark:border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Recent Applications
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Track the progress of your applications.
            </p>
          </div>

          <Link
            to="/candidate/applications"
            className="hidden items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 sm:flex"
          >
            View All
            <ChevronRight size={17} />
          </Link>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {dashboardLoading ? (
            <p className="p-8 text-center text-sm text-slate-500 dark:text-slate-400">
              Loading your applications...
            </p>
          ) : applications.length === 0 ? (
            <div className="p-8 text-center">
              <FileText size={30} className="mx-auto mb-3 text-slate-400" />

              <p className="font-semibold text-slate-700 dark:text-slate-200">
                No applications yet
              </p>

              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                Start exploring jobs and submit your first application.
              </p>

              <Link
                to="/jobs"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400"
              >
                Explore Jobs
                <ArrowUpRight size={16} />
              </Link>
            </div>
          ) : (
            applications.slice(0, 3).map((application) => {
              const job = application.jobs;
              const company = job?.company_name || "Company";
              const initials = company
                .split(" ")
                .map((word) => word[0])
                .join("")
                .slice(0, 2)
                .toUpperCase();

              return (
                <Link
                  key={application.id}
                  to={`/candidate/applications/${application.id}`}
                  className="flex flex-col justify-between gap-4 p-5 transition hover:bg-slate-50 dark:hover:bg-slate-800/40 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-lg font-bold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                      {initials || "C"}
                    </div>

                    <div>
                      <h3 className="font-semibold text-slate-900 dark:text-white">
                        {job?.title || "Job title unavailable"}
                      </h3>

                      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                        {company}
                      </p>

                      <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400">
                        <span className="flex items-center gap-1">
                          <MapPin size={13} />
                          {job?.location || "Location not specified"}
                        </span>

                        <span className="flex items-center gap-1">
                          <Clock3 size={13} />
                          {formatDate(application.applied_at)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <span
                    className={`w-fit rounded-full px-3 py-1.5 text-xs font-semibold ${getStatusStyle(application.status)}`}
                  >
                    {formatStatus(application.status)}
                  </span>
                </Link>
              );
            })
          )}
        </div>

        <div className="border-t border-slate-200 p-4 dark:border-slate-800 sm:hidden">
          <Link
            to="/candidate/applications"
            className="flex items-center justify-center gap-1 text-sm font-semibold text-blue-600 dark:text-blue-400"
          >
            View All Applications
            <ChevronRight size={17} />
          </Link>
        </div>
      </section>

      {/* Recommended Jobs */}
      <section>
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles
                size={19}
                className="text-blue-600 dark:text-blue-400"
              />

              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Recommended Jobs
              </h2>
            </div>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Opportunities based on your profile and application history.
            </p>
          </div>

          <Link
            to="/jobs"
            className="hidden items-center gap-1 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 sm:flex"
          >
            Explore Jobs
            <ChevronRight size={17} />
          </Link>
        </div>

        {jobsLoading ? (
          <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
            Loading recommended jobs...
          </p>
        ) : recommendedJobs.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center dark:border-slate-700">
            <BriefcaseBusiness
              className="mx-auto mb-3 text-slate-400"
              size={30}
            />

            <p className="font-semibold text-slate-700 dark:text-slate-200">
              No recommended jobs available
            </p>

            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Explore all available opportunities to find your next role.
            </p>

            <Link
              to="/jobs"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 dark:text-blue-400"
            >
              Explore Jobs
              <ArrowUpRight size={16} />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {recommendedJobs.map((job) => {
              const company = job.company_name || "Company";

              const salary =
                job.salary_min != null && job.salary_max != null
                  ? `${job.salary_currency || "PKR"} ${Number(job.salary_min).toLocaleString()} - ${Number(job.salary_max).toLocaleString()}`
                  : "Salary not specified";

              const initials = company
                .split(" ")
                .map((word) => word[0])
                .join("")
                .slice(0, 2)
                .toUpperCase();

              const saved = isJobSaved(job.id);

              return (
                <div
                  key={job.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-lg font-bold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                      {initials}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleSavedJob(job)}
                      aria-label={saved ? "Remove saved job" : "Save job"}
                      aria-pressed={saved}
                      className={`rounded-lg p-2 transition ${
                        saved
                          ? "bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"
                          : "text-slate-400 hover:bg-slate-100 hover:text-blue-600 dark:hover:bg-slate-800 dark:hover:text-blue-400"
                      }`}
                    >
                      <Bookmark
                        size={19}
                        fill={saved ? "currentColor" : "none"}
                      />
                    </button>
                  </div>

                  <h3 className="mt-4 font-bold text-slate-900 dark:text-white">
                    {job.title}
                  </h3>

                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {company}
                  </p>

                  <div className="mt-4 space-y-2 text-xs text-slate-500 dark:text-slate-400">
                    <p className="flex items-center gap-2">
                      <MapPin size={14} />
                      {job.location || "Location not specified"}
                    </p>

                    <p className="flex items-center gap-2">
                      <BriefcaseBusiness size={14} />
                      {job.job_type || "Job type not specified"}
                    </p>

                    <p className="flex items-center gap-2">
                      <Building2 size={14} />
                      {salary}
                    </p>
                  </div>

                  <Link
                    to={`/jobs/${job.id}`}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-blue-600 px-4 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white dark:text-blue-400 dark:hover:text-white"
                  >
                    View Job
                    <ArrowUpRight size={16} />
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Quick Actions */}
      <section className="rounded-2xl bg-slate-900 p-6 text-white dark:bg-slate-800">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-bold">
              Ready for your next opportunity?
            </h2>

            <p className="mt-2 text-sm text-slate-300">
              Explore new opportunities and take the next step in your career.
            </p>
          </div>

          <Link
            to="/jobs"
            className="inline-flex w-fit items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Browse Jobs
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </div>
  );
}

export default CandidateDashboard;
