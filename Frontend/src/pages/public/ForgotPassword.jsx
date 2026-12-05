import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Mail, ShieldCheck } from "lucide-react";

import AuthLayout from "../../components/auth/AuthLayout";
import AuthHeader from "../../components/auth/AuthHeader";
import AuthInput from "../../components/auth/AuthInput";
import { requestPasswordReset } from "../../services/authService";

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

    try {
      await requestPasswordReset(email.trim());

      setIsSubmitted(true);
      setMessage(
        "If an account exists with this email, password reset instructions will be sent.",
      );
    } catch (error) {
      console.error("Password reset request error:", error);

      setError(
        error.message || "Unable to process your request. Please try again.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleTryAnotherEmail = () => {
    setIsSubmitted(false);
    setMessage("");
    setError("");
  };

  return (
    <AuthLayout>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20 sm:p-10">
        {/* Authentication Header */}
        <AuthHeader
          title={isSubmitted ? "Check your inbox" : "Forgot your password?"}
          description={
            isSubmitted
              ? "We've processed your request. If an account exists with this email, you'll receive instructions to reset your password."
              : "Don't worry. Enter the email address associated with your HireHub account and we'll help you recover access."
          }
          showBackLink
          backLink="/login"
          backLabel="Back to Sign In"
        />

        {/* Recovery Icon */}
        <div className="mt-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
          {isSubmitted ? <CheckCircle2 size={30} /> : <Mail size={30} />}
        </div>

        {/* Section Label */}
        <p className="mt-7 text-sm font-semibold text-blue-600 dark:text-blue-400">
          ACCOUNT RECOVERY
        </p>

        {isSubmitted ? (
          <div className="mt-6 space-y-6">
            {/* Success Message */}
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

            {/* Try Another Email */}
            <button
              type="button"
              onClick={handleTryAnotherEmail}
              className="w-full rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
            >
              Try Another Email
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
            {/* Email Input */}
            <AuthInput
              label="Email Address"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                setError("");
              }}
              error={error}
              icon={Mail}
              autoComplete="email"
              required
            />

            {/* Submit Button */}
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

        {/* Security Footer */}
        <div className="mt-9 flex items-center justify-center gap-2 border-t border-slate-100 pt-6 text-xs text-slate-400 dark:border-slate-800">
          <ShieldCheck size={15} />
          Your account security matters to us.
        </div>
      </div>
    </AuthLayout>
  );
}

export default ForgotPassword;
