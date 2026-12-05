import { supabase } from "../lib/supabase";

// Get the currently logged-in user's profile
export const getMyProfile = async () => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;

  if (!user) {
    throw new Error("User is not authenticated.");
  }

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error) throw error;

  return data;
};

// Update the currently logged-in user's profile
export const updateMyProfile = async (profileData) => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;

  if (!user) {
    throw new Error("User is not authenticated.");
  }

  const allowedFields = [
    "full_name",
    "phone",
    "avatar_url",
    "headline",
    "bio",
    "skills",
    "resume_url",
    "location",
  ];

  const updates = Object.fromEntries(
    Object.entries(profileData).filter(([key]) => allowedFields.includes(key)),
  );

  const { data, error } = await supabase
    .from("profiles")
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq("id", user.id)
    .select()
    .single();

  if (error) throw error;

  return data;
};
