import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  BriefcaseBusiness,
  FileText,
  MapPin,
  Wallet,
  GraduationCap,
  Tag,
  CalendarDays,
  Plus,
  X,
  Save,
  Send,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";

import { createRecruiterJob } from "../../services/recruiterjobService";

const initialFormData = {
  title: "",
  description: "",
  category: "",
  job_type: "Full-time",
  experience_level: "",
  location: "",
  salary_min: "",
  salary_max: "",
  salary_currency: "PKR",
  skills: [],
  application_deadline: "",
};

const inputClasses =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500";

const labelClasses =
  "mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300";

function CreateJob() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState(initialFormData);
  const [skillInput, setSkillInput] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  const handleAddSkill = (event) => {
    event.preventDefault();

    const skill = skillInput.trim();

    if (!skill) return;

    if (
      formData.skills.some(
        (existingSkill) => existingSkill.toLowerCase() === skill.toLowerCase(),
      )
    ) {
      setSkillInput("");
      return;
    }

    setFormData((previous) => ({
      ...previous,
      skills: [...previous.skills, skill],
    }));

    setSkillInput("");
    setError("");
  };

  const handleRemoveSkill = (skillToRemove) => {
    setFormData((previous) => ({
      ...previous,
      skills: previous.skills.filter((skill) => skill !== skillToRemove),
    }));
  };

  const handleSubmit = async (event, status) => {
    event.preventDefault();

    if (!formData.title.trim()) {
      setError("Please enter a job title.");
      return;
    }

    if (!formData.description.trim()) {
      setError("Please enter a job description.");
      return;
    }

    if (
      formData.salary_min !== "" &&
      formData.salary_max !== "" &&
      Number(formData.salary_min) > Number(formData.salary_max)
    ) {
      setError("Minimum salary cannot exceed maximum salary.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const payload = {
        ...formData,
        title: formData.title.trim(),
        description: formData.description.trim(),
        category: formData.category.trim(),
        location: formData.location.trim(),
        salary_min:
          formData.salary_min === "" ? null : Number(formData.salary_min),
        salary_max:
          formData.salary_max === "" ? null : Number(formData.salary_max),
        application_deadline: formData.application_deadline || null,
        status,
      };

      const createdJob = await createRecruiterJob(payload);

      setSuccess(
        status === "active"
          ? "Your job has been published successfully."
          : "Your job has been saved as a draft.",
      );

      setTimeout(() => {
        navigate("/recruiter/jobs");
      }, 1000);

      return createdJob;
    } catch (err) {
      console.error("Create job error:", err);
      setError(err.message || "Unable to create job. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-7">
      {/* Header */}
      <div>
        <button
          type="button"
          onClick={() => navigate("/recruiter/jobs")}
          className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
        >
          <ArrowLeft size={17} />
          Back to Manage Jobs
        </button>

        <div className="flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400">
          <BriefcaseBusiness size={17} />
          Recruiter Workspace
        </div>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          Create a Job
        </h1>

        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Share a new opportunity and find the right candidates for your
          company.
        </p>
      </div>

      {/* Alerts */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400"
        >
          <AlertCircle size={19} className="mt-0.5 shrink-0" />
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-950/30 dark:text-emerald-400"
        >
          <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
          {success}
        </div>
      )}

      <form className="space-y-6">
        {/* Basic Information */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7">
          <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-5 dark:border-slate-800">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <BriefcaseBusiness size={22} />
            </div>

            <div>
              <h2 className="font-bold text-slate-900 dark:text-white">
                Basic Information
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Add the main details of your job opening.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <label htmlFor="title" className={labelClasses}>
                Job Title *
              </label>
              <input
                id="title"
                name="title"
                type="text"
                required
                maxLength={150}
                value={formData.title}
                onChange={handleChange}
                placeholder="e.g. Senior React Developer"
                className={inputClasses}
              />
            </div>

            <div>
              <label htmlFor="category" className={labelClasses}>
                Job Category
              </label>
              <div className="relative">
                <Tag
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="category"
                  name="category"
                  type="text"
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="e.g. Software Development"
                  className={`${inputClasses} pl-11`}
                />
              </div>
            </div>

            <div>
              <label htmlFor="job_type" className={labelClasses}>
                Employment Type *
              </label>
              <select
                id="job_type"
                name="job_type"
                required
                value={formData.job_type}
                onChange={handleChange}
                className={inputClasses}
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Internship">Internship</option>
                <option value="Freelance">Freelance</option>
              </select>
            </div>

            <div>
              <label htmlFor="experience_level" className={labelClasses}>
                Experience Level
              </label>
              <div className="relative">
                <GraduationCap
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <select
                  id="experience_level"
                  name="experience_level"
                  value={formData.experience_level}
                  onChange={handleChange}
                  className={`${inputClasses} pl-11`}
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
            </div>

            <div>
              <label htmlFor="location" className={labelClasses}>
                Job Location
              </label>
              <div className="relative">
                <MapPin
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  id="location"
                  name="location"
                  type="text"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="e.g. Islamabad, Pakistan / Remote"
                  className={`${inputClasses} pl-11`}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Job Description */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7">
          <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-5 dark:border-slate-800">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <FileText size={22} />
            </div>

            <div>
              <h2 className="font-bold text-slate-900 dark:text-white">
                Job Description
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Explain the role, responsibilities, and requirements.
              </p>
            </div>
          </div>

          <label htmlFor="description" className={labelClasses}>
            Description *
          </label>

          <textarea
            id="description"
            name="description"
            required
            rows={9}
            maxLength={20000}
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the job responsibilities, required qualifications, skills, and benefits..."
            className={`${inputClasses} resize-y`}
          />

          <p className="mt-2 text-right text-xs text-slate-400">
            {formData.description.length}/20000 characters
          </p>
        </section>

        {/* Salary */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7">
          <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-5 dark:border-slate-800">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <Wallet size={22} />
            </div>

            <div>
              <h2 className="font-bold text-slate-900 dark:text-white">
                Compensation
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Provide an optional salary range.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div>
              <label htmlFor="salary_currency" className={labelClasses}>
                Currency
              </label>
              <select
                id="salary_currency"
                name="salary_currency"
                value={formData.salary_currency}
                onChange={handleChange}
                className={inputClasses}
              >
                <option value="PKR">PKR - Pakistani Rupee</option>
                <option value="USD">USD - US Dollar</option>
                <option value="AED">AED - UAE Dirham</option>
                <option value="GBP">GBP - British Pound</option>
                <option value="EUR">EUR - Euro</option>
              </select>
            </div>

            <div>
              <label htmlFor="salary_min" className={labelClasses}>
                Minimum Salary
              </label>
              <input
                id="salary_min"
                name="salary_min"
                type="number"
                min="0"
                value={formData.salary_min}
                onChange={handleChange}
                placeholder="e.g. 50000"
                className={inputClasses}
              />
            </div>

            <div>
              <label htmlFor="salary_max" className={labelClasses}>
                Maximum Salary
              </label>
              <input
                id="salary_max"
                name="salary_max"
                type="number"
                min="0"
                value={formData.salary_max}
                onChange={handleChange}
                placeholder="e.g. 100000"
                className={inputClasses}
              />
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7">
          <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-5 dark:border-slate-800">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <Tag size={22} />
            </div>

            <div>
              <h2 className="font-bold text-slate-900 dark:text-white">
                Required Skills
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Add the skills candidates should have.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={skillInput}
              onChange={(event) => setSkillInput(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  handleAddSkill(event);
                }
              }}
              placeholder="e.g. React, Node.js, MongoDB"
              className={inputClasses}
            />

            <button
              type="button"
              onClick={handleAddSkill}
              disabled={!skillInput.trim()}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <Plus size={17} />
              Add Skill
            </button>
          </div>

          {formData.skills.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {formData.skills.map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700 dark:border-blue-900/50 dark:bg-blue-500/10 dark:text-blue-300"
                >
                  {skill}
                  <button
                    type="button"
                    onClick={() => handleRemoveSkill(skill)}
                    aria-label={`Remove ${skill}`}
                    className="rounded-full transition hover:text-red-600"
                  >
                    <X size={15} />
                  </button>
                </span>
              ))}
            </div>
          )}
        </section>

        {/* Application Deadline */}
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7">
          <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-5 dark:border-slate-800">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <CalendarDays size={22} />
            </div>

            <div>
              <h2 className="font-bold text-slate-900 dark:text-white">
                Application Deadline
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Set the last date for candidate applications.
              </p>
            </div>
          </div>

          <label htmlFor="application_deadline" className={labelClasses}>
            Last Date to Apply
          </label>

          <input
            id="application_deadline"
            name="application_deadline"
            type="date"
            min={new Date().toISOString().split("T")[0]}
            value={formData.application_deadline}
            onChange={handleChange}
            className={inputClasses}
          />
        </section>

        {/* Actions */}
        <div className="flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 dark:border-slate-800 sm:flex-row sm:justify-end">
          <button
            type="button"
            disabled={saving}
            onClick={(event) => handleSubmit(event, "draft")}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {saving ? (
              <LoaderCircle size={18} className="animate-spin" />
            ) : (
              <Save size={18} />
            )}
            Save as Draft
          </button>

          <button
            type="button"
            disabled={saving}
            onClick={(event) => handleSubmit(event, "active")}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? (
              <LoaderCircle size={18} className="animate-spin" />
            ) : (
              <Send size={18} />
            )}
            Publish Job
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateJob;
