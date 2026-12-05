import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

import AuthLayout from "../../components/auth/AuthLayout";
import AuthHeader from "../../components/auth/AuthHeader";
import AuthInput from "../../components/auth/AuthInput";
import PasswordInput from "../../components/auth/PasswordInput";
import { loginUser } from "../../services/authService";

function Login() {
  const navigate = useNavigate();

  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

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
    setSuccessMessage("");

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const { user, session } = await loginUser({
        email: formData.email.trim(),
        password: formData.password,
      });

      if (!user || !session) {
        throw new Error("Unable to establish your login session.");
      }

      const role = user.user_metadata?.role;

      console.log("Logged-in user:", user);
      console.log("User metadata:", user.user_metadata);
      console.log("User role:", role);

      let dashboard;

      if (role === "candidate") {
        dashboard = "/candidate/dashboard";
      } else if (role === "recruiter") {
        dashboard = "/recruiter/dashboard";
      } else if (role === "admin") {
        dashboard = "/admin/dashboard";
      } else {
        setMessage("Your account role is missing. Please contact support.");
        return;
      }

      setSuccessMessage("Login successful! Redirecting to your dashboard...");

      setTimeout(() => {
        navigate(dashboard, { replace: true });
      }, 3000);
    } catch (error) {
      console.error("Login error:", error);

      setMessage(error.message || "Unable to sign in. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout maxWidth="max-w-5xl">
      {/* Success Notification */}
      {successMessage && (
        <div
          role="status"
          className="fixed left-1/2 top-5 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center gap-3 rounded-xl border border-green-200 bg-green-50 px-5 py-4 text-sm font-medium text-green-700 shadow-lg dark:border-green-500/20 dark:bg-slate-900 dark:text-green-400"
        >
          <CheckCircle2 size={20} className="shrink-0" />
          {successMessage}
        </div>
      )}

      <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-900 dark:shadow-black/20 lg:grid-cols-2">
        {/* Welcome Section */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-blue-600 p-10 text-white lg:flex">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border-[40px] border-white/10" />
          <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full border-[50px] border-white/10" />

          <div className="relative z-10">
            <div to="/" className="inline-flex items-center gap-2">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-blue-600">
                <BriefcaseBusiness size={24} />
              </div>

              <span className="text-2xl font-extrabold tracking-tight">
                HireHub
              </span>
            </div>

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
          {/* Authentication Header */}
          <AuthHeader
            title="Sign in to your account"
            description="Enter your details below to access your HireHub account."
          />

          <p className="mt-6 text-sm font-semibold text-blue-600 dark:text-blue-400">
            WELCOME BACK
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-6">
            {/* Email */}
            <AuthInput
              label="Email Address"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              required
              autoComplete="email"
              icon={null}
            />

            {/* Password */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-700 dark:text-slate-200">
                  Password <span className="text-red-500">*</span>
                </span>

                <Link
                  to="/forgot-password"
                  className="text-xs font-semibold text-blue-600 transition hover:text-blue-700 dark:text-blue-400"
                >
                  Forgot Password?
                </Link>
              </div>

              <PasswordInput
                label=""
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                error={errors.password}
                required
                autoComplete="current-password"
              />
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
                role="alert"
                className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400"
              >
                {message}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading || Boolean(successMessage)}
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
              By signing in, you agree to HireHub's Terms of Service and Privacy
              Policy.
            </p>
          </div>
        </div>
      </div>
    </AuthLayout>
  );
}

export default Login;
