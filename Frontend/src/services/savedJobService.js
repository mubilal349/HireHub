import { supabase } from "../lib/supabase";

// Get all saved jobs for the logged-in candidate
export const getMySavedJobs = async () => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;

  if (!user) {
    throw new Error("User is not authenticated.");
  }

  const { data, error } = await supabase
    .from("saved_jobs")
    .select(
      `
      id,
      job_id,
      saved_at,
      jobs (
        id,
        title,
        company_name,
        location,
        job_type,
        salary_min,
        salary_max,
        salary_currency,
        experience_level,
        category,
        description
      )
    `,
    )
    .eq("candidate_id", user.id)
    .order("saved_at", { ascending: false });

  if (error) throw error;

  return data;
};

// Save a job
export const saveJob = async (jobId) => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;

  if (!user) {
    throw new Error("User is not authenticated.");
  }

  const { data, error } = await supabase
    .from("saved_jobs")
    .insert({
      candidate_id: user.id,
      job_id: jobId,
    })
    .select()
    .single();

  if (error) throw error;

  return data;
};

// Remove a saved job
export const removeSavedJob = async (jobId) => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;

  if (!user) {
    throw new Error("User is not authenticated.");
  }

  const { error } = await supabase
    .from("saved_jobs")
    .delete()
    .eq("candidate_id", user.id)
    .eq("job_id", jobId);

  if (error) throw error;
};

// Get the total number of saved jobs
export const getMySavedJobCount = async () => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;

  if (!user) {
    throw new Error("User is not authenticated.");
  }

  const { count, error } = await supabase
    .from("saved_jobs")
    .select("*", { count: "exact", head: true })
    .eq("candidate_id", user.id);

  if (error) throw error;

  return count ?? 0;
};
