import { supabase } from "../lib/supabase";
import { createNotification } from "./notificationService";

// Upload candidate resume to private Supabase Storage
export const uploadResume = async (file) => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;

  if (!user) {
    throw new Error("User is not authenticated.");
  }

  if (!file || file.type !== "application/pdf") {
    throw new Error("Please upload a PDF file.");
  }

  const MAX_FILE_SIZE = 5 * 1024 * 1024;

  if (file.size > MAX_FILE_SIZE) {
    throw new Error("Resume must be smaller than 5 MB.");
  }

  const filePath = `${user.id}/${Date.now()}-${file.name.replace(
    /[^a-zA-Z0-9._-]/g,
    "_",
  )}`;

  const { data, error } = await supabase.storage
    .from("candidate-resumes")
    .upload(filePath, file, {
      contentType: "application/pdf",
      upsert: false,
    });

  if (error) throw error;

  return data.path;
};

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

// Apply for a job and notify the candidate and recruiter
export const applyForJob = async ({
  jobId,
  coverLetter = "",
  resumeUrl,
  phone,
  portfolioUrl = "",
  githubUrl = "",
}) => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;

  if (!user) {
    throw new Error("User is not authenticated.");
  }

  if (!resumeUrl) {
    throw new Error("Please upload your resume.");
  }

  // Save the application first
  const { data, error } = await supabase
    .from("applications")
    .insert({
      candidate_id: user.id,
      job_id: jobId,
      cover_letter: coverLetter,
      resume_url: resumeUrl,
      phone,
      portfolio_url: portfolioUrl,
      github_url: githubUrl,
    })
    .select()
    .single();

  if (error) throw error;

  // Retrieve job information for both notifications
  let job = null;

  try {
    const { data: jobData, error: jobError } = await supabase
      .from("jobs")
      .select("id, title, company_name, recruiter_id")
      .eq("id", jobId)
      .single();

    if (jobError) throw jobError;

    job = jobData;
  } catch (jobError) {
    console.error(
      "Application submitted, but job notification details could not be retrieved:",
      jobError,
    );
  }

  const jobTitle = job?.title || "the job";

  // Notify the candidate
  try {
    await createNotification({
      userId: user.id,
      title: "Application Submitted",
      message: `Your application for ${jobTitle} has been submitted successfully.`,
      type: "application",
      link: "/candidate/applications",
    });
  } catch (notificationError) {
    console.error(
      "Application submitted, but candidate notification failed:",
      notificationError,
    );
  }

  // Notify the recruiter who owns the job
  if (job?.recruiter_id) {
    try {
      await createNotification({
        userId: job.recruiter_id,
        title: "New Job Application",
        message: `A new application has been received for ${jobTitle}.`,
        type: "new_application",
        link: `/recruiter/applicants/${data.id}`,
      });
    } catch (notificationError) {
      console.error(
        "Application submitted, but recruiter notification failed:",
        notificationError,
      );
    }
  }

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

// Get status history for a specific application
export const getApplicationStatusHistory = async (applicationId) => {
  const { data, error } = await supabase
    .from("application_status_history")
    .select("id, application_id, status, note, created_at")
    .eq("application_id", applicationId)
    .order("created_at", { ascending: true });

  if (error) throw error;

  return data || [];
};

// Get details of a specific candidate application
export const getApplicationDetails = async (applicationId) => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;

  if (!user) {
    throw new Error("You must be logged in to view this application.");
  }

  const { data, error } = await supabase
    .from("applications")
    .select(
      `
      id,
      job_id,
      candidate_id,
      cover_letter,
      resume_url,
      status,
      applied_at,
      updated_at,
      phone,
      portfolio_url,
      github_url,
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
    .eq("id", applicationId)
    .eq("candidate_id", user.id)
    .single();

  if (error) throw error;

  return data;
};

// Generate a secure temporary URL for an application resume
export const getApplicationResumeUrl = async (applicationId) => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;

  if (!user) {
    throw new Error("You must be logged in.");
  }

  // Only retrieve resumes belonging to the logged-in candidate
  const { data: application, error } = await supabase
    .from("applications")
    .select("resume_url")
    .eq("id", applicationId)
    .eq("candidate_id", user.id)
    .single();

  if (error) throw error;

  if (!application.resume_url) {
    throw new Error("No resume was submitted with this application.");
  }

  // Ensure the file belongs to this candidate's storage folder
  if (!application.resume_url.startsWith(`${user.id}/`)) {
    throw new Error("Invalid resume file path.");
  }

  const { data, error: urlError } = await supabase.storage
    .from("candidate-resumes")
    .createSignedUrl(application.resume_url, 60 * 10);

  if (urlError) throw urlError;

  return data.signedUrl;
};
