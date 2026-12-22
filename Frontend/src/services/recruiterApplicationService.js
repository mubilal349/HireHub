import { supabase } from "../lib/supabase";
import { createNotification } from "./notificationService";

const APPLICATION_STATUSES = [
  "pending",
  "under_review",
  "shortlisted",
  "rejected",
  "accepted",
];

const APPLICATION_SELECT = `
  *,
  job:jobs (
    id,
    recruiter_id,
    title,
    company_name,
    location,
    job_type,
    salary_min,
    salary_max,
    salary_currency,
    status
  ),
  candidate:profiles!applications_candidate_id_fkey (
    id,
    full_name,
    email,
    phone,
    avatar_url,
    headline,
    bio,
    skills,
    location,
    education,
    institution,
    experience
  )
`;

const getAuthenticatedRecruiter = async () => {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error("Please log in to continue.");
  }

  const { data: profile, error: profileError } = await supabase
    .from("profiles")
    .select("id, role")
    .eq("id", user.id)
    .single();

  if (profileError || !profile || profile.role !== "recruiter") {
    throw new Error("Only recruiters can access applicant information.");
  }

  return user;
};

const verifyRecruiterJob = async (jobId, recruiterId) => {
  const { data: job, error } = await supabase
    .from("jobs")
    .select("id, recruiter_id, title")
    .eq("id", jobId)
    .eq("recruiter_id", recruiterId)
    .single();

  if (error || !job) {
    throw new Error(
      "Job not found or you do not have permission to access it.",
    );
  }

  return job;
};

const verifyRecruiterApplication = async (applicationId, recruiterId) => {
  const { data: application, error } = await supabase
    .from("applications")
    .select(
      `
      id,
      candidate_id,
      job_id,
      resume_url,
      status,
      job:jobs!inner (
        id,
        recruiter_id,
        title
      )
    `,
    )
    .eq("id", applicationId)
    .eq("job.recruiter_id", recruiterId)
    .single();

  if (error || !application) {
    throw new Error(
      `Application not found or you do not have permission to access it: ${
        error?.message || "Unknown error"
      }`,
    );
  }

  if (!application.candidate_id || !application.job?.title) {
    throw new Error("Application candidate or job information is missing.");
  }

  return application;
};

// Fetch all applications submitted to the recruiter's jobs.

export const getRecruiterApplications = async ({
  status = "all",
  search = "",
  limit = 50,
  offset = 0,
} = {}) => {
  const user = await getAuthenticatedRecruiter();

  let query = supabase
    .from("applications")
    .select(APPLICATION_SELECT, { count: "exact" })
    .order("applied_at", { ascending: false })
    .range(offset, offset + limit - 1);

  if (status !== "all") {
    if (!APPLICATION_STATUSES.includes(status)) {
      throw new Error("Invalid application status.");
    }

    query = query.eq("status", status);
  }

  const { data, error, count } = await query;

  if (error) {
    throw new Error(error.message);
  }

  // Only include applications belonging to this recruiter's jobs.
  const recruiterApplications = (data || []).filter(
    (application) => application.job?.recruiter_id === user.id,
  );

  const normalizedSearch = search.trim().toLowerCase();

  const filteredApplications = normalizedSearch
    ? recruiterApplications.filter((application) => {
        const candidateName =
          application.candidate?.full_name?.toLowerCase() || "";

        const candidateEmail =
          application.candidate?.email?.toLowerCase() || "";

        const jobTitle = application.job?.title?.toLowerCase() || "";

        return (
          candidateName.includes(normalizedSearch) ||
          candidateEmail.includes(normalizedSearch) ||
          jobTitle.includes(normalizedSearch)
        );
      })
    : recruiterApplications;

  return {
    applications: filteredApplications,
    count: count ?? filteredApplications.length,
  };
};

