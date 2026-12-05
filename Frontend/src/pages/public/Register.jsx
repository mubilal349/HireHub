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
} from "lucide-react";

import Container from "../../components/layout/Container";

function Register() {
  const [accountType, setAccountType] = useState("candidate");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const { fullName, email, password, confirmPassword } = formData;

    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError(
      "Registration is not connected yet. Backend integration is coming next.",
    );
  };

  return (
    <section className="min-h-screen bg-slate-50 py-12 transition-colors duration-300 dark:bg-slate-950 sm:py-16">
      <Container>
        <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20 lg:grid-cols-2">
          {/* Left Side - Welcome Section */}
          <div className="relative hidden flex-col justify-between overflow-hidden bg-blue-600 p-10 text-white lg:flex">
            <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border-[40px] border-white/10" />
            <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full border-[50px] border-white/10" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-600">
                  <BriefcaseBusiness size={24} />
                </div>

                <span className="text-2xl font-extrabold tracking-tight">
                  HireHub
                </span>
              </div>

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

          {/* Right Side - Registration Form */}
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

            {/* Account Type Selection */}
            <div className="mt-8">
              <label className="mb-3 block text-sm font-semibold text-slate-700 dark:text-slate-300">
                I want to join as a
              </label>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setAccountType("candidate")}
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
            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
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
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
                  />
                </div>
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
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
                  />
                </div>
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
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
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

                <p className="mt-2 text-xs text-slate-400">
                  Use at least 8 characters for your password.
                </p>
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
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-12 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder:text-slate-500"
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
              </div>

              {/* Error Message */}
              {error && (
                <div
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400"
                >
                  {error}
                </div>
              )}

              {/* Terms */}
              <div className="flex items-start gap-3">
                <input
                  id="terms"
                  type="checkbox"
                  required
                  className="mt-1 h-4 w-4 shrink-0 rounded border-slate-300 accent-blue-600"
                />

                <label
                  htmlFor="terms"
                  className="text-xs leading-6 text-slate-500 dark:text-slate-400"
                >
                  I agree to the{" "}
                  <a
                    href="#terms"
                    className="font-semibold text-blue-600 dark:text-blue-400"
                  >
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a
                    href="#privacy"
                    className="font-semibold text-blue-600 dark:text-blue-400"
                  >
                    Privacy Policy
                  </a>
                  .
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-500/20"
              >
                Create Account
                <ArrowRight size={18} />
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
