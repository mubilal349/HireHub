import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Save,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
  X,
} from "lucide-react";
import {
  getRecruiterJobById,
  updateRecruiterJob,
} from "../../services/recruiterjobService";

const initialForm = {
  title: "",
  category: "",
  job_type: "Full-time",
  experience_level: "",
  location: "",
  description: "",
  salary_min: "",
  salary_max: "",
  salary_currency: "PKR",
  skills: "",
  application_deadline: "",
};

const inputClasses =
  "w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500";

const labelClasses =
  "mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300";

const EditJob = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const loadJob = async () => {
      try {
        setLoading(true);
        setError("");

        const job = await getRecruiterJobById(id);

        setForm({
          title: job.title || "",
          category: job.category || "",
          job_type: job.job_type || "Full-time",
          experience_level: job.experience_level || "",
          location: job.location || "",
          description: job.description || "",
          salary_min: job.salary_min ?? "",
          salary_max: job.salary_max ?? "",
          salary_currency: job.salary_currency || "PKR",
          skills: Array.isArray(job.skills) ? job.skills.join(", ") : "",
          application_deadline: job.application_deadline || "",
        });
      } catch (err) {
        setError(err.message || "Unable to load this job.");
      } finally {
        setLoading(false);
      }
    };

    loadJob();
  }, [id]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    try {
      setSaving(true);

      const payload = {
        ...form,
        skills: form.skills
          .split(",")
          .map((skill) => skill.trim())
          .filter(Boolean),
      };

      // Status is intentionally omitted so the service preserves it.
      await updateRecruiterJob(id, payload);

      setSuccess("Job updated successfully.");

      setTimeout(() => {
        navigate("/recruiter/jobs");
      }, 1000);
    } catch (err) {
      setError(err.message || "Unable to update the job.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex items-center gap-3 text-slate-600 dark:text-slate-300">
          <LoaderCircle className="animate-spin" size={22} />
          <span className="text-sm font-medium">Loading job details...</span>
        </div>
      </div>
    );
  }

  if (error && !form.title) {
    return (
      <div className="mx-auto max-w-3xl p-6">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-6 dark:border-red-900/50 dark:bg-red-950/30">
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 text-red-600 dark:text-red-400" />
            <div>
              <h2 className="font-semibold text-red-800 dark:text-red-300">
                Unable to load job
              </h2>
              <p className="mt-1 text-sm text-red-700 dark:text-red-400">
                {error}
              </p>
              <Link
                to="/recruiter/jobs"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-red-700 hover:underline dark:text-red-300"
              >
                <ArrowLeft size={16} />
                Back to Manage Jobs
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-10">
      <div>
        <Link
          to="/recruiter/jobs"
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
        >
          <ArrowLeft size={17} />
          Back to Manage Jobs
        </Link>

        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
            <BriefcaseBusiness size={24} />
          </div>

          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Edit Job
            </h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Update the details of your job posting.
            </p>
          </div>
        </div>
      </div>

      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <p>{error}</p>
        </div>
      )}

      {success && (
        <div className="flex items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700 dark:border-green-900/50 dark:bg-green-950/30 dark:text-green-400">
          <CheckCircle2 size={18} />
          {success}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <h2 className="mb-6 text-lg font-semibold text-slate-900 dark:text-white">
            Basic Information
          </h2>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <label className={labelClasses}>Job Title *</label>
              <input
                required
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Frontend Developer"
                className={inputClasses}
              />
            </div>

            <div>
              <label className={labelClasses}>Category</label>
              <input
                name="category"
                value={form.category}
                onChange={handleChange}
                placeholder="e.g. Software Development"
                className={inputClasses}
              />
            </div>

            <div>
              <label className={labelClasses}>Job Type *</label>
              <select
                required
                name="job_type"
                value={form.job_type}
                onChange={handleChange}
                className={inputClasses}
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
                <option value="Remote">Remote</option>
                <option value="Freelance">Freelance</option>
              </select>
            </div>

            <div>
              <label className={labelClasses}>Experience Level</label>
              <select
                name="experience_level"
                value={form.experience_level}
                onChange={handleChange}
                className={inputClasses}
              >
                <option value="">Select experience level</option>
                <option value="Entry Level">Entry Level</option>
                <option value="Junior">Junior</option>
                <option value="Mid Level">Mid Level</option>
                <option value="Senior">Senior</option>
                <option value="Lead">Lead</option>
                <option value="Executive">Executive</option>
              </select>
            </div>

            <div>
              <label className={labelClasses}>Location</label>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="e.g. Islamabad, Pakistan or Remote"
                className={inputClasses}
              />
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <h2 className="mb-6 text-lg font-semibold text-slate-900 dark:text-white">
            Job Description
          </h2>

          <div>
            <label className={labelClasses}>Description *</label>
            <textarea
              required
              rows={8}
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Describe the role, responsibilities, requirements, and qualifications..."
              className={`${inputClasses} resize-y`}
            />
            <p className="mt-2 text-right text-xs text-slate-400">
              {form.description.length}/2000 characters
            </p>
          </div>

          <div className="mt-5">
            <label className={labelClasses}>Required Skills</label>
            <input
              name="skills"
              value={form.skills}
              onChange={handleChange}
              placeholder="React, JavaScript, Tailwind CSS, Node.js"
              className={inputClasses}
            />
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              Separate skills with commas.
            </p>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <h2 className="mb-6 text-lg font-semibold text-slate-900 dark:text-white">
            Compensation & Deadline
          </h2>

          <div className="grid gap-5 md:grid-cols-3">
            <div>
              <label className={labelClasses}>Currency</label>
              <select
                name="salary_currency"
                value={form.salary_currency}
                onChange={handleChange}
                className={inputClasses}
              >
                <option value="PKR">PKR</option>
                <option value="USD">USD</option>
                <option value="AED">AED</option>
                <option value="GBP">GBP</option>
                <option value="EUR">EUR</option>
              </select>
            </div>

            <div>
              <label className={labelClasses}>Minimum Salary</label>
              <input
                type="number"
                min="0"
                name="salary_min"
                value={form.salary_min}
                onChange={handleChange}
                placeholder="e.g. 50000"
                className={inputClasses}
              />
            </div>

            <div>
              <label className={labelClasses}>Maximum Salary</label>
              <input
                type="number"
                min="0"
                name="salary_max"
                value={form.salary_max}
                onChange={handleChange}
                placeholder="e.g. 100000"
                className={inputClasses}
              />
            </div>

            <div className="md:col-span-2">
              <label className={labelClasses}>Application Deadline</label>
              <input
                type="date"
                name="application_deadline"
                value={form.application_deadline}
                onChange={handleChange}
                className={inputClasses}
              />
            </div>
          </div>
        </section>

        <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <Link
            to="/recruiter/jobs"
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-900"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? (
              <LoaderCircle size={18} className="animate-spin" />
            ) : (
              <Save size={18} />
            )}
            {saving ? "Saving Changes..." : "Save Changes"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditJob;
