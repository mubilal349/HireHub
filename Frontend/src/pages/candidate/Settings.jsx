import { useState } from "react";
import {
  Settings as SettingsIcon,
  Bell,
  Mail,
  ShieldCheck,
  LockKeyhole,
  Eye,
  EyeOff,
  Save,
  BriefcaseBusiness,
  AlertCircle,
} from "lucide-react";

function Settings() {
  const [notifications, setNotifications] = useState({
    emailUpdates: true,
    applicationUpdates: true,
    jobAlerts: true,
    marketingEmails: false,
  });

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [showPasswords, setShowPasswords] = useState(false);
  const [message, setMessage] = useState("");

  const toggleNotification = (key) => {
    setNotifications((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  const handlePasswordChange = (event) => {
    const { name, value } = event.target;

    setPasswords((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handlePasswordSubmit = (event) => {
    event.preventDefault();
    setMessage("");

    if (!passwords.currentPassword || !passwords.newPassword) {
      setMessage("Please complete all password fields.");
      return;
    }

    if (passwords.newPassword.length < 8) {
      setMessage("Your new password must contain at least 8 characters.");
      return;
    }

    if (passwords.newPassword !== passwords.confirmPassword) {
      setMessage("Your new passwords do not match.");
      return;
    }

    setMessage(
      "Password validation successful. Connect the Supabase password update service to save it.",
    );

    setPasswords({
      currentPassword: "",
      newPassword: "",
      confirmPassword: "",
    });
  };

  const notificationOptions = [
    {
      key: "emailUpdates",
      title: "Email Notifications",
      description: "Receive general HireHub updates through email.",
    },
    {
      key: "applicationUpdates",
      title: "Application Updates",
      description: "Get notified when your application status changes.",
    },
    {
      key: "jobAlerts",
      title: "Job Alerts",
      description: "Receive notifications about relevant job opportunities.",
    },
    {
      key: "marketingEmails",
      title: "Product Updates",
      description: "Receive news, announcements, and platform updates.",
    },
  ];

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white";

  return (
    <div className="space-y-8">
      {/* Header */}
      <section>
        <p className="mb-2 text-sm font-medium text-blue-600 dark:text-blue-400">
          Candidate Portal
        </p>

        <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
          Settings
        </h1>

        <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
          Manage your account preferences and security.
        </p>
      </section>

      {/* Notification Settings */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
            <Bell size={21} />
          </div>

          <div>
            <h2 className="font-bold text-slate-900 dark:text-white">
              Notification Preferences
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Choose which notifications you want to receive.
            </p>
          </div>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {notificationOptions.map((option) => (
            <div
              key={option.key}
              className="flex items-center justify-between gap-4 py-5"
            >
              <div>
                <h3 className="text-sm font-semibold text-slate-900 dark:text-white">
                  {option.title}
                </h3>

                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {option.description}
                </p>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={notifications[option.key]}
                aria-label={option.title}
                onClick={() => toggleNotification(option.key)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                  notifications[option.key]
                    ? "bg-blue-600"
                    : "bg-slate-300 dark:bg-slate-700"
                }`}
              >
                <span
                  className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${
                    notifications[option.key] ? "left-6" : "left-1"
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Password Settings */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100 text-purple-600 dark:bg-purple-500/10 dark:text-purple-400">
            <LockKeyhole size={21} />
          </div>

          <div>
            <h2 className="font-bold text-slate-900 dark:text-white">
              Change Password
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Keep your account secure with a strong password.
            </p>
          </div>
        </div>

        <form onSubmit={handlePasswordSubmit} className="space-y-5">
          {[
            {
              label: "Current Password",
              name: "currentPassword",
            },
            {
              label: "New Password",
              name: "newPassword",
            },
            {
              label: "Confirm New Password",
              name: "confirmPassword",
            },
          ].map((field) => (
            <div key={field.name}>
              <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                {field.label}
              </label>

              <div className="relative">
                <input
                  type={showPasswords ? "text" : "password"}
                  name={field.name}
                  value={passwords[field.name]}
                  onChange={handlePasswordChange}
                  className={`${inputClass} pr-12`}
                  placeholder={`Enter ${field.label.toLowerCase()}`}
                  autoComplete="off"
                />

                <button
                  type="button"
                  onClick={() => setShowPasswords((previous) => !previous)}
                  aria-label={
                    showPasswords ? "Hide passwords" : "Show passwords"
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                >
                  {showPasswords ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
          ))}

          {message && (
            <div
              role="status"
              className="flex items-start gap-2 rounded-xl border border-blue-200 bg-blue-50 p-4 text-sm text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400"
            >
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              {message}
            </div>
          )}

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <Save size={17} />
            Update Password
          </button>
        </form>
      </section>

      {/* Account Security */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-600 dark:bg-green-500/10 dark:text-green-400">
            <ShieldCheck size={21} />
          </div>

          <div>
            <h2 className="font-bold text-slate-900 dark:text-white">
              Account Security
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Information about your account security.
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
            <div className="flex items-center gap-3">
              <Mail size={19} className="text-slate-500" />
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Email Verification
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Your email verification status
                </p>
              </div>
            </div>

            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 dark:bg-green-500/10 dark:text-green-400">
              Verified
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
            <div className="flex items-center gap-3">
              <BriefcaseBusiness size={19} className="text-slate-500" />
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Account Type
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Your HireHub account role
                </p>
              </div>
            </div>

            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
              Candidate
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Settings;
