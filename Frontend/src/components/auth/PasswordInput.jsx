import { useState } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";

function PasswordInput({
  label = "Password",
  name = "password",
  value,
  onChange,
  placeholder = "Enter your password",
  error,
  required = false,
  disabled = false,
  autoComplete = "current-password",
}) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="w-full space-y-2">
      {label && (
        <label
          htmlFor={name}
          className="block text-sm font-semibold text-slate-700 dark:text-slate-200"
        >
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}

      <div
        className={`flex items-center gap-3 rounded-xl border bg-white px-4 transition-all dark:bg-slate-900 ${
          error
            ? "border-red-500 focus-within:ring-2 focus-within:ring-red-100 dark:focus-within:ring-red-900/30"
            : "border-slate-200 focus-within:border-blue-500 focus-within:ring-2 focus-within:ring-blue-100 dark:border-slate-700 dark:focus-within:ring-blue-900/30"
        } ${disabled ? "cursor-not-allowed opacity-60" : ""}`}
      >
        <LockKeyhole size={19} className="shrink-0 text-slate-400" />

        <input
          id={name}
          name={name}
          type={showPassword ? "text" : "password"}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${name}-error` : undefined}
          className="w-full bg-transparent py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 dark:text-white dark:placeholder:text-slate-500"
        />

        <button
          type="button"
          onClick={() => setShowPassword((current) => !current)}
          disabled={disabled}
          aria-label={showPassword ? "Hide password" : "Show password"}
          className="shrink-0 text-slate-400 transition-colors hover:text-slate-700 dark:hover:text-slate-200"
        >
          {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
        </button>
      </div>

      {error && (
        <p id={`${name}-error`} className="text-xs font-medium text-red-500">
          {error}
        </p>
      )}
    </div>
  );
}

export default PasswordInput;
