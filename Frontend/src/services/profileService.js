import { supabase } from "../lib/supabase";

// Get authenticated user
const getAuthenticatedUser = async () => {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) throw error;

  if (!user) {
    throw new Error("User is not authenticated.");
  }

  return user;
};

// Get candidate profile
export const getMyProfile = async () => {
  const user = await getAuthenticatedUser();

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user.id)
    .single();

  if (error) throw error;

  return {
    ...data,
    email: user.email ?? "",
  };
};

// Update candidate profile
export const updateMyProfile = async (profileData) => {
  const user = await getAuthenticatedUser();

  const allowedFields = [
    "full_name",
    "phone",
    "avatar_url",
    "headline",
    "bio",
    "skills",
    "resume_url",
    "location",
    "education",
    "institution",
    "experience",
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

  return {
    ...data,
    email: user.email ?? "",
  };
};

// Extract storage path from an avatar URL
const getAvatarPath = (avatarUrl, userId) => {
  if (!avatarUrl) return null;

  try {
    const url = new URL(avatarUrl);
    const marker = "/candidate-avatars/";

    const index = url.pathname.indexOf(marker);

    if (index === -1) return null;

    const path = decodeURIComponent(url.pathname.slice(index + marker.length));

    if (!path.startsWith(`${userId}/`)) {
      return null;
    }

    return path;
  } catch {
    return null;
  }
};

// Upload candidate profile image
export const uploadProfileAvatar = async (file) => {
  const user = await getAuthenticatedUser();

  const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

  if (!allowedTypes.includes(file.type)) {
    throw new Error("Only JPG, PNG, and WEBP images are allowed.");
  }

  if (file.size > 2 * 1024 * 1024) {
    throw new Error("Profile image must be smaller than 2 MB.");
  }

  const extensionMap = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
  };

  const filePath = `${user.id}/${crypto.randomUUID()}.${extensionMap[file.type]}`;

  // Get previous profile image
  const { data: existingProfile, error: profileError } = await supabase
    .from("profiles")
    .select("avatar_url")
    .eq("id", user.id)
    .single();

  if (profileError) throw profileError;

  // Upload new image
  const { error: uploadError } = await supabase.storage
    .from("candidate-avatars")
    .upload(filePath, file, {
      contentType: file.type,
      upsert: false,
    });

  if (uploadError) throw uploadError;

  // Generate public URL
  const { data: publicUrlData } = supabase.storage
    .from("candidate-avatars")
    .getPublicUrl(filePath);

  const avatarUrl = publicUrlData.publicUrl;

  // Save avatar URL in profiles table
  const { error: updateError } = await supabase
    .from("profiles")
    .update({
      avatar_url: avatarUrl,
      updated_at: new Date().toISOString(),
    })
    .eq("id", user.id);

  if (updateError) {
    await supabase.storage.from("candidate-avatars").remove([filePath]);

    throw updateError;
  }

  // Delete previous image after successful replacement
  const oldPath = getAvatarPath(existingProfile.avatar_url, user.id);

  if (oldPath && oldPath !== filePath) {
    const { error: cleanupError } = await supabase.storage
      .from("candidate-avatars")
      .remove([oldPath]);

    if (cleanupError) {
      console.error("Previous avatar cleanup failed:", cleanupError);
    }
  }

  return avatarUrl;
};

// Remove candidate profile image
export const removeProfileAvatar = async () => {
  const user = await getAuthenticatedUser();

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("avatar_url")
    .eq("id", user.id)
    .single();

  if (profileError) throw profileError;

  if (!profile.avatar_url) return;

  const oldPath = getAvatarPath(profile.avatar_url, user.id);

  if (!oldPath) {
    throw new Error("Invalid profile image path.");
  }

  // Clear profile URL
  const { error: updateError } = await supabase
    .from("profiles")
    .update({
      avatar_url: null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", user.id);

  if (updateError) throw updateError;

  // Remove image from storage
  const { error: deleteError } = await supabase.storage
    .from("candidate-avatars")
    .remove([oldPath]);

  if (deleteError) {
    console.error(
      "Avatar removed from profile, but storage cleanup failed:",
      deleteError,
    );
  }
};
