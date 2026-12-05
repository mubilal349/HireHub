import { supabase } from "../lib/supabase";

// Get authenticated recruiter
const getAuthenticatedRecruiter = async () => {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error) throw error;

  if (!user) {
    throw new Error("You must be logged in.");
  }

  const role = user.user_metadata?.role;

  if (role !== "recruiter") {
    throw new Error("Only recruiters can access this dashboard.");
  }

  return user;
};

// Get recruiter dashboard statistics
export const getRecruiterDashboardStats = async () => {
  const user = await getAuthenticatedRecruiter();

  // Get all jobs posted by this recruiter
  const { data: jobs, error: jobsError } = await supabase
    .from("jobs")
    .select("id, status")
    .eq("recruiter_id", user.id);

  if (jobsError) throw jobsError;

  const recruiterJobs = jobs || [];
  const jobIds = recruiterJobs.map((job) => job.id);

  const totalJobs = recruiterJobs.length;

  const activeJobs = recruiterJobs.filter(
    (job) => job.status === "active",
  ).length;

  // No applications if recruiter has not posted any jobs
  if (jobIds.length === 0) {
    return {
      totalJobs,
      activeJobs,
      totalApplications: 0,
      pendingApplications: 0,
      shortlistedApplications: 0,
      rejectedApplications: 0,
    };
  }

  // Get applications submitted for this recruiter's jobs
  const { data: applications, error: applicationsError } = await supabase
    .from("applications")
    .select("id, status")
    .in("job_id", jobIds);

  if (applicationsError) throw applicationsError;

  const recruiterApplications = applications || [];

  return {
    totalJobs,
    activeJobs,
    totalApplications: recruiterApplications.length,
    pendingApplications: recruiterApplications.filter(
      (application) => application.status === "pending",
    ).length,
    shortlistedApplications: recruiterApplications.filter(
      (application) => application.status === "shortlisted",
    ).length,
    rejectedApplications: recruiterApplications.filter(
      (application) => application.status === "rejected",
    ).length,
  };
};

// Get recent applications received by this recruiter
export const getRecentApplicants = async (limit = 5) => {
  const user = await getAuthenticatedRecruiter();

  const { data, error } = await supabase
    .from("applications")
    .select(
      `
      id,
      status,
      applied_at,
      cover_letter,
      candidate_id,
      jobs!inner (
        id,
        title,
        recruiter_id
      ),
      profiles!applications_candidate_id_fkey (
        id,
        full_name,
        email,
        avatar_url,
        headline
      )
    `,
    )
    .eq("jobs.recruiter_id", user.id)
    .order("applied_at", { ascending: false })
    .limit(limit);

  if (error) throw error;

  return data || [];
};

// Get recruiter's jobs
export const getMyRecruiterJobs = async () => {
  const user = await getAuthenticatedRecruiter();

  const { data, error } = await supabase
    .from("jobs")
    .select(
      `
      id,
      title,
      company_name,
      location,
      job_type,
      status,
      created_at,
      application_deadline
    `,
    )
    .eq("recruiter_id", user.id)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data || [];
};

// Get recruiter's company
export const getMyCompany = async () => {
  const user = await getAuthenticatedRecruiter();

  const { data, error } = await supabase
    .from("companies")
    .select("*")
    .eq("recruiter_id", user.id)
    .maybeSingle();

  if (error) throw error;

  return data;
};
