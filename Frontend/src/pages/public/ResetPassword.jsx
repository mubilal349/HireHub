import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  Eye,
  EyeOff,
  LockKeyhole,
  ShieldCheck,
  CheckCircle2,
  Check,
  X,
} from "lucide-react";

import Container from "../../components/layout/Container";

function ResetPassword() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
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

    // Supabase password update will be connected in Phase 2.
    await new Promise((resolve) => setTimeout(resolve, 700));

    setIsSubmitted(true);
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
            {isSubmitted ? (
              <CheckCircle2 size={30} />
            ) : (
              <LockKeyhole size={30} />
            )}
          </div>

          {/* Heading */}
          <div className="mt-7">
            <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
              PASSWORD RECOVERY
            </p>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {isSubmitted ? "Password updated!" : "Create a new password"}
            </h1>

            <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
              {isSubmitted
                ? "Your password has been successfully updated. You can now sign in using your new password."
                : "Choose a strong new password to secure your HireHub account."}
            </p>
          </div>

          {isSubmitted ? (
            <div className="mt-8 space-y-6">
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

              <Link
                to="/login"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700"
              >
                Continue to Sign In
                <ArrowRight size={18} />
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
              {/* New Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300"
                >
                  New Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your new password"
                    autoComplete="new-password"
                    aria-invalid={Boolean(errors.password)}
                    className={`w-full rounded-xl border bg-slate-50 py-3.5 pl-12 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 ${
                      errors.password
                        ? "border-red-500 dark:border-red-500"
                        : "border-slate-200 dark:border-slate-700"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((previous) => !previous)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                  </button>
                </div>

                {/* Password Strength */}
                <div className="mt-3 space-y-2">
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

                {errors.password && (
                  <p role="alert" className="mt-2 text-xs text-red-500">
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label
                  htmlFor="confirmPassword"
                  className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300"
                >
                  Confirm New Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your new password"
                    autoComplete="new-password"
                    aria-invalid={Boolean(errors.confirmPassword)}
                    className={`w-full rounded-xl border bg-slate-50 py-3.5 pl-12 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 ${
                      errors.confirmPassword
                        ? "border-red-500 dark:border-red-500"
                        : "border-slate-200 dark:border-slate-700"
                    }`}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword((previous) => !previous)
                    }
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition hover:text-blue-600 dark:hover:text-blue-400"
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={19} />
                    ) : (
                      <Eye size={19} />
                    )}
                  </button>
                </div>

                {errors.confirmPassword && (
                  <p role="alert" className="mt-2 text-xs text-red-500">
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              {/* Submit */}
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

          {/* Back Link */}
          {!isSubmitted && (
            <Link
              to="/login"
              className="mt-8 flex items-center justify-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
            >
              <ArrowLeft size={16} />
              Back to Sign In
            </Link>
          )}

          {/* Footer */}
          <div className="mt-9 flex items-center justify-center gap-2 border-t border-slate-100 pt-6 text-xs text-slate-400 dark:border-slate-800">
            <ShieldCheck size={15} />
            Keep your account secure with a strong password.
          </div>
        </div>
      </Container>
    </section>
  );
}

export default ResetPassword;
