import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Mail,
  RefreshCw,
  ShieldCheck,
  CheckCircle2,
  Inbox,
} from "lucide-react";

import Container from "../../components/layout/Container";

function VerifyEmail() {
  const location = useLocation();

  const email = location.state?.email || "";

  const [isLoading, setIsLoading] = useState(false);
  const [isResent, setIsResent] = useState(false);
  const [error, setError] = useState("");

  const handleResend = async () => {
    setError("");
    setIsLoading(true);
    setIsResent(false);

    // Supabase email verification will be connected in Phase 2.
    await new Promise((resolve) => setTimeout(resolve, 700));

    setIsResent(true);
    setIsLoading(false);
  };

  return (
    <section className="flex min-h-screen items-center bg-slate-50 py-12 transition-colors duration-300 dark:bg-slate-950 sm:py-16">
      <Container>
        <div className="mx-auto max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20 sm:p-10">
          {/* Logo */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xl font-extrabold text-slate-900 dark:text-white"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <BriefcaseBusiness size={22} />
            </span>
            HireHub
          </Link>

          {/* Email Icon */}
          <div className="relative mt-10 flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
            <Mail size={36} />

            <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border-4 border-white bg-green-500 text-white dark:border-slate-900">
              <CheckCircle2 size={15} />
            </span>
          </div>

          {/* Heading */}
          <div className="mt-8">
            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
              EMAIL VERIFICATION
            </p>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              Check your inbox
            </h1>

            <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
              We've prepared an email verification step for your HireHub
              account. Follow the instructions in your email to verify your
              address and complete registration.
            </p>
          </div>

          {/* Email Address */}
          {email && (
            <div className="mt-7 flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-blue-600 dark:bg-slate-700 dark:text-blue-400">
                <Inbox size={20} />
              </div>

              <div className="min-w-0">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Verification email sent to
                </p>
                <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                  {email}
                </p>
              </div>
            </div>
          )}

          {/* Instructions */}
          <div className="mt-7 space-y-4">
            <div className="flex items-start gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                1
              </span>

              <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
                Open your email inbox and look for a message from HireHub.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                2
              </span>

              <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
                Open the verification email and click the confirmation link.
              </p>
            </div>

            <div className="flex items-start gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-50 text-xs font-bold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                3
              </span>

              <p className="text-sm leading-6 text-slate-600 dark:text-slate-400">
                Return to HireHub and sign in to access your account.
              </p>
            </div>
          </div>

          {/* Resend Feedback */}
          {isResent && (
            <div
              role="status"
              className="mt-7 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 dark:border-green-500/20 dark:bg-green-500/10"
            >
              <CheckCircle2
                size={19}
                className="mt-0.5 shrink-0 text-green-600 dark:text-green-400"
              />

              <p className="text-sm leading-6 text-green-700 dark:text-green-400">
                Resend request completed in the UI. Email delivery will be
                enabled when Supabase is connected.
              </p>
            </div>
          )}

          {error && (
            <p role="alert" className="mt-4 text-sm text-red-500">
              {error}
            </p>
          )}

          {/* Resend Button */}
          <button
            type="button"
            onClick={handleResend}
            disabled={isLoading}
            className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-3.5 text-sm font-bold text-slate-700 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 focus:outline-none focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:bg-blue-500/10 dark:hover:text-blue-400"
          >
            <RefreshCw size={17} className={isLoading ? "animate-spin" : ""} />
            {isLoading ? "Sending Request..." : "Resend Verification Email"}
          </button>

          {/* Login */}
          <Link
            to="/login"
            className="mt-5 flex items-center justify-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400"
          >
            <ArrowLeft size={16} />
            Back to Sign In
          </Link>

          {/* Footer */}
          <div className="mt-9 flex items-center justify-center gap-2 border-t border-slate-100 pt-6 text-xs text-slate-400 dark:border-slate-800">
            <ShieldCheck size={15} />
            Secure your HireHub account.
          </div>
        </div>
      </Container>
    </section>
  );
}

export default VerifyEmail;
