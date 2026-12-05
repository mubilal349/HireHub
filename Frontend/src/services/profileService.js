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

const RESUME_BUCKET = "candidate-resumes";
const MAX_RESUME_SIZE = 5 * 1024 * 1024;

// Upload resume and save its path in the candidate profile
export const uploadCandidateResume = async (file) => {
  const user = await getAuthenticatedUser();

  if (!file || file.type !== "application/pdf") {
    throw new Error("Please upload a PDF file.");
  }

  if (file.size > MAX_RESUME_SIZE) {
    throw new Error("Resume must be smaller than 5 MB.");
  }

  // Get the existing resume path
  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("resume_url")
    .eq("id", user.id)
    .single();

  if (profileError) throw profileError;

  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "_");
  const filePath = `${user.id}/${crypto.randomUUID()}-${safeName}`;

  // Upload the new resume
  const { data, error: uploadError } = await supabase.storage
    .from(RESUME_BUCKET)
    .upload(filePath, file, {
      contentType: "application/pdf",
      upsert: false,
    });

  if (uploadError) throw uploadError;

  // Save the new storage path in profiles
  const { error: updateError } = await supabase
    .from("profiles")
    .update({
      resume_url: data.path,
      updated_at: new Date().toISOString(),
    })
    .eq("id", user.id);

  if (updateError) {
    await supabase.storage.from(RESUME_BUCKET).remove([data.path]);
    throw updateError;
  }

  // Remove the previous resume after the new one is saved
  const oldPath = profile.resume_url;

  if (oldPath && oldPath !== data.path) {
    const { error: deleteError } = await supabase.storage
      .from(RESUME_BUCKET)
      .remove([oldPath]);

    if (deleteError) {
      console.error("Previous resume cleanup failed:", deleteError);
    }
  }

  return data.path;
};

// Generate a temporary URL for viewing/downloading the private resume
export const getCandidateResumeUrl = async (filePath) => {
  await getAuthenticatedUser();

  if (!filePath) {
    throw new Error("No resume has been uploaded.");
  }

  const { data, error } = await supabase.storage
    .from(RESUME_BUCKET)
    .createSignedUrl(filePath, 60 * 10);

  if (error) throw error;

  return data.signedUrl;
};

// Delete candidate resume
export const removeCandidateResume = async () => {
  const user = await getAuthenticatedUser();

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("resume_url")
    .eq("id", user.id)
    .single();

  if (profileError) throw profileError;

  if (!profile.resume_url) return;

  const filePath = profile.resume_url;

  if (!filePath.startsWith(`${user.id}/`)) {
    throw new Error("Invalid resume file path.");
  }

  // Clear the profile reference first
  const { error: updateError } = await supabase
    .from("profiles")
    .update({
      resume_url: null,
      updated_at: new Date().toISOString(),
    })
    .eq("id", user.id);

  if (updateError) throw updateError;

  const { error: deleteError } = await supabase.storage
    .from(RESUME_BUCKET)
    .remove([filePath]);

  if (deleteError) {
    console.error("Resume storage cleanup failed:", deleteError);
    throw new Error(
      "Resume was removed from your profile, but storage cleanup failed.",
    );
  }
};
