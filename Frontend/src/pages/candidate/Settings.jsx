import { useEffect, useState } from "react";
import {
  Bell,
  Mail,
  ShieldCheck,
  LockKeyhole,
  Eye,
  EyeOff,
  Save,
  BriefcaseBusiness,
  AlertCircle,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";

import { supabase } from "../../lib/supabase";
import { getMyProfile } from "../../services/profileService";

const DEFAULT_NOTIFICATIONS = {
  emailUpdates: true,
  applicationUpdates: true,
  jobAlerts: true,
  marketingEmails: false,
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

function Settings() {
  const [notifications, setNotifications] = useState(DEFAULT_NOTIFICATIONS);

  const [passwords, setPasswords] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [account, setAccount] = useState({
    email: "",
    verified: false,
    role: "candidate",
  });

  const [loading, setLoading] = useState(true);
  const [savingNotification, setSavingNotification] = useState(false);
  const [updatingPassword, setUpdatingPassword] = useState(false);
  const [showPasswords, setShowPasswords] = useState(false);

  const [notificationMessage, setNotificationMessage] = useState({
    type: "",
    text: "",
  });

  const [passwordMessage, setPasswordMessage] = useState({
    type: "",
    text: "",
  });

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white";

  // Load actual account and notification information
  useEffect(() => {
    let isMounted = true;

    const loadSettings = async () => {
      try {
        setLoading(true);

        const [
          {
            data: { user },
            error: authError,
          },
          profile,
        ] = await Promise.all([supabase.auth.getUser(), getMyProfile()]);

        if (authError) throw authError;
        if (!user) throw new Error("User is not authenticated.");

        if (!isMounted) return;

        setAccount({
          email: user.email ?? "",
          verified: Boolean(user.email_confirmed_at || user.confirmed_at),
          role: user.user_metadata?.role || "candidate",
        });

        setNotifications({
          ...DEFAULT_NOTIFICATIONS,
          ...(profile.notification_preferences || {}),
        });
      } catch (error) {
        console.error("Settings loading error:", error);

        if (isMounted) {
          setNotificationMessage({
            type: "error",
            text: error.message || "Unable to load your settings.",
          });
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    loadSettings();

    return () => {
      isMounted = false;
    };
  }, []);

  // Save notification preferences to Supabase
  const toggleNotification = async (key) => {
    if (savingNotification) return;

    const previousNotifications = notifications;

    const updatedNotifications = {
      ...previousNotifications,
      [key]: !previousNotifications[key],
    };

    setNotifications(updatedNotifications);
    setSavingNotification(true);

    setNotificationMessage({
      type: "",
      text: "",
    });

    try {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;
      if (!user) throw new Error("User is not authenticated.");

      const { error } = await supabase
        .from("profiles")
        .update({
          notification_preferences: updatedNotifications,
          updated_at: new Date().toISOString(),
        })
        .eq("id", user.id);

      if (error) throw error;

      setNotificationMessage({
        type: "success",
        text: "Notification preferences saved successfully.",
      });
    } catch (error) {
      console.error("Notification update error:", error);

      setNotifications(previousNotifications);

      setNotificationMessage({
        type: "error",
        text: error.message || "Unable to save notification preferences.",
      });
    } finally {
      setSavingNotification(false);
    }
  };

  const handlePasswordChange = (event) => {
    const { name, value } = event.target;

    setPasswords((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Verify current password and update it through Supabase Auth
  const handlePasswordSubmit = async (event) => {
    event.preventDefault();

    setPasswordMessage({
      type: "",
      text: "",
    });

    const { currentPassword, newPassword, confirmPassword } = passwords;

    if (!currentPassword || !newPassword || !confirmPassword) {
      setPasswordMessage({
        type: "error",
        text: "Please complete all password fields.",
      });
      return;
    }

    if (newPassword.length < 8) {
      setPasswordMessage({
        type: "error",
        text: "Your new password must contain at least 8 characters.",
      });
      return;
    }

    if (newPassword === currentPassword) {
      setPasswordMessage({
        type: "error",
        text: "Your new password must be different from your current password.",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordMessage({
        type: "error",
        text: "Your new passwords do not match.",
      });
      return;
    }

    if (!account.email) {
      setPasswordMessage({
        type: "error",
        text: "Your account email could not be found.",
      });
      return;
    }

    try {
      setUpdatingPassword(true);

      // Reauthenticate using the current password
      const { error: verificationError } =
        await supabase.auth.signInWithPassword({
          email: account.email,
          password: currentPassword,
        });

      if (verificationError) {
        throw new Error("Your current password is incorrect.");
      }

      // Update authenticated user's password
      const { error: updateError } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (updateError) throw updateError;

      setPasswords({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });

      setPasswordMessage({
        type: "success",
        text: "Your password has been updated successfully.",
      });
    } catch (error) {
      console.error("Password update error:", error);

      setPasswordMessage({
        type: "error",
        text: error.message || "Unable to update your password.",
      });
    } finally {
      setUpdatingPassword(false);
    }
  };

  const messageClass = (type) =>
    type === "success"
      ? "border-green-200 bg-green-50 text-green-700 dark:border-green-500/20 dark:bg-green-500/10 dark:text-green-400"
      : "border-red-200 bg-red-50 text-red-700 dark:border-red-500/20 dark:bg-red-500/10 dark:text-red-400";

  if (loading) {
    return (
      <div className="flex min-h-[350px] items-center justify-center">
        <LoaderCircle className="animate-spin text-blue-600" size={32} />
      </div>
    );
  }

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

        {notificationMessage.text && (
          <div
            role="status"
            className={`mb-4 flex items-start gap-2 rounded-xl border p-4 text-sm ${messageClass(
              notificationMessage.type,
            )}`}
          >
            {notificationMessage.type === "success" ? (
              <CheckCircle2 size={18} className="shrink-0" />
            ) : (
              <AlertCircle size={18} className="shrink-0" />
            )}
            {notificationMessage.text}
          </div>
        )}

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
                disabled={savingNotification}
                onClick={() => toggleNotification(option.key)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition disabled:cursor-not-allowed disabled:opacity-60 ${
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

        {savingNotification && (
          <p className="mt-3 flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <LoaderCircle size={14} className="animate-spin" />
            Saving preferences...
          </p>
        )}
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
              autoComplete: "current-password",
            },
            {
              label: "New Password",
              name: "newPassword",
              autoComplete: "new-password",
            },
            {
              label: "Confirm New Password",
              name: "confirmPassword",
              autoComplete: "new-password",
            },
          ].map((field) => (
            <div key={field.name}>
              <label
                htmlFor={field.name}
                className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300"
              >
                {field.label}
              </label>

              <div className="relative">
                <input
                  id={field.name}
                  type={showPasswords ? "text" : "password"}
                  name={field.name}
                  value={passwords[field.name]}
                  onChange={handlePasswordChange}
                  className={`${inputClass} pr-12`}
                  placeholder={`Enter ${field.label.toLowerCase()}`}
                  autoComplete={field.autoComplete}
                  required
                  minLength={field.name !== "currentPassword" ? 8 : undefined}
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

          {passwordMessage.text && (
            <div
              role="status"
              className={`flex items-start gap-2 rounded-xl border p-4 text-sm ${messageClass(
                passwordMessage.type,
              )}`}
            >
              {passwordMessage.type === "success" ? (
                <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
              ) : (
                <AlertCircle size={18} className="mt-0.5 shrink-0" />
              )}
              {passwordMessage.text}
            </div>
          )}

          <button
            type="submit"
            disabled={updatingPassword}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {updatingPassword ? (
              <LoaderCircle size={17} className="animate-spin" />
            ) : (
              <Save size={17} />
            )}

            {updatingPassword ? "Updating..." : "Update Password"}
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
          {/* Email Verification */}
          <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
            <div className="flex items-center gap-3">
              <Mail size={19} className="text-slate-500" />

              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Email Verification
                </p>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {account.email}
                </p>
              </div>
            </div>

            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                account.verified
                  ? "bg-green-100 text-green-700 dark:bg-green-500/10 dark:text-green-400"
                  : "bg-amber-100 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
              }`}
            >
              {account.verified ? "Verified" : "Not Verified"}
            </span>
          </div>

          {/* Account Type */}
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

            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold capitalize text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
              {account.role}
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Settings;
