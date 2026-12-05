import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, CheckCheck, LoaderCircle, X } from "lucide-react";

import {
  getMyNotifications,
  markAllNotificationsAsRead,
  markNotificationAsRead,
  subscribeToNotifications,
} from "../../services/notificationService";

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

    const initializeNotifications = async () => {
      try {
        const {
          data: { user },
          error,
        } = await (await import("../../lib/supabase")).supabase.auth.getUser();

        if (error) throw error;
        if (!user) return;

        await loadNotifications();

        unsubscribe = subscribeToNotifications(user.id, () => {
          loadNotifications();
        });
      } catch (error) {
        console.error("Notification initialization failed:", error);
        setLoading(false);
      }
    };

    initializeNotifications();

    return () => {
      unsubscribe?.();
    };
  }, [loadNotifications]);

  const handleMarkAsRead = async (notification) => {
    if (notification.is_read) {
      if (notification.link) navigate(notification.link);
      setIsOpen(false);
      return;
    }

    try {
      await markNotificationAsRead(notification.id);

      setNotifications((current) =>
        current.map((item) =>
          item.id === notification.id ? { ...item, is_read: true } : item,
        ),
      );

      if (notification.link) navigate(notification.link);
      setIsOpen(false);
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
    return new Intl.DateTimeFormat("en", {
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(date));
  };

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((current) => !current)}
        aria-label="Notifications"
        aria-expanded={isOpen}
        className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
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
          <button
            type="button"
            aria-label="Close notifications"
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 cursor-default"
          />

          <div className="absolute right-0 z-50 mt-3 w-[min(360px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-4 dark:border-slate-800">
              <div>
                <h3 className="font-semibold text-slate-900 dark:text-white">
                  Notifications
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {unreadCount} unread notifications
                </p>
              </div>

              <div className="flex items-center gap-2">
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={handleMarkAllAsRead}
                    disabled={updating}
                    title="Mark all as read"
                    className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50 disabled:opacity-50 dark:hover:bg-blue-950"
                  >
                    {updating ? (
                      <LoaderCircle size={17} className="animate-spin" />
                    ) : (
                      <CheckCheck size={17} />
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
                  aria-label="Close"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            <div className="max-h-[380px] overflow-y-auto">
              {loading ? (
                <div className="flex items-center justify-center py-10">
                  <LoaderCircle className="animate-spin text-blue-600" />
                </div>
              ) : notifications.length === 0 ? (
                <div className="px-5 py-10 text-center">
                  <Bell size={30} className="mx-auto mb-3 text-slate-400" />
                  <p className="font-medium text-slate-800 dark:text-white">
                    You're all caught up!
                  </p>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    New notifications will appear here.
                  </p>
                </div>
              ) : (
                notifications.map((notification) => (
                  <button
                    key={notification.id}
                    type="button"
                    onClick={() => handleMarkAsRead(notification)}
                    className={`flex w-full gap-3 border-b border-slate-100 px-4 py-4 text-left transition hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/60 ${
                      !notification.is_read
                        ? "bg-blue-50/60 dark:bg-blue-950/20"
                        : ""
                    }`}
                  >
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-blue-600">
                      {notification.is_read && (
                        <span className="invisible">Read</span>
                      )}
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-slate-900 dark:text-white">
                        {notification.title}
                      </span>

                      <span className="mt-1 block text-sm text-slate-600 dark:text-slate-400">
                        {notification.message}
                      </span>

                      <span className="mt-2 block text-xs text-slate-400">
                        {formatDate(notification.created_at)}
                      </span>
                    </span>
                  </button>
                ))
              )}
            </div>

            <div className="border-t border-slate-200 px-4 py-3 dark:border-slate-800">
              <p className="text-center text-xs text-slate-500 dark:text-slate-400">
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