// Fetch applications for one recruiter-owned job.
export const getJobApplicants = async (jobId) => {
  const user = await getAuthenticatedRecruiter();

  await verifyRecruiterJob(jobId, user.id);

  const { data, error } = await supabase
    .from("applications")
    .select(APPLICATION_SELECT)
    .eq("job_id", jobId)
    .order("applied_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return data || [];
};

// Fetch complete details for one application.
export const getRecruiterApplicationDetails = async (applicationId) => {
  const user = await getAuthenticatedRecruiter();

  await verifyRecruiterApplication(applicationId, user.id);

  const { data, error } = await supabase
    .from("applications")
    .select(APPLICATION_SELECT)
    .eq("id", applicationId)
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data;
};

// Generate a temporary signed URL for an applicant's private resume.
export const getRecruiterApplicationResumeUrl = async (applicationId) => {
  const user = await getAuthenticatedRecruiter();

  const application = await verifyRecruiterApplication(applicationId, user.id);

  if (!application.resume_url) {
    throw new Error("No resume has been submitted for this application.");
  }

  const { data, error } = await supabase.storage
    .from("candidate-resumes")
    .createSignedUrl(application.resume_url, 600);

  if (error) {
    throw new Error(error.message);
  }

  return data.signedUrl;
};

// Update an application status and record its history.
export const updateRecruiterApplicationStatus = async (
  applicationId,
  newStatus,
  note = "",
) => {
  const user = await getAuthenticatedRecruiter();

  if (!APPLICATION_STATUSES.includes(newStatus)) {
    throw new Error("Invalid application status.");
  }

  const application = await verifyRecruiterApplication(applicationId, user.id);

  if (application.status === newStatus) {
    throw new Error("The application already has this status.");
  }

  // Update application status.
  const { data: updatedApplication, error: updateError } = await supabase
    .from("applications")
    .update({
      status: newStatus,
      updated_at: new Date().toISOString(),
    })
    .eq("id", applicationId)
    .select("id, status, updated_at")
    .single();

  if (updateError) {
    throw new Error(updateError.message);
  }

  // Record status history.
  const { error: historyError } = await supabase
    .from("application_status_history")
    .insert({
      application_id: applicationId,
      status: newStatus,
      note: note.trim() || null,
      changed_by: user.id,
    });

  if (historyError) {
    throw new Error(
      `Status was updated, but history could not be saved: ${historyError.message}`,
    );
  }

  // Send notification to the candidate.
  const statusLabels = {
    pending: "Pending",
    under_review: "Under Review",
    shortlisted: "Shortlisted",
    rejected: "Rejected",
    accepted: "Accepted",
  };

  try {
    await createNotification({
      userId: application.candidate_id,
      title: "Application Status Updated",
      message: `Your application for ${application.job.title} is now ${statusLabels[newStatus]}.`,
      link: "/candidate/applications",
      type: "application_status",
    });
  } catch (notificationError) {
    // Notification failure must not undo a successful status update.
    console.error(
      "Application status was updated, but notification failed:",
      notificationError,
    );
  }

  return updatedApplication;
};

// Fetch status history for an application owned by this recruiter.
export const getRecruiterApplicationStatusHistory = async (applicationId) => {
  const user = await getAuthenticatedRecruiter();

  await verifyRecruiterApplication(applicationId, user.id);

  const { data, error } = await supabase
    .from("application_status_history")
    .select(
      `
      id,
      application_id,
      status,
      note,
      changed_by,
      created_at
    `,
    )
    .eq("application_id", applicationId)
    .order("created_at", { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return data || [];
};

// Fetch application counts grouped by status for recruiter-owned jobs.
export const getRecruiterApplicationStats = async () => {
  const user = await getAuthenticatedRecruiter();

  const { data, error } = await supabase.from("applications").select(`
      id,
      status,
      jobs!inner (
        recruiter_id
      )
    `);

  if (error) {
    throw new Error(error.message);
  }

  const recruiterApplications = (data || []).filter(
    (application) => application.jobs?.recruiter_id === user.id,
  );

  const stats = {
    total: recruiterApplications.length,
    pending: 0,
    under_review: 0,
    shortlisted: 0,
    rejected: 0,
    accepted: 0,
  };

  recruiterApplications.forEach((application) => {
    if (Object.hasOwn(stats, application.status)) {
      stats[application.status] += 1;
    }
  });

  return stats;
};
