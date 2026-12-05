import { UserPlus, Search, Send, ArrowRight, CheckCircle2 } from "lucide-react";

import { Link } from "react-router-dom";
import Container from "../layout/Container";
import SectionTitle from "../common/SectionTitle";

const steps = [
  {
    id: "01",
    title: "Create Your Account",
    description:
      "Sign up and build your professional profile to showcase your skills, experience, and career goals.",
    icon: UserPlus,
  },
  {
    id: "02",
    title: "Find Your Dream Job",
    description:
      "Explore thousands of opportunities and discover positions that match your skills and interests.",
    icon: Search,
  },
  {
    id: "03",
    title: "Apply and Get Hired",
    description:
      "Submit your applications, connect with employers, and take the next step in your career.",
    icon: Send,
  },
];

function HowItWorks() {
  return (
    <section className="bg-white py-20 dark:bg-slate-950 lg:py-24">
      <Container>
        <div className="mb-16 text-center">
          <div className="mx-auto">
            <SectionTitle
              eyebrow="Simple Process"
              title="How HireHub Works"
              description="Start your career journey in three simple steps. Finding your next opportunity has never been easier."
              centered
            />
          </div>
        </div>

        <div className="relative grid gap-10 md:grid-cols-3 md:gap-8">
          {/* Connecting Line */}
          <div className="absolute left-[16.66%] right-[16.66%] top-9 hidden h-0.5 bg-blue-100 dark:bg-slate-800 md:block" />

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.id}
                className="relative flex flex-col items-center text-center"
              >
                <div className="relative z-10 flex h-[76px] w-[76px] items-center justify-center rounded-2xl border-4 border-white bg-blue-600 text-white shadow-lg shadow-blue-600/20 dark:border-slate-950">
                  <Icon size={30} />
                </div>

                <span className="mt-6 text-xs font-bold tracking-widest text-blue-600 dark:text-blue-400">
                  STEP {step.id}
                </span>

                <h3 className="mt-3 text-xl font-bold text-slate-900 dark:text-white">
                  {step.title}
                </h3>

                <p className="mt-3 max-w-sm text-sm leading-7 text-slate-600 dark:text-slate-400">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-14 flex flex-col items-center justify-center gap-4">
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {[
              "Easy registration",
              "Personalized opportunities",
              "Simple applications",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400"
              >
                <CheckCircle2
                  size={17}
                  className="text-blue-600 dark:text-blue-400"
                />
                {item}
              </div>
            ))}
          </div>

          <Link
            to="/register"
            className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            Get Started Today
            <ArrowRight size={18} />
          </Link>
        </div>
      </Container>
    </section>
  );
}

export default HowItWorks;
