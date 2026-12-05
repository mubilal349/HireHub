import { MapPin, BriefcaseBusiness, Clock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../layout/Container";
import SectionTitle from "../common/SectionTitle";

const featuredJobs = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "TechSolutions",
    category: "Development",
    location: "Islamabad, Pakistan",
    type: "Full-time",
    salary: "PKR 80k - 120k",
    posted: "2 days ago",
    initials: "TS",
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: 2,
    title: "React.js Developer",
    company: "DigitalWave",
    category: "Development",
    location: "Lahore, Pakistan",
    type: "Remote",
    salary: "PKR 100k - 150k",
    posted: "1 day ago",
    initials: "DW",
    color: "bg-purple-100 text-purple-600",
  },
  {
    id: 3,
    title: "UI/UX Designer",
    company: "CreativeStudio",
    category: "Design",
    location: "Karachi, Pakistan",
    type: "Full-time",
    salary: "PKR 70k - 110k",
    posted: "3 days ago",
    initials: "CS",
    color: "bg-pink-100 text-pink-600",
  },
  {
    id: 4,
    title: "Backend Developer",
    company: "CodeCraft",
    category: "Development",
    location: "Islamabad, Pakistan",
    type: "Full-time",
    salary: "PKR 90k - 140k",
    posted: "4 days ago",
    initials: "CC",
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    id: 5,
    title: "Digital Marketing Executive",
    company: "GrowthLabs",
    category: "Marketing",
    location: "Lahore, Pakistan",
    type: "Part-time",
    salary: "PKR 45k - 70k",
    posted: "5 days ago",
    initials: "GL",
    color: "bg-orange-100 text-orange-600",
  },
  {
    id: 6,
    title: "Full Stack Developer",
    company: "InnovateTech",
    category: "Development",
    location: "Remote",
    type: "Remote",
    salary: "PKR 120k - 180k",
    posted: "Today",
    initials: "IT",
    color: "bg-indigo-100 text-indigo-600",
  },
];

function FeaturedJobs() {
  return (
    <section className="bg-white py-20 transition-colors duration-300 dark:bg-slate-950 lg:py-24">
      <Container>
        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionTitle
            eyebrow="Featured Opportunities"
            title="Explore Popular Jobs"
            description="Discover exciting career opportunities from companies looking for talented professionals like you."
          />

          <Link
            to="/jobs"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-blue-600 transition hover:gap-3 dark:text-blue-400"
          >
            View All Jobs
            <ArrowRight size={18} />
          </Link>
        </div>

        {/* Featured Jobs Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredJobs.map((job) => (
            <div
              key={job.id}
              className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/40 dark:hover:shadow-black/20"
            >
              {/* Company Information */}
              <div className="mb-6 flex items-start justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-xl text-sm font-bold ${job.color}`}
                >
                  {job.initials}
                </div>

                <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
                  {job.type}
                </span>
              </div>

              {/* Job Details */}
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  {job.category}
                </p>

                <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                  {job.title}
                </h3>

                <p className="text-sm font-medium text-slate-600 dark:text-slate-400">
                  {job.company}
                </p>
              </div>

              {/* Job Metadata */}
              <div className="mt-6 space-y-3 border-t border-slate-100 pt-5 dark:border-slate-800">
                <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <MapPin size={16} />
                  {job.location}
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <BriefcaseBusiness size={16} />
                  {job.salary}
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <Clock size={16} />
                  Posted {job.posted}
                </div>
              </div>

              {/* View Details */}
              <Link
                to={`/jobs/${job.id}`}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-blue-600 hover:bg-blue-600 hover:text-white dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-600 dark:hover:bg-blue-600 dark:hover:text-white"
              >
                View Details
                <ArrowRight size={17} />
              </Link>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center">
          <p className="mb-4 text-sm text-slate-500 dark:text-slate-400">
            Looking for more opportunities?
          </p>

          <Link
            to="/jobs"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Browse All Jobs
            <ArrowRight size={18} />
          </Link>
        </div>
      </Container>
    </section>
  );
}

export default FeaturedJobs;
