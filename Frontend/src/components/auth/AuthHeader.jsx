import { BriefcaseBusiness, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

function AuthHeader({
  title,
  description,
  showBackLink = false,
  backLink = "/login",
  backLabel = "Back to Login",
}) {
  return (
    <div className="w-full space-y-6">
      <Link to="/" className="inline-flex items-center gap-2">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
          <BriefcaseBusiness size={23} />
        </div>

        <span className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          Hire<span className="text-blue-600">Hub</span>
        </span>
      </Link>

      <div className="space-y-2">
        {showBackLink && (
          <Link
            to={backLink}
            className="mb-3 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
          >
            <ArrowLeft size={16} />
            {backLabel}
          </Link>
        )}

        <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          {title}
        </h1>

        {description && (
          <p className="text-sm leading-6 text-slate-500 dark:text-slate-400">
            {description}
          </p>
        )}
      </div>
    </div>
  );
}

export default AuthHeader;
