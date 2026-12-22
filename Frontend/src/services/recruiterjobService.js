import { supabase } from "../lib/supabase";

const JOB_STATUSES = ["active", "draft", "closed"];

const JOB_SELECT = "*";

// Verify the authenticated user and recruiter role from profiles.
const getAuthenticatedRecruiter = async () => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) throw authError;

  if (!user) {
    throw new Error("You must be logged in.");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profileError) throw profileError;

  if (profile.role !== "recruiter") {
    throw new Error("Only recruiters can manage jobs.");
  }

  return user;
};

// Get the authenticated recruiter's company.
const getRecruiterCompany = async (userId) => {
  const { data: company, error } = await supabase
    .from("companies")
    .select("id, company_name")
    .eq("recruiter_id", userId)
    .maybeSingle();

  if (error) throw error;

  if (!company) {
    throw new Error("Please create your company profile before managing jobs.");
  }

  return company;
};

// Validate and normalize salary values.
const normalizeSalary = (value, fieldName) => {
  if (value === "" || value === null || value === undefined) {
    return null;
  }

  const amount = Number(value);

  if (!Number.isFinite(amount) || amount < 0) {
    throw new Error(`${fieldName} must be a valid non-negative amount.`);
  }

  return amount;
};

// Validate status.
const validateStatus = (status) => {
  if (!JOB_STATUSES.includes(status)) {
    throw new Error("Job status must be active, draft, or closed.");
  }

  return status;
};

// Build a safe database payload using only supported jobs columns.
const buildJobPayload = (jobData, companyName, fallbackStatus = "draft") => {
  const title = jobData.title?.trim();
  const description = jobData.description?.trim();
  const jobType = jobData.job_type?.trim();

  if (!title) {
    throw new Error("Job title is required.");
  }

  if (!description) {
    throw new Error("Job description is required.");
  }

  if (!jobType) {
    throw new Error("Job type is required.");
  }

  const salaryMin = normalizeSalary(jobData.salary_min, "Minimum salary");

  const salaryMax = normalizeSalary(jobData.salary_max, "Maximum salary");

  if (salaryMin !== null && salaryMax !== null && salaryMax < salaryMin) {
    throw new Error("Maximum salary cannot be lower than minimum salary.");
  }

  const status = validateStatus(jobData.status ?? fallbackStatus);

  return {
    company_name: companyName,
    title,
    description,
    location: jobData.location?.trim() || null,
    job_type: jobType,
    salary_min: salaryMin,
    salary_max: salaryMax,
    salary_currency: jobData.salary_currency?.trim() || "PKR",
    experience_level: jobData.experience_level?.trim() || null,
    category: jobData.category?.trim() || null,
    skills: Array.isArray(jobData.skills)
      ? [
          ...new Set(
            jobData.skills.map((skill) => String(skill).trim()).filter(Boolean),
          ),
        ]
      : [],
    status,
    application_deadline: jobData.application_deadline || null,
    updated_at: new Date().toISOString(),
  };
};

// Fetch all jobs owned by the authenticated recruiter.
export const getMyRecruiterJobs = async () => {
  const user = await getAuthenticatedRecruiter();

  const { data, error } = await supabase
    .from("jobs")
    .select(JOB_SELECT)
    .eq("recruiter_id", user.id)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data || [];
};

// Fetch one job owned by the authenticated recruiter.
export const getRecruiterJobById = async (jobId) => {
  if (!jobId) {
    throw new Error("Job ID is required.");
  }

  const user = await getAuthenticatedRecruiter();

  const { data, error } = await supabase
    .from("jobs")
    .select(JOB_SELECT)
    .eq("id", jobId)
    .eq("recruiter_id", user.id)
    .maybeSingle();

  if (error) throw error;

  if (!data) {
    throw new Error(
      "Job not found or you do not have permission to access it.",
    );
  }

  return data;
};

// Create a job for the authenticated recruiter.
export const createRecruiterJob = async (jobData) => {
  const user = await getAuthenticatedRecruiter();
  const company = await getRecruiterCompany(user.id);

  const payload = {
    ...buildJobPayload(jobData, company.company_name),
    recruiter_id: user.id,
  };

  const { data, error } = await supabase
    .from("jobs")
    .insert(payload)
    .select(JOB_SELECT)
    .single();

  if (error) throw error;

  return data;
};

// Update an existing job owned by the authenticated recruiter.
export const updateRecruiterJob = async (jobId, jobData) => {
  if (!jobId) {
    throw new Error("Job ID is required.");
  }

  const user = await getAuthenticatedRecruiter();

  // Retrieve the existing record so partial updates preserve other fields.
  const existingJob = await getRecruiterJobById(jobId);
  const company = await getRecruiterCompany(user.id);

  const mergedData = {
    ...existingJob,
    ...jobData,
  };

  const payload = buildJobPayload(
    mergedData,
    company.company_name,
    existingJob.status,
  );

  const { data, error } = await supabase
    .from("jobs")
    .update(payload)
    .eq("id", jobId)
    .eq("recruiter_id", user.id)
    .select(JOB_SELECT)
    .maybeSingle();

  if (error) throw error;

  if (!data) {
    throw new Error(
      "Job not found or you do not have permission to update it.",
    );
  }

  return data;
};

// Change the status of an owned job.
export const updateRecruiterJobStatus = async (jobId, status) => {
  if (!jobId) {
    throw new Error("Job ID is required.");
  }

  const user = await getAuthenticatedRecruiter();
  const validStatus = validateStatus(status);

  const { data, error } = await supabase
    .from("jobs")
    .update({
      status: validStatus,
      updated_at: new Date().toISOString(),
    })
    .eq("id", jobId)
    .eq("recruiter_id", user.id)
    .select(JOB_SELECT)
    .maybeSingle();

  if (error) throw error;

  if (!data) {
    throw new Error(
      "Job not found or you do not have permission to update it.",
    );
  }

  return data;
};

// Delete an owned job.
export const deleteRecruiterJob = async (jobId) => {
  if (!jobId) {
    throw new Error("Job ID is required.");
  }

  const user = await getAuthenticatedRecruiter();

  const { data, error } = await supabase
    .from("jobs")
    .delete()
    .eq("id", jobId)
    .eq("recruiter_id", user.id)
    .select("id")
    .maybeSingle();

  if (error) throw error;

  if (!data) {
    throw new Error(
      "Job not found or you do not have permission to delete it.",
    );
  }

  return data;
};
