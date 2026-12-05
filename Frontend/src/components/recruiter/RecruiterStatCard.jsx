import { ArrowUpRight } from "lucide-react";

function RecruiterStatCard({
  title,
  value,
  description,
  icon: Icon,
  iconColor = "text-blue-600",
  iconBackground = "bg-blue-100 dark:bg-blue-500/10",
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {title}
          </p>

          <h3 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            {value ?? 0}
          </h3>
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${iconBackground} ${iconColor}`}
        >
          {Icon && <Icon size={23} />}
        </div>
      </div>

      {description && (
        <div className="mt-4 flex items-center gap-2">
          <ArrowUpRight
            size={15}
            className="text-emerald-600 dark:text-emerald-400"
          />

          <p className="text-xs text-slate-500 dark:text-slate-400">
            {description}
          </p>
        </div>
      )}
    </div>
  );
}

export default RecruiterStatCard;
