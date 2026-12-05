import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  Eye,
  EyeOff,
  UserRound,
  Building2,
  Mail,
  LockKeyhole,
  User,
  CheckCircle2,
  ShieldCheck,
  Check,
  X,
} from "lucide-react";

import Container from "../../components/layout/Container";

function Register() {
  const [accountType, setAccountType] = useState("candidate");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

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

    setMessage("");
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required.";
    } else if (formData.fullName.trim().length < 2) {
      newErrors.fullName = "Name must contain at least 2 characters.";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (passwordStrength < 5) {
      newErrors.password = "Please meet all password requirements.";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password.";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match.";
    }

    if (!acceptTerms) {
      newErrors.terms = "Please accept the Terms of Service.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    if (!validateForm()) return;

    setIsLoading(true);

    // Supabase registration will be connected in Phase 2.
    await new Promise((resolve) => setTimeout(resolve, 700));

    setMessage(
      "Your registration form is valid. Supabase authentication will be connected in the next phase.",
    );

    setIsLoading(false);
  };

  return (
    <section className="min-h-screen bg-slate-50 py-12 transition-colors duration-300 dark:bg-slate-950 sm:py-16">
      <Container>
        <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20 lg:grid-cols-2">
          {/* Welcome Section */}
          <div className="relative hidden flex-col justify-between overflow-hidden bg-blue-600 p-10 text-white lg:flex">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border-[40px] border-white/10" />
            <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full border-[50px] border-white/10" />

            <div className="relative z-10">
              <Link to="/" className="inline-flex items-center gap-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-600">
                  <BriefcaseBusiness size={24} />
                </div>

                <span className="text-2xl font-extrabold tracking-tight">
                  HireHub
                </span>
              </Link>

              <div className="mt-24">
                <span className="rounded-full bg-white/15 px-4 py-2 text-xs font-semibold tracking-wide">
                  JOIN HIREHUB
                </span>

                <h1 className="mt-7 text-4xl font-extrabold leading-tight xl:text-5xl">
                  Build your future with the right opportunity.
                </h1>

                <p className="mt-6 max-w-sm text-sm leading-7 text-blue-100">
                  Join a growing professional community. Discover opportunities,
                  connect with companies, and take your career forward.
                </p>
              </div>
            </div>

            <div className="relative z-10 space-y-4 border-t border-white/20 pt-6">
              <div className="flex items-center gap-3">
                <CheckCircle2 size={19} />
                <p className="text-sm text-blue-100">
                  Discover opportunities that match your skills.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <ShieldCheck size={19} />
                <p className="text-sm text-blue-100">
                  Create your professional account in minutes.
                </p>
              </div>
            </div>
          </div>

          {/* Registration Form */}
          <div className="p-6 sm:p-10 lg:p-12">
            {/* Mobile Logo */}
            <div className="mb-8 lg:hidden">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-xl font-extrabold text-slate-900 dark:text-white"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                  <BriefcaseBusiness size={22} />
                </span>
                HireHub
              </Link>
            </div>

            {/* Heading */}
            <div>
              <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">
                GET STARTED
              </p>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Create your account
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                Join HireHub and take the next step in your professional
                journey.
              </p>
            </div>

            {/* Account Type */}
            <div className="mt-8">
              <label className="mb-3 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                I want to join as a
              </label>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAccountType("candidate")}
                  aria-pressed={accountType === "candidate"}
                  className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${
                    accountType === "candidate"
                      ? "border-blue-500 bg-blue-50 ring-2 ring-blue-500/10 dark:border-blue-500 dark:bg-blue-500/10"
                      : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-slate-600"
                  }`}
                >
                  <UserRound
                    size={21}
                    className={
                      accountType === "candidate"
                        ? "text-blue-600 dark:text-blue-400"
                        : "text-slate-400"
                    }
                  />

                  <span>
                    <span className="block text-sm font-bold text-slate-900 dark:text-white">
                      Candidate
                    </span>
                    <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
                      Find jobs
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setAccountType("recruiter")}
                  aria-pressed={accountType === "recruiter"}
                  className={`flex items-center gap-3 rounded-xl border p-4 text-left transition ${
                    accountType === "recruiter"
                      ? "border-blue-500 bg-blue-50 ring-2 ring-blue-500/10 dark:border-blue-500 dark:bg-blue-500/10"
                      : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-slate-600"
                  }`}
                >
                  <Building2
                    size={21}
                    className={
                      accountType === "recruiter"
                        ? "text-blue-600 dark:text-blue-400"
                        : "text-slate-400"
                    }
                  />

                  <span>
                    <span className="block text-sm font-bold text-slate-900 dark:text-white">
                      Recruiter
                    </span>
                    <span className="mt-1 block text-xs text-slate-500 dark:text-slate-400">
                      Hire talent
                    </span>
                  </span>
                </button>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300"
                >
                  Full Name
                </label>

                <div className="relative">
                  <User
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    autoComplete="name"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? "fullName-error" : undefined
                    }
                    className={`w-full rounded-xl border bg-slate-50 py-3.5 pl-12 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 ${
                      errors.fullName
                        ? "border-red-500 dark:border-red-500"
                        : "border-slate-200 dark:border-slate-700"
                    }`}
                  />
                </div>

                {errors.fullName && (
                  <p
                    id="fullName-error"
                    role="alert"
                    className="mt-2 text-xs text-red-500"
                  >
                    {errors.fullName}
                  </p>
                )}
              </div>

              {/* Email */}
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
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={`w-full rounded-xl border bg-slate-50 py-3.5 pl-12 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500 ${
                      errors.email
                        ? "border-red-500 dark:border-red-500"
                        : "border-slate-200 dark:border-slate-700"
                    }`}
                  />
                </div>

                {errors.email && (
                  <p
                    id="email-error"
                    role="alert"
                    className="mt-2 text-xs text-red-500"
                  >
                    {errors.email}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300"
                >
                  Password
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
                    placeholder="Create a password"
                    autoComplete="new-password"
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby="password-requirements"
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
                <div id="password-requirements" className="mt-3 space-y-2">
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
                  Confirm Password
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
                    placeholder="Confirm your password"
                    autoComplete="new-password"
                    aria-invalid={Boolean(errors.confirmPassword)}
                    aria-describedby={
                      errors.confirmPassword
                        ? "confirmPassword-error"
                        : undefined
                    }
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
                  <p
                    id="confirmPassword-error"
                    role="alert"
                    className="mt-2 text-xs text-red-500"
                  >
                    {errors.confirmPassword}
                  </p>
                )}
              </div>

              {/* Terms */}
              <div>
                <div className="flex items-start gap-3">
                  <input
                    id="terms"
                    type="checkbox"
                    checked={acceptTerms}
                    onChange={(event) => {
                      setAcceptTerms(event.target.checked);
                      setErrors((previous) => ({
                        ...previous,
                        terms: "",
                      }));
                    }}
                    className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 accent-blue-600"
                  />

                  <label
                    htmlFor="terms"
                    className="text-xs leading-6 text-slate-500 dark:text-slate-400"
                  >
                    I agree to the{" "}
                    <Link
                      to="/terms"
                      className="font-semibold text-blue-600 dark:text-blue-400"
                    >
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link
                      to="/privacy"
                      className="font-semibold text-blue-600 dark:text-blue-400"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </label>
                </div>

                {errors.terms && (
                  <p role="alert" className="mt-2 text-xs text-red-500">
                    {errors.terms}
                  </p>
                )}
              </div>

              {/* Feedback */}
              {message && (
                <div
                  role="status"
                  className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400"
                >
                  {message}
                </div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-500/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isLoading ? "Creating Account..." : "Create Account"}
                {!isLoading && <ArrowRight size={18} />}
              </button>
            </form>

            {/* Login Link */}
            <p className="mt-7 text-center text-sm text-slate-500 dark:text-slate-400">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-bold text-blue-600 transition hover:text-blue-700 dark:text-blue-400"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Register;
