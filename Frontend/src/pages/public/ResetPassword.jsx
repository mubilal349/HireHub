import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  LockKeyhole,
  ShieldCheck,
  X,
} from "lucide-react";

import AuthLayout from "../../components/auth/AuthLayout";
import AuthHeader from "../../components/auth/AuthHeader";
import PasswordInput from "../../components/auth/PasswordInput";
import { updateUserPassword } from "../../services/authService";

function ResetPassword() {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const passwordChecks = [
    {
      label: "At least 8 characters",
      valid: formData.password.length >= 8,
    },
    {
      label: "One uppercase letter",
      valid: /[A-Z]/.test(formData.password),
    },
    {
      label: "One lowercase letter",
      valid: /[a-z]/.test(formData.password),
    },
    {
      label: "One number",
      valid: /[0-9]/.test(formData.password),
    },
    {
      label: "One special character",
      valid: /[^A-Za-z0-9]/.test(formData.password),
    },
  ];

  const passwordStrength = passwordChecks.filter((check) => check.valid).length;

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
      general: "",
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const newErrors = {};

    if (!formData.password) {
      newErrors.password = "New password is required.";
    } else if (passwordStrength < 5) {
      newErrors.password = "Please meet all password requirements.";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your new password.";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    setIsLoading(true);

    try {
      await updateUserPassword(formData.password);

      setIsSubmitted(true);
    } catch (error) {
      console.error("Password update error:", error);

      setErrors({
        general:
          error.message || "Unable to update your password. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout>
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20 sm:p-10">
        {/* Authentication Header */}
        <AuthHeader
          title={isSubmitted ? "Password updated!" : "Create a new password"}
          description={
            isSubmitted
              ? "Your password has been successfully updated. You can now sign in using your new password."
              : "Choose a strong new password to secure your HireHub account."
          }
          showBackLink={!isSubmitted}
          backLink="/login"
          backLabel="Back to Sign In"
        />

        {/* Recovery Icon */}
        <div className="mt-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
          {isSubmitted ? <CheckCircle2 size={30} /> : <LockKeyhole size={30} />}
        </div>

        {/* Section Label */}
        <p className="mt-7 text-sm font-semibold text-blue-600 dark:text-blue-400">
          PASSWORD RECOVERY
        </p>

        {isSubmitted ? (
          <div className="mt-6 space-y-6">
            {/* Success Message */}
            <div
              role="status"
              className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 dark:border-green-500/20 dark:bg-green-500/10"
            >
              <CheckCircle2
                size={20}
                className="mt-0.5 shrink-0 text-green-600 dark:text-green-400"
              />

              <p className="text-sm leading-6 text-green-700 dark:text-green-400">
                Your new password is ready. Please sign in to continue.
              </p>
            </div>

            {/* Continue to Login */}
            <Link
              to="/login"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700"
            >
              Continue to Sign In
              <ArrowRight size={18} />
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
            {/* New Password */}
            <div className="space-y-3">
              <PasswordInput
                label="New Password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your new password"
                error={errors.password}
                required
                autoComplete="new-password"
              />

              {/* Password Strength */}
              <div className="space-y-2">
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((level) => (
                    <div
                      key={level}
                      className={`h-1.5 flex-1 rounded-full transition-colors ${
                        passwordStrength >= level
                          ? passwordStrength <= 2
                            ? "bg-red-500"
                            : passwordStrength <= 4
                              ? "bg-yellow-500"
                              : "bg-green-500"
                          : "bg-slate-200 dark:bg-slate-700"
                      }`}
                    />
                  ))}
                </div>

                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Password requirements
                </p>

                <div className="grid grid-cols-2 gap-2">
                  {passwordChecks.map((check) => (
                    <div
                      key={check.label}
                      className={`flex items-center gap-1.5 text-xs ${
                        check.valid
                          ? "text-green-600 dark:text-green-400"
                          : "text-slate-400"
                      }`}
                    >
                      {check.valid ? <Check size={13} /> : <X size={13} />}

                      {check.label}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Confirm Password */}
            <PasswordInput
              label="Confirm New Password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your new password"
              error={errors.confirmPassword}
              required
              autoComplete="new-password"
            />

            {/* General Error */}
            {errors.general && (
              <p
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400"
              >
                {errors.general}
              </p>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700 focus:outline-none focus:ring-4 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? "Updating Password..." : "Update Password"}

              {!isLoading && <ArrowRight size={18} />}
            </button>
          </form>
        )}

        {/* Security Footer */}
        <div className="mt-9 flex items-center justify-center gap-2 border-t border-slate-100 pt-6 text-xs text-slate-400 dark:border-slate-800">
          <ShieldCheck size={15} />
          Keep your account secure with a strong password.
        </div>
      </div>
    </AuthLayout>
  );
}

export default ResetPassword;
