import { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";

import Container from "../../components/layout/Container";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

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

    if (!formData.email.trim()) {
      newErrors.email = "Email address is required.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setMessage("");

    if (!validateForm()) return;

    setIsLoading(true);

    // Supabase authentication will be integrated in Phase 2.
    await new Promise((resolve) => setTimeout(resolve, 700));

    setMessage(
      "Your form is valid. Supabase authentication will be connected in the next phase.",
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
                  WELCOME BACK
                </span>

                <h1 className="mt-7 text-4xl font-extrabold leading-tight xl:text-5xl">
                  Your next career opportunity starts here.
                </h1>

                <p className="mt-6 max-w-sm text-sm leading-7 text-blue-100">
                  Sign in to discover opportunities, connect with employers, and
                  take the next step in your professional journey.
                </p>
              </div>
            </div>

            <div className="relative z-10 flex items-center gap-3 border-t border-white/20 pt-6">
              <ShieldCheck size={22} />
              <p className="text-sm text-blue-100">
                Your career journey, all in one place.
              </p>
            </div>
          </div>

          {/* Login Form */}
          <div className="p-6 sm:p-10 lg:p-12">
            {/* Mobile Logo */}
            <div className="mb-9 lg:hidden">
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
                WELCOME BACK
              </p>

              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                Sign in to your account
              </h2>

              <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                Enter your details below to access your HireHub account.
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate className="mt-9 space-y-6">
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
                    required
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
                <div className="mb-2 flex items-center justify-between">
                  <label
                    htmlFor="password"
                    className="text-sm font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Password
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-xs font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400"
                  >
                    Forgot Password?
                  </Link>
                </div>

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
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    minLength={8}
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={
                      errors.password ? "password-error" : undefined
                    }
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

                {errors.password && (
                  <p
                    id="password-error"
                    role="alert"
                    className="mt-2 text-xs text-red-500"
                  >
                    {errors.password}
                  </p>
                )}
              </div>

              {/* Remember Me */}
              <div className="flex items-center">
                <label className="flex cursor-pointer items-center gap-2.5">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(event) => setRememberMe(event.target.checked)}
                    className="h-4 w-4 rounded border-slate-300 accent-blue-600"
                  />

                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    Remember me
                  </span>
                </label>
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
                {isLoading ? "Please wait..." : "Sign In"}
                {!isLoading && <ArrowRight size={18} />}
              </button>
            </form>

            {/* Register Link */}
            <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-bold text-blue-600 transition hover:text-blue-700 dark:text-blue-400"
              >
                Create an account
              </Link>
            </p>

            {/* Terms */}
            <div className="mt-9 border-t border-slate-100 pt-6 text-center dark:border-slate-800">
              <p className="text-xs leading-6 text-slate-400">
                By signing in, you agree to HireHub's Terms of Service and
                Privacy Policy.
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Login;
