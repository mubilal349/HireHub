import { supabase } from "../lib/supabase";

// Fetch all active jobs
export const getAllJobs = async () => {
  const { data, error } = await supabase
    .from("jobs")
    .select("*")
    .eq("status", "active")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
};

// Fetch a single job by its UUID
export const getJobById = async (jobId) => {
  const { data, error } = await supabase
    .from("jobs")
    .select("*")
    .eq("id", jobId)
    .single();

  if (error) throw error;

  return data;
};
