import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, CheckCheck, LoaderCircle, X } from "lucide-react";

import {
  getMyNotifications,
  markAllNotificationsAsRead,
  markNotificationAsRead,
  subscribeToNotifications,
} from "../../services/notificationService";

import { supabase } from "../../lib/supabase";

const NotificationBell = () => {
  const navigate = useNavigate();

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [updating, setUpdating] = useState(false);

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
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let unsubscribe;
    let isMounted = true;

    const initializeNotifications = async () => {
      try {
        const {
          data: { user },
          error,
        } = await supabase.auth.getUser();

        if (error) throw error;

        if (!user || !isMounted) {
          if (isMounted) setLoading(false);
          return;
        }

        await loadNotifications();

        if (!isMounted) return;

        unsubscribe = subscribeToNotifications(user.id, () => {
          loadNotifications();
        });
      } catch (error) {
        console.error("Notification initialization failed:", error);

        if (isMounted) setLoading(false);
      }
    };

    initializeNotifications();

    return () => {
      isMounted = false;
      unsubscribe?.();
    };
  }, [loadNotifications]);

  // Close dropdown using Escape
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const handleMarkAsRead = async (notification) => {
    try {
      if (!notification.is_read) {
        await markNotificationAsRead(notification.id);

        setNotifications((current) =>
          current.map((item) =>
            item.id === notification.id ? { ...item, is_read: true } : item,
          ),
        );
      }

      setIsOpen(false);

      if (notification.link) {
        navigate(notification.link);
      }
    } catch (error) {
      console.error("Failed to mark notification as read:", error);
    }
  };

  const handleMarkAllAsRead = async () => {
    if (!unreadCount || updating) return;

    setUpdating(true);

    try {
      await markAllNotificationsAsRead();

      setNotifications((current) =>
        current.map((item) => ({ ...item, is_read: true })),
      );
    } catch (error) {
      console.error("Failed to mark all notifications as read:", error);
    } finally {
      setUpdating(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return "";

    return new Intl.DateTimeFormat("en", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(date));
  };

  return (
    <div className="relative z-[110]">
      {/* Notification Button */}
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-label="Notifications"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
      >
        <Bell size={19} />

        {unreadCount > 0 && (
          <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] font-bold text-white">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          {/* Mobile and desktop backdrop */}
          <button
            type="button"
            aria-label="Close notifications"
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 cursor-default bg-slate-950/10 backdrop-blur-[1px]"
          />

          {/* Responsive Dropdown */}
          <div
            role="dialog"
            aria-label="Notifications"
            className="
              fixed left-3 right-3 top-[76px] z-50
              mx-auto w-auto max-w-[420px]
              overflow-hidden rounded-2xl
              border border-slate-200 bg-white
              shadow-2xl shadow-slate-900/15
              dark:border-slate-800 dark:bg-slate-900
              sm:absolute sm:left-auto sm:right-0 sm:top-full
              sm:mt-3 sm:w-[min(400px,calc(100vw-3rem))]
              sm:max-w-none
            "
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-4 py-4 sm:px-5 dark:border-slate-800">
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                  Notifications
                </h3>

                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {unreadCount > 0
                    ? `${unreadCount} unread notifications`
                    : "You're all caught up!"}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={handleMarkAllAsRead}
                    disabled={updating}
                    title="Mark all as read"
                    aria-label="Mark all notifications as read"
                    className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50 disabled:opacity-50 dark:text-blue-400 dark:hover:bg-blue-950"
                  >
                    {updating ? (
                      <LoaderCircle size={18} className="animate-spin" />
                    ) : (
                      <CheckCheck size={18} />
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 dark:hover:bg-slate-800"
                  aria-label="Close notifications"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Notification List */}
            <div className="max-h-[min(65vh,480px)] overflow-y-auto overscroll-contain sm:max-h-[420px]">
              {loading ? (
                <div className="flex items-center justify-center gap-2 py-12 text-sm text-slate-500">
                  <LoaderCircle
                    size={20}
                    className="animate-spin text-blue-600"
                  />
                  Loading notifications...
                </div>
              ) : notifications.length === 0 ? (
                <div className="px-5 py-12 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400 dark:bg-slate-800">
                    <Bell size={24} />
                  </div>

                  <p className="mt-3 text-sm font-semibold text-slate-800 dark:text-white">
                    You're all caught up!
                  </p>

                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    New notifications will appear here.
                  </p>
                </div>
              ) : (
                notifications.map((notification) => (
                  <button
                    key={notification.id}
                    type="button"
                    onClick={() => handleMarkAsRead(notification)}
                    className={`flex w-full items-start gap-3 border-b border-slate-100 px-4 py-4 text-left transition last:border-0 hover:bg-slate-50 sm:px-5 dark:border-slate-800 dark:hover:bg-slate-800/60 ${
                      !notification.is_read
                        ? "bg-blue-50/60 dark:bg-blue-950/20"
                        : ""
                    }`}
                  >
                    {/* Notification Indicator */}
                    <span
                      className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${
                        notification.is_read
                          ? "bg-slate-300 dark:bg-slate-600"
                          : "bg-blue-600"
                      }`}
                    />

                    {/* Notification Content */}
                    <span className="min-w-0 flex-1">
                      <span className="block break-words text-sm font-semibold text-slate-900 dark:text-white">
                        {notification.title}
                      </span>

                      <span className="mt-1 block break-words text-xs leading-5 text-slate-600 sm:text-sm dark:text-slate-400">
                        {notification.message}
                      </span>

                      <span className="mt-2 block text-[11px] text-slate-400">
                        {formatDate(notification.created_at)}
                      </span>
                    </span>

                    {!notification.is_read && (
                      <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-600" />
                    )}
                  </button>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-slate-800/40">
              <p className="text-center text-[11px] text-slate-500 dark:text-slate-400">
                You're viewing your latest notifications
              </p>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default NotificationBell;
