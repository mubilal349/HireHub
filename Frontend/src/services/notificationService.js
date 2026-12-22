import { supabase } from "../lib/supabase";

// Get all notifications for the logged-in user
export const getMyNotifications = async () => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;
  if (!user) throw new Error("User is not authenticated.");

  const { data, error } = await supabase
    .from("notifications")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data || [];
};

// Get unread notification count
export const getUnreadNotificationCount = async () => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;
  if (!user) throw new Error("User is not authenticated.");

  const { count, error } = await supabase
    .from("notifications")
    .select("*", { count: "exact", head: true })
    .eq("user_id", user.id)
    .eq("is_read", false);

  if (error) throw error;

  return count || 0;
};

// Mark one notification as read
export const markNotificationAsRead = async (notificationId) => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;
  if (!user) throw new Error("User is not authenticated.");

  const { error } = await supabase
    .from("notifications")
    .update({ is_read: true })
    .eq("id", notificationId)
    .eq("user_id", user.id);

  if (error) throw error;
};

// Mark all notifications as read
export const markAllNotificationsAsRead = async () => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;
  if (!user) throw new Error("User is not authenticated.");

  const { error } = await supabase
    .from("notifications")
    .update({ is_read: true })
    .eq("user_id", user.id)
    .eq("is_read", false);

  if (error) throw error;
};

// Subscribe to real-time notification changes
export const subscribeToNotifications = (userId, callback) => {
  const channelName = `notifications-${userId}-${crypto.randomUUID()}`;
  const channel = supabase.channel(channelName);

  channel.on(
    "postgres_changes",
    {
      event: "*",
      schema: "public",
      table: "notifications",
      filter: `user_id=eq.${userId}`,
    },
    callback,
  );

  channel.subscribe((status, error) => {
    if (status === "CHANNEL_ERROR" || status === "TIMED_OUT") {
      console.error("Notification subscription failed:", status, error);
    }
  });

  return () => {
    supabase.removeChannel(channel);
  };
};

// Create a notification without requesting access to the recipient's row
export const createNotification = async ({
  userId,
  title,
  message,
  type = "general",
  link = null,
}) => {
  const { error } = await supabase.from("notifications").insert({
    user_id: userId,
    title,
    message,
    type,
    link,
  });

  if (error) {
    console.error("Notification insertion failed:", {
      userId,
      title,
      type,
      code: error.code,
      message: error.message,
      details: error.details,
      hint: error.hint,
    });

    throw error;
  }

  return true;
};
