import { supabase } from "../lib/supabase";

// Get all applications belonging to the logged-in candidate
export const getMyApplications = async () => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;

  if (!user) {
    throw new Error("User is not authenticated.");
  }

  const { data, error } = await supabase
    .from("applications")
    .select(
      `
      id,
      job_id,
      status,
      cover_letter,
      applied_at,
      jobs (
        id,
        title,
        company_name,
        location,
        job_type,
        salary_min,
        salary_max,
        salary_currency
      )
    `,
    )
    .eq("candidate_id", user.id)
    .order("applied_at", { ascending: false });

  if (error) throw error;

  return data;
};

// Apply for a job
export const applyForJob = async ({
  jobId,
  coverLetter = "",
  resumeUrl = null,
}) => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;

  if (!user) {
    throw new Error("User is not authenticated.");
  }

  const { data, error } = await supabase
    .from("applications")
    .insert({
      candidate_id: user.id,
      job_id: jobId,
      cover_letter: coverLetter,
      resume_url: resumeUrl,
    })
    .select()
    .single();

  if (error) throw error;

  return data;
};

// Get the total number of applications
export const getMyApplicationCount = async () => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;

  if (!user) {
    throw new Error("User is not authenticated.");
  }

  const { count, error } = await supabase
    .from("applications")
    .select("*", { count: "exact", head: true })
    .eq("candidate_id", user.id);

  if (error) throw error;

  return count ?? 0;
};

// Get the number of shortlisted applications
export const getMyShortlistedCount = async () => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;

  if (!user) {
    throw new Error("User is not authenticated.");
  }

  const { count, error } = await supabase
    .from("applications")
    .select("*", { count: "exact", head: true })
    .eq("candidate_id", user.id)
    .eq("status", "shortlisted");

  if (error) throw error;

  return count ?? 0;
};
