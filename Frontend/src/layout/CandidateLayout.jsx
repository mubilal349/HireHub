import { useCallback, useEffect, useState } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  LayoutDashboard,
  Search,
  FileText,
  Bookmark,
  UserRound,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  CheckCheck,
  LoaderCircle,
} from "lucide-react";

import ThemeToggle from "../components/common/ThemeToggle";
import BackToTop from "../components/common/BackToTop";
import { supabase } from "../lib/supabase";
import { useAuth } from "../context/AuthContext";

import {
  getMyNotifications,
  markAllNotificationsAsRead,
  markNotificationAsRead,
  subscribeToNotifications,
} from "../services/notificationService";

function CandidateLayout() {
  const { user } = useAuth();

  const candidateName =
    user?.user_metadata?.full_name || user?.email?.split("@")[0] || "Candidate";

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const [notifications, setNotifications] = useState([]);
  const [notificationLoading, setNotificationLoading] = useState(true);
  const [notificationUpdating, setNotificationUpdating] = useState(false);

  const navigate = useNavigate();

  const navigation = [
    { name: "Dashboard", path: "/candidate/dashboard", icon: LayoutDashboard },
    { name: "Find Jobs", path: "/jobs", icon: Search },
    {
      name: "My Applications",
      path: "/candidate/applications",
      icon: FileText,
    },
    { name: "Saved Jobs", path: "/candidate/saved-jobs", icon: Bookmark },
    { name: "My Profile", path: "/candidate/profile", icon: UserRound },
    { name: "Settings", path: "/candidate/settings", icon: Settings },
  ];

  const unreadCount = notifications.filter(
    (notification) => !notification.is_read,
  ).length;

  const loadNotifications = useCallback(async () => {
    try {
      const data = await getMyNotifications();
      setNotifications(data);
    } catch (error) {
      console.error("Failed to load notifications:", error);
    } finally {
      setNotificationLoading(false);
    }
  }, []);

  useEffect(() => {
    let unsubscribe;
    let isMounted = true;

    const initializeNotifications = async () => {
      try {
        if (!user?.id) {
          if (isMounted) {
            setNotifications([]);
            setNotificationLoading(false);
          }
          return;
        }

        await loadNotifications();

        if (!isMounted) return;

        unsubscribe = subscribeToNotifications(user.id, () => {
          loadNotifications();
        });
      } catch (error) {
        console.error("Notification initialization failed:", error);

        if (isMounted) {
          setNotificationLoading(false);
        }
      }
    };

    initializeNotifications();

    return () => {
      isMounted = false;
      unsubscribe?.();
    };
  }, [user?.id, loadNotifications]);

  // Close dropdowns with Escape
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsNotificationOpen(false);
        setIsProfileOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const markAsRead = async (notificationId) => {
    try {
      await markNotificationAsRead(notificationId);

      setNotifications((previous) =>
        previous.map((notification) =>
          notification.id === notificationId
            ? { ...notification, is_read: true }
            : notification,
        ),
      );
    } catch (error) {
      console.error("Failed to mark notification as read:", error);
    }
  };

  const markAllAsRead = async () => {
    if (unreadCount === 0 || notificationUpdating) return;

    setNotificationUpdating(true);

    try {
      await markAllNotificationsAsRead();

      setNotifications((previous) =>
        previous.map((notification) => ({
          ...notification,
          is_read: true,
        })),
      );
    } catch (error) {
      console.error("Failed to mark all notifications as read:", error);
    } finally {
      setNotificationUpdating(false);
    }
  };

  const handleNotificationClick = async (notification) => {
    if (!notification.is_read) {
      await markAsRead(notification.id);
    }

    setIsNotificationOpen(false);

    if (notification.link) {
      navigate(notification.link);
    }
  };

  const formatNotificationDate = (date) => {
    if (!date) return "";

    return new Intl.DateTimeFormat("en", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(date));
  };

  const handleLogout = async () => {
    setIsLoggingOut(true);

    try {
      const { error } = await supabase.auth.signOut();

      if (error) throw error;

      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout error:", error);
      setIsLoggingOut(false);
    }
  };

  const closeSidebar = () => setIsSidebarOpen(false);

  return (
    <div className="min-h-screen overflow-x-clip bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={closeSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col border-r border-slate-200 bg-white transition-transform duration-300 dark:border-slate-800 dark:bg-slate-900 lg:translate-x-0 ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-slate-100 px-6 dark:border-slate-800">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
              <BriefcaseBusiness size={24} />
            </div>

            <span className="text-2xl font-extrabold tracking-tight">
              HireHub
            </span>
          </Link>

          <button
            onClick={closeSidebar}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={21} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-7">
          <p className="mb-4 px-3 text-xs font-bold uppercase tracking-wider text-slate-400">
            Workspace
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.name}
                  to={item.path}
                  end={item.path === "/candidate/dashboard"}
                  onClick={closeSidebar}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                      isActive
                        ? "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"
                        : "text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                    }`
                  }
                >
                  <Icon size={19} />
                  {item.name}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Footer */}
        <div className="shrink-0 border-t border-slate-100 p-4 dark:border-slate-800">
          <button
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-red-500 transition hover:bg-red-50 disabled:opacity-60 dark:hover:bg-red-500/10"
          >
            <LogOut size={19} />
            {isLoggingOut ? "Signing out..." : "Sign Out"}
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <div className="min-h-screen min-w-0 lg:pl-72">
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-20 min-w-0 items-center justify-between gap-2 border-b border-slate-200 bg-white/90 px-3 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/90 sm:px-6 lg:px-8">
          <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="shrink-0 rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu size={23} />
            </button>

            <div className="min-w-0">
              <p className="truncate text-xs font-bold text-slate-500 dark:text-slate-400 sm:text-sm">
                Welcome,{" "}
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text font-extrabold tracking-tight text-transparent">
                  {candidateName}
                </span>
              </p>

              <p className="hidden text-xs text-slate-400 sm:block">
                Manage your career journey
              </p>
            </div>
          </div>

          {/* Header Actions */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setIsNotificationOpen((previous) => !previous);
                  setIsProfileOpen(false);
                }}
                aria-label="Notifications"
                aria-expanded={isNotificationOpen}
                aria-haspopup="true"
                className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-100 sm:h-10 sm:w-10 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <Bell size={19} />

                {unreadCount > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-2 border-white bg-red-500 px-1 text-[10px] font-bold text-white dark:border-slate-900">
                    {unreadCount > 99 ? "99+" : unreadCount}
                  </span>
                )}
              </button>

              {/* Responsive Notification Dropdown */}
              {isNotificationOpen && (
                <>
                  <button
                    type="button"
                    aria-label="Close notifications"
                    onClick={() => setIsNotificationOpen(false)}
                    className="fixed inset-0 z-40 cursor-default bg-black/10 backdrop-blur-[1px]"
                  />

                  <div
                    className="
                      fixed left-3 right-3 top-[76px] z-50
                      mx-auto w-auto max-w-[420px]
                      overflow-hidden rounded-2xl border border-slate-200
                      bg-white shadow-2xl shadow-slate-900/15
                      dark:border-slate-700 dark:bg-slate-900
                      sm:absolute sm:left-auto sm:right-0 sm:top-full
                      sm:mt-3 sm:w-[min(400px,calc(100vw-3rem))]
                    "
                  >
                    {/* Dropdown Header */}
                    <div className="flex items-center justify-between gap-2 border-b border-slate-100 px-4 py-4 sm:px-5 dark:border-slate-800">
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                          Notifications
                        </h3>

                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {unreadCount > 0
                            ? `You have ${unreadCount} unread notifications`
                            : "You're all caught up!"}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={markAllAsRead}
                        disabled={unreadCount === 0 || notificationUpdating}
                        className="flex shrink-0 items-center gap-1.5 rounded-lg px-2 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-40 dark:text-blue-400 dark:hover:bg-blue-500/10"
                      >
                        {notificationUpdating ? (
                          <LoaderCircle size={15} className="animate-spin" />
                        ) : (
                          <CheckCheck size={15} />
                        )}
                        <span className="hidden xs:inline">Mark all read</span>
                        <span className="xs:hidden">Read all</span>
                      </button>
                    </div>

                    {/* Notification List */}
                    <div className="max-h-[min(65vh,480px)] overflow-y-auto overscroll-contain">
                      {notificationLoading ? (
                        <div className="flex items-center justify-center gap-2 px-5 py-10 text-sm text-slate-500">
                          <LoaderCircle
                            size={18}
                            className="animate-spin text-blue-600"
                          />
                          Loading notifications...
                        </div>
                      ) : notifications.length > 0 ? (
                        notifications.map((notification) => (
                          <div
                            key={notification.id}
                            className={`border-b border-slate-100 px-4 py-4 last:border-0 sm:px-5 dark:border-slate-800 ${
                              !notification.is_read
                                ? "bg-blue-50/60 dark:bg-blue-500/5"
                                : "bg-white dark:bg-slate-900"
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <div className="mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                                <Bell size={17} />
                              </div>

                              <div className="min-w-0 flex-1">
                                <div className="flex items-start justify-between gap-2">
                                  <h4 className="break-words text-sm font-bold text-slate-800 dark:text-white">
                                    {notification.title}
                                  </h4>

                                  {!notification.is_read && (
                                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                                  )}
                                </div>

                                <p className="mt-1 break-words text-xs leading-5 text-slate-600 dark:text-slate-400">
                                  {notification.message}
                                </p>

                                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                                  <span className="text-[11px] text-slate-400">
                                    {formatNotificationDate(
                                      notification.created_at,
                                    )}
                                  </span>

                                  {!notification.is_read && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        markAsRead(notification.id)
                                      }
                                      className="text-[11px] font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
                                    >
                                      Mark as read
                                    </button>
                                  )}
                                </div>

                                {notification.link && (
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleNotificationClick(notification)
                                    }
                                    className="mt-2 text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
                                  >
                                    View details
                                  </button>
                                )}
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="px-5 py-10 text-center">
                          <Bell
                            size={30}
                            className="mx-auto text-slate-300 dark:text-slate-600"
                          />

                          <p className="mt-3 text-sm font-semibold text-slate-700 dark:text-slate-300">
                            No notifications yet
                          </p>

                          <p className="mt-1 text-xs text-slate-400">
                            We'll notify you when something happens.
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Dropdown Footer */}
                    <div className="border-t border-slate-100 bg-slate-50 px-5 py-3 text-center dark:border-slate-800 dark:bg-slate-800/50">
                      <button
                        type="button"
                        onClick={() => setIsNotificationOpen(false)}
                        className="text-xs font-semibold text-slate-600 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                      >
                        Close notifications
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            <ThemeToggle />

            {/* Candidate Profile */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setIsProfileOpen((previous) => !previous);
                  setIsNotificationOpen(false);
                }}
                aria-label="Candidate profile"
                aria-expanded={isProfileOpen}
                aria-haspopup="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-600 sm:h-10 sm:w-10 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-500 dark:hover:bg-blue-500/10 dark:hover:text-blue-400"
              >
                <UserRound size={20} />
              </button>

              {isProfileOpen && (
                <>
                  <button
                    type="button"
                    aria-label="Close profile menu"
                    onClick={() => setIsProfileOpen(false)}
                    className="fixed inset-0 z-40 cursor-default"
                  />

                  <div
                    className="
                      fixed right-3 top-[76px] z-50 w-[min(280px,calc(100vw-1.5rem))]
                      rounded-2xl border border-slate-200 bg-white p-4
                      shadow-2xl shadow-slate-900/15
                      sm:absolute sm:right-0 sm:top-full sm:mt-3
                      dark:border-slate-700 dark:bg-slate-900
                    "
                  >
                    <div className="flex items-center gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                        <UserRound size={22} />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                          {candidateName}
                        </p>

                        <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                          {user?.email || "No email available"}
                        </p>
                      </div>
                    </div>

                    <Link
                      to="/candidate/profile"
                      onClick={() => setIsProfileOpen(false)}
                      className="mt-3 flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-blue-50 hover:text-blue-600 dark:text-slate-300 dark:hover:bg-blue-500/10 dark:hover:text-blue-400"
                    >
                      <UserRound size={17} />
                      My Profile
                    </Link>
                  </div>
                </>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="mx-auto w-full max-w-7xl p-3 sm:p-6 lg:p-8">
          <Outlet />
        </main>

        <BackToTop />
      </div>
    </div>
  );
}

export default CandidateLayout;
