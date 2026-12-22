import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  BriefcaseBusiness,
  PlusCircle,
  Users,
  Building2,
  Settings,
  Menu,
  X,
  LogOut,
  UserRound,
  ChevronRight,
} from "lucide-react";

import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";

import { supabase } from "../lib/supabase";
import ThemeToggle from "../components/common/ThemeToggle";
import BackToTop from "../components/common/BackToTop";
import NotificationBell from "../components/common/NotificationBell";

const navigation = [
  {
    name: "Dashboard",
    path: "/recruiter/dashboard",
    icon: LayoutDashboard,
    end: true,
  },
  {
    name: "Manage Jobs",
    path: "/recruiter/jobs",
    icon: BriefcaseBusiness,
  },
  {
    name: "Post a Job",
    path: "/recruiter/jobs/create",
    icon: PlusCircle,
  },
  {
    name: "Applications",
    path: "/recruiter/applications",
    icon: Users,
  },
  {
    name: "Company Profile",
    path: "/recruiter/company",
    icon: Building2,
  },
  {
    name: "Settings",
    path: "/recruiter/settings",
    icon: Settings,
  },
];

function RecruiterLayout() {
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    const getRecruiter = async () => {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error) {
        console.error("Unable to load recruiter:", error);
        return;
      }

      setUser(user);
    };

    getRecruiter();
  }, []);

  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      const { error } = await supabase.auth.signOut();

      if (error) throw error;

      navigate("/login", { replace: true });
    } catch (error) {
      console.error("Logout error:", error);
      setLoggingOut(false);
    }
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  const recruiterName =
    user?.user_metadata?.full_name || user?.email?.split("@")[0] || "Recruiter";

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-slate-200 bg-white transition-transform duration-300 dark:border-slate-800 dark:bg-slate-900 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-slate-200 px-6 dark:border-slate-800">
          <Link
            to="/recruiter/dashboard"
            onClick={closeSidebar}
            className="flex items-center gap-2"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
              <BriefcaseBusiness size={22} />
            </div>

            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
              Hire<span className="text-blue-600">Hub</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={closeSidebar}
            aria-label="Close sidebar"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
            Recruiter Workspace
          </p>

          <nav className="space-y-1.5">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  onClick={closeSidebar}
                  className={({ isActive }) =>
                    `group flex items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400"
                        : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="flex items-center gap-3">
                        <Icon size={19} />
                        {item.name}
                      </span>

                      {isActive && <ChevronRight size={16} />}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Recruiter Account */}
        <div className="border-t border-slate-200 p-4 dark:border-slate-800">
          <div className="mb-4 flex items-center gap-3 rounded-xl bg-slate-50 p-3 dark:bg-slate-800/60">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
              <UserRound size={20} />
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                {recruiterName}
              </p>

              <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                {user?.email || "Loading account..."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60 dark:text-red-400 dark:hover:bg-red-500/10"
          >
            <LogOut size={19} />
            {loggingOut ? "Logging out..." : "Logout"}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="min-h-screen lg:pl-72">
        {/* Header */}
        <header className="sticky top-0 z-[100] flex h-20 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-900/90 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open sidebar"
              className="rounded-xl p-2 text-slate-600 transition hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 lg:hidden"
            >
              <Menu size={22} />
            </button>

            <div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                Recruiter{" "}
                <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text font-extrabold tracking-tight text-transparent">
                  Portal
                </span>
              </p>

              <p className="hidden text-xs text-slate-500 dark:text-slate-400 sm:block">
                Manage your hiring activities
              </p>
            </div>
          </div>

          {/* Header Actions */}
          <div className="flex items-center gap-3">
            <NotificationBell />

            <ThemeToggle />

            <div className="relative hidden sm:block group">
              <button
                type="button"
                aria-label="Open profile menu"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-blue-700 transition hover:ring-4 hover:ring-blue-100 dark:bg-blue-500/10 dark:text-blue-400 dark:hover:ring-blue-500/10"
              >
                <UserRound size={18} />
              </button>

              {/* Profile Dropdown */}
              <div className="invisible absolute right-0 top-full z-50 w-64 translate-y-2 pt-3 opacity-0 transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl dark:border-slate-700 dark:bg-slate-900">
                  <div className="border-b border-slate-200 px-4 py-4 dark:border-slate-700">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-white">
                      {recruiterName}
                    </p>

                    <p className="mt-1 break-all text-xs text-slate-500 dark:text-slate-400">
                      {user?.email || "Loading email..."}
                    </p>
                  </div>

                  <Link
                    to="/recruiter/company"
                    className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    <UserRound size={17} />
                    Company Profile
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>

        <BackToTop />
      </div>
    </div>
  );
}

export default RecruiterLayout;
