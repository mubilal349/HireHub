import { BriefcaseBusiness, Building2 } from "lucide-react";

const roles = [
  {
    value: "candidate",
    label: "Candidate",
    description: "I'm looking for a job",
    icon: BriefcaseBusiness,
  },
  {
    value: "recruiter",
    label: "Recruiter",
    description: "I'm hiring talent",
    icon: Building2,
  },
];

function RoleSelector({
  value,
  onChange,
  label = "Choose account type",
  disabled = false,
}) {
  return (
    <div className="w-full space-y-3">
      <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
        {label}
      </p>

      <div className="grid grid-cols-2 gap-3">
        {roles.map((role) => {
          const Icon = role.icon;
          const isActive = value === role.value;

          return (
            <button
              key={role.value}
              type="button"
              onClick={() => onChange(role.value)}
              disabled={disabled}
              aria-pressed={isActive}
              className={`flex flex-col items-center gap-2 rounded-xl border p-4 text-center transition-all ${
                isActive
                  ? "border-blue-600 bg-blue-50 text-blue-700 ring-2 ring-blue-100 dark:border-blue-500 dark:bg-blue-950/40 dark:text-blue-400 dark:ring-blue-900/40"
                  : "border-slate-200 bg-white text-slate-600 hover:border-blue-300 hover:bg-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-700"
              } ${disabled ? "cursor-not-allowed opacity-60" : "cursor-pointer"}`}
            >
              <div
                className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                  isActive
                    ? "bg-blue-100 dark:bg-blue-900/50"
                    : "bg-slate-100 dark:bg-slate-800"
                }`}
              >
                <Icon size={22} />
              </div>

              <span className="text-sm font-bold">{role.label}</span>

              <span className="text-xs text-slate-500 dark:text-slate-400">
                {role.description}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default RoleSelector;
