import { Building2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

import Container from "../layout/Container";
import SectionTitle from "../common/SectionTitle";

const companies = [
  {
    id: 1,
    name: "TechSolutions",
    category: "Technology",
    initials: "TS",
    color: "bg-blue-100 text-blue-600",
  },
  {
    id: 2,
    name: "DigitalWave",
    category: "Software & IT",
    initials: "DW",
    color: "bg-purple-100 text-purple-600",
  },
  {
    id: 3,
    name: "CreativeStudio",
    category: "Design & Creative",
    initials: "CS",
    color: "bg-pink-100 text-pink-600",
  },
  {
    id: 4,
    name: "InnovateTech",
    category: "Technology",
    initials: "IT",
    color: "bg-emerald-100 text-emerald-600",
  },
  {
    id: 5,
    name: "GrowthLabs",
    category: "Marketing",
    initials: "GL",
    color: "bg-orange-100 text-orange-600",
  },
  {
    id: 6,
    name: "CodeCraft",
    category: "Software Development",
    initials: "CC",
    color: "bg-indigo-100 text-indigo-600",
  },
];

function CompaniesSection() {
  return (
    <section className="bg-slate-50 py-20 dark:bg-slate-900/50 lg:py-24">
      <Container>
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionTitle
            eyebrow="Our Hiring Network"
            title="Discover Companies on HireHub"
            description="Explore organizations offering exciting opportunities and connect with teams looking for talented professionals."
          />

          <Link
            to="/jobs"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-blue-600 transition hover:gap-3 dark:text-blue-400"
          >
            Explore Opportunities
            <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {companies.map((company) => (
            <div
              key={company.id}
              className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/40"
            >
              <div
                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold ${company.color}`}
              >
                {company.initials}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="truncate text-base font-bold text-slate-900 transition group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                  {company.name}
                </h3>

                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  {company.category}
                </p>
              </div>

              <Building2
                size={20}
                className="shrink-0 text-slate-400 transition group-hover:text-blue-600 dark:group-hover:text-blue-400"
              />
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-2xl border border-blue-100 bg-blue-50 p-7 text-center dark:border-blue-500/20 dark:bg-blue-500/5">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
            Are you an employer?
          </h3>

          <p className="mx-auto mt-2 max-w-xl text-sm leading-7 text-slate-600 dark:text-slate-400">
            Join HireHub and connect with talented professionals who can help
            your business grow.
          </p>

          <Link
            to="/register"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Join as an Employer
            <ArrowRight size={18} />
          </Link>
        </div>
      </Container>
    </section>
  );
}

export default CompaniesSection;
