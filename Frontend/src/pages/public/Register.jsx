import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  ShieldCheck,
  Check,
  X,
  User,
  Mail,
} from "lucide-react";

import AuthLayout from "../../components/auth/AuthLayout";
import AuthHeader from "../../components/auth/AuthHeader";
import AuthInput from "../../components/auth/AuthInput";
import PasswordInput from "../../components/auth/PasswordInput";
import RoleSelector from "../../components/auth/RoleSelector";
import { registerUser } from "../../services/authService";

function Register() {
  const navigate = useNavigate();

  const [accountType, setAccountType] = useState("candidate");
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

    try {
      const { user, session } = await registerUser({
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        password: formData.password,
        role: accountType,
      });

      if (user && !session) {
        navigate("/verify-email", {
          replace: true,
          state: {
            email: formData.email.trim(),
          },
        });

        return;
      }

      if (user && session) {
        setMessage("Your account has been created successfully.");
        navigate("/login", { replace: true });
        return;
      }

      setMessage(
        "Registration submitted. Please check your email for further instructions.",
      );
    } catch (error) {
      console.error("Registration error:", error);
      setMessage(error.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthLayout maxWidth="max-w-5xl">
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
          {/* Authentication Header */}
          <AuthHeader
            title="Create your account"
            description="Join HireHub and take the next step in your professional journey."
          />

          <p className="mt-6 text-sm font-semibold text-blue-600 dark:text-blue-400">
            GET STARTED
          </p>

          {/* Account Type */}
          <div className="mt-7">
            <RoleSelector
              value={accountType}
              onChange={setAccountType}
              label="I want to join as a"
            />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
            {/* Full Name */}
            <AuthInput
              label="Full Name"
              name="fullName"
              type="text"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              error={errors.fullName}
              icon={User}
              required
              autoComplete="name"
            />

            {/* Email */}
            <AuthInput
              label="Email Address"
              name="email"
              type="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              icon={Mail}
              required
              autoComplete="email"
            />

            {/* Password */}
            <div className="space-y-3">
              <PasswordInput
                label="Password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                error={errors.password}
                required
                autoComplete="new-password"
              />

              {/* Password Strength */}
              <div id="password-requirements" className="space-y-2">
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
              label="Confirm Password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              error={errors.confirmPassword}
              required
              autoComplete="new-password"
            />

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
    </AuthLayout>
  );
}

export default Register;
