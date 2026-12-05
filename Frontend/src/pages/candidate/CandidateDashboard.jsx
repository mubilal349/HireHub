import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllJobs } from "../../services/jobService";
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
  CircleDot,
} from "lucide-react";

const stats = [
  {
    title: "Applied Jobs",
    value: "12",
    description: "Jobs you've applied to",
    icon: FileText,
    path: "/candidate/applications",
    color: "bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
  },
  {
    title: "Shortlisted",
    value: "04",
    description: "Applications shortlisted",
    icon: CheckCircle2,
    path: "/candidate/applications",
    color:
      "bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400",
  },
  {
    title: "Saved Jobs",
    value: "08",
    description: "Jobs saved for later",
    icon: Bookmark,
    path: "/candidate/saved-jobs",
    color:
      "bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
  },
  {
    title: "Profile Views",
    value: "24",
    description: "Recruiter profile views",
    icon: UserRound,
    path: "/candidate/profile",
    color:
      "bg-orange-100 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
  },
];

const applications = [
  {
    id: 1,
    company: "TechNova Solutions",
    position: "Frontend React Developer",
    location: "Lahore, Pakistan",
    date: "Dec 05, 2026",
    status: "Under Review",
    statusStyle:
      "bg-yellow-100 text-yellow-700 dark:bg-yellow-500/10 dark:text-yellow-400",
    icon: "T",
  },
  {
    id: 2,
    company: "Digital Sphere",
    position: "MERN Stack Developer",
    location: "Islamabad, Pakistan",
    date: "Dec 03, 2026",
    status: "Shortlisted",
    statusStyle:
      "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400",
    icon: "D",
  },
  {
    id: 3,
    company: "CodeCraft",
    position: "Junior Backend Developer",
    location: "Remote",
    date: "Nov 29, 2026",
    status: "Pending",
    statusStyle:
      "bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
    icon: "C",
  },
];

function CandidateDashboard() {
  const { toggleSavedJob, isJobSaved } = useSavedJobs();

  const [recommendedJobs, setRecommendedJobs] = useState([]);
  const [jobsLoading, setJobsLoading] = useState(true);

  useEffect(() => {
    const loadRecommendedJobs = async () => {
      try {
        setJobsLoading(true);

        const data = await getAllJobs();

        setRecommendedJobs(data.slice(0, 3));
      } catch (error) {
        console.error("Recommended Jobs Error:", error.message);
      } finally {
        setJobsLoading(false);
      }
    };

    loadRecommendedJobs();
  }, []);

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-medium text-blue-600 dark:text-blue-400">
            Candidate Overview
          </p>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
            Welcome back!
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
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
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
            Complete Profile
            <ArrowUpRight size={17} />
          </Link>
        </div>

        <div className="mt-5">
          <div className="mb-2 flex justify-between text-xs font-medium">
            <span className="text-slate-600 dark:text-slate-400">
              Profile completion
            </span>
            <span className="text-blue-600 dark:text-blue-400">65%</span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-blue-100 dark:bg-slate-800">
            <div className="h-full w-[65%] rounded-full bg-blue-600" />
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
          {applications.map((application) => (
            <div
              key={application.id}
              className="flex flex-col justify-between gap-4 p-5 transition hover:bg-slate-50 dark:hover:bg-slate-800/40 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-lg font-bold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  {application.icon}
                </div>

                <div>
                  <h3 className="font-semibold text-slate-900 dark:text-white">
                    {application.position}
                  </h3>

                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    {application.company}
                  </p>

                  <div className="mt-2 flex flex-wrap gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1">
                      <MapPin size={13} />
                      {application.location}
                    </span>

                    <span className="flex items-center gap-1">
                      <Clock3 size={13} />
                      {application.date}
                    </span>
                  </div>
                </div>
              </div>

              <span
                className={`w-fit rounded-full px-3 py-1.5 text-xs font-semibold ${application.statusStyle}`}
              >
                {application.status}
              </span>
            </div>
          ))}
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
              Opportunities you might be interested in.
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
              Check back when recruiters publish new opportunities.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
            {recommendedJobs.map((job) => {
              const company = job.company_name || "Company";

              const salary =
                job.salary_min && job.salary_max
                  ? `${job.salary_currency || "PKR"} ${Number(job.salary_min).toLocaleString()} - ${Number(job.salary_max).toLocaleString()}`
                  : "Salary not specified";

              const initials = company
                .split(" ")
                .map((word) => word[0])
                .join("")
                .slice(0, 2)
                .toUpperCase();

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
                      onClick={() => toggleSavedJob(job)}
                      aria-label={
                        isJobSaved(job.id) ? "Remove saved job" : "Save job"
                      }
                      className={`rounded-lg p-2 transition ${
                        isJobSaved(job.id)
                          ? "bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"
                          : "text-slate-400 hover:bg-slate-100 hover:text-blue-600 dark:hover:bg-slate-800 dark:hover:text-blue-400"
                      }`}
                    >
                      <Bookmark
                        size={19}
                        fill={isJobSaved(job.id) ? "currentColor" : "none"}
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
                      {job.job_type || "Full-time"}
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
