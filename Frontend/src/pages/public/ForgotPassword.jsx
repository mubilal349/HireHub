import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Mail,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

import Container from "../../components/layout/Container";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!email.trim()) {
      setError("Email address is required.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setIsLoading(true);

    // Supabase password reset will be connected in Phase 2.
    await new Promise((resolve) => setTimeout(resolve, 700));

    setIsSubmitted(true);
    setMessage(
      "If an account exists with this email, password reset instructions will be sent.",
    );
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

          {/* Icon */}
          <div className="mt-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
            {isSubmitted ? <CheckCircle2 size={30} /> : <Mail size={30} />}
          </div>

          {/* Heading */}
          <div className="mt-7">
            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
              ACCOUNT RECOVERY
            </p>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {isSubmitted ? "Check your inbox" : "Forgot your password?"}
            </h1>

            <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
              {isSubmitted
                ? "We've processed your request. If an account exists with this email, you'll receive instructions to reset your password."
                : "Don't worry. Enter the email address associated with your HireHub account and we'll help you recover access."}
            </p>
          </div>

          {isSubmitted ? (
            <div className="mt-8 space-y-6">
              <div
                role="status"
                className="rounded-xl border border-green-200 bg-green-50 p-4 dark:border-green-500/20 dark:bg-green-500/10"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-green-600 dark:text-green-400"
                  />
                  <p className="text-sm leading-6 text-green-700 dark:text-green-400">
                    {message}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsSubmitted(false);
                  setMessage("");
                }}
                className="w-full rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Try another email
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300"
                >
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setError("");
                    }}
                    placeholder="you@example.com"
                    autoComplete="email"
                    aria-invalid={Boolean(error)}
                    className={`w-full rounded-xl border bg-slate-50 py-3.5 pl-12 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 ${
                      error
                        ? "border-red-500 dark:border-red-500"
                        : "border-slate-200 dark:border-slate-700"
                    }`}
                  />
                </div>

                {error && (
                  <p role="alert" className="mt-2 text-xs text-red-500">
                    {error}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? "Sending Request..." : "Send Reset Instructions"}
                {!isLoading && <ArrowRight size={18} />}
              </button>
            </form>
          )}

          {/* Back to Login */}
          <Link
            to="/login"
            className="mt-8 flex items-center justify-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
          >
            <ArrowLeft size={16} />
            Back to Sign In
          </Link>

          {/* Footer */}
          <div className="mt-9 flex items-center justify-center gap-2 border-t border-slate-100 pt-6 text-xs text-slate-400 dark:border-slate-800">
            <ShieldCheck size={15} />
            Your account security matters to us.
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ForgotPassword;
