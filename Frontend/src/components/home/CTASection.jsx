import {
  ArrowRight,
  BriefcaseBusiness,
  Users,
  CheckCircle2,
} from "lucide-react";

import { Link } from "react-router-dom";
import Container from "../layout/Container";

function CTASection() {
  return (
    <section className="bg-white py-20 dark:bg-slate-950 lg:py-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-blue-600 px-6 py-16 text-center shadow-xl shadow-blue-600/20 sm:px-12 lg:px-20">
          {/* Background Decorations */}
          <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full bg-white/10 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-indigo-400/30 blur-3xl" />

          <div className="relative mx-auto max-w-3xl">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-white">
              <BriefcaseBusiness size={28} />
            </div>

            <p className="mt-6 text-sm font-bold uppercase tracking-widest text-blue-100">
              Your Future Starts Here
            </p>

            <h2 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
              Ready to Take the Next Step in Your Career?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-blue-100">
              Discover new opportunities, connect with employers, and find the
              job that moves your career forward with HireHub.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <Link
                to="/register"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-bold text-blue-700 shadow-lg transition hover:-translate-y-1 hover:bg-blue-50"
              >
                Create Free Account
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/jobs"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white transition hover:-translate-y-1 hover:bg-white/20"
              >
                Explore Jobs
                <BriefcaseBusiness size={18} />
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3">
              {[
                "Explore career opportunities",
                "Connect with employers",
                "Build your future",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-sm text-blue-100"
                >
                  <CheckCircle2 size={16} />
                  {item}
                </div>
              ))}
            </div>

            <div className="mx-auto mt-12 max-w-md border-t border-white/20 pt-8">
              <div className="flex items-center justify-center gap-2 text-sm font-medium text-blue-100">
                <Users size={18} />
                <span>For candidates and employers</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default CTASection;
