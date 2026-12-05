import {
  Code2,
  Palette,
  Megaphone,
  Calculator,
  Headphones,
  Users,
  ArrowUpRight,
} from "lucide-react";

import { Link } from "react-router-dom";
import Container from "../layout/Container";
import SectionTitle from "../common/SectionTitle";

const categories = [
  {
    id: 1,
    name: "Development",
    description: "Build and develop digital products.",
    jobs: "120+",
    icon: Code2,
    color: "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400",
  },
  {
    id: 2,
    name: "Design & Creative",
    description: "Create beautiful digital experiences.",
    jobs: "85+",
    icon: Palette,
    color:
      "bg-purple-50 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400",
  },
  {
    id: 3,
    name: "Marketing",
    description: "Grow brands and reach audiences.",
    jobs: "95+",
    icon: Megaphone,
    color:
      "bg-orange-50 text-orange-600 dark:bg-orange-500/10 dark:text-orange-400",
  },
  {
    id: 4,
    name: "Finance & Accounting",
    description: "Manage business finances and growth.",
    jobs: "60+",
    icon: Calculator,
    color:
      "bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400",
  },
  {
    id: 5,
    name: "Customer Support",
    description: "Help customers and build relationships.",
    jobs: "75+",
    icon: Headphones,
    color: "bg-pink-50 text-pink-600 dark:bg-pink-500/10 dark:text-pink-400",
  },
  {
    id: 6,
    name: "Human Resources",
    description: "Connect people with opportunities.",
    jobs: "45+",
    icon: Users,
    color:
      "bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400",
  },
];

function CategorySection() {
  return (
    <section className="bg-slate-50 py-20 transition-colors duration-300 dark:bg-slate-950 lg:py-24">
      <Container>
        {/* Section Heading */}
        <div className="mb-12 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionTitle
            eyebrow="Explore Categories"
            title="Explore Jobs by Category"
            description="Find opportunities across different industries and discover the career path that matches your skills."
          />

          <Link
            to="/jobs"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-blue-600 transition hover:gap-3 dark:text-blue-400"
          >
            Explore All Jobs
            <ArrowUpRight size={18} />
          </Link>
        </div>

        {/* Categories Grid */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Link
                key={category.id}
                to={`/jobs?category=${encodeURIComponent(category.name)}`}
                className="group rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-blue-500/40 dark:hover:shadow-black/20"
              >
                <div className="flex items-start justify-between">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-xl ${category.color}`}
                  >
                    <Icon size={26} />
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-slate-400 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-blue-600 dark:group-hover:text-blue-400"
                  />
                </div>

                <div className="mt-6 space-y-2">
                  <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                    {category.name}
                  </h3>

                  <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">
                    {category.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                    {category.jobs} Jobs Available
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default CategorySection;
