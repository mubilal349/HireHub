import { useEffect, useRef, useState } from "react";
import {
  Building2,
  Globe,
  MapPin,
  BriefcaseBusiness,
  Save,
  LoaderCircle,
  AlertCircle,
  CheckCircle2,
  Users,
  FileText,
  Upload,
  ImagePlus,
  Trash2,
} from "lucide-react";

import {
  getCompanyProfile,
  saveCompanyProfile,
  uploadCompanyLogo,
} from "../../services/companyService";

import { supabase } from "../../lib/supabase";

const initialFormData = {
  company_name: "",
  company_description: "",
  industry: "",
  website: "",
  location: "",
  company_size: "",
};

const inputClasses =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-900 dark:text-white dark:placeholder:text-slate-500";

const labelClasses =
  "mb-2 block text-sm font-semibold text-slate-700 dark:text-slate-300";

function CompanyProfile() {
  const [formData, setFormData] = useState(initialFormData);
  const [logoUrl, setLogoUrl] = useState("");
  const [selectedLogo, setSelectedLogo] = useState(null);
  const [logoPreview, setLogoPreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploadingLogo, setUploadingLogo] = useState(false);
  const [removingLogo, setRemovingLogo] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const fileInputRef = useRef(null);

  useEffect(() => {
    const loadCompanyProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const company = await getCompanyProfile();

        if (company) {
          setFormData({
            company_name: company.company_name || "",
            company_description: company.company_description || "",
            industry: company.industry || "",
            website: company.website || "",
            location: company.location || "",
            company_size: company.company_size || "",
          });

          setLogoUrl(company.logo_url || "");
        }
      } catch (err) {
        console.error("Company profile loading error:", err);
        setError(err.message || "Unable to load company profile.");
      } finally {
        setLoading(false);
      }
    };

    loadCompanyProfile();
  }, []);

  // Clean up temporary image preview URL
  useEffect(() => {
    return () => {
      if (logoPreview) {
        URL.revokeObjectURL(logoPreview);
      }
    };
  }, [logoPreview]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSuccess("");
    setError("");
  };

  // Select company logo
  const handleLogoChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setError("");
    setSuccess("");

    const allowedTypes = ["image/png", "image/jpeg", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Only PNG, JPG, and WEBP images are allowed.");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("Company logo must be smaller than 2 MB.");
      event.target.value = "";
      return;
    }

    if (logoPreview) {
      URL.revokeObjectURL(logoPreview);
    }

    setSelectedLogo(file);
    setLogoPreview(URL.createObjectURL(file));
  };

  // Upload selected logo
  const handleLogoUpload = async () => {
    if (!selectedLogo) {
      setError("Please select a logo first.");
      return;
    }

    if (!formData.company_name.trim()) {
      setError("Please save your company name before uploading a logo.");
      return;
    }

    try {
      setUploadingLogo(true);
      setError("");
      setSuccess("");

      // Ensure company record exists before uploading
      await saveCompanyProfile(formData);

      const company = await uploadCompanyLogo(selectedLogo);

      setLogoUrl(company.logo_url || "");
      setSelectedLogo(null);
      setLogoPreview("");

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      setSuccess("Company logo uploaded successfully.");
    } catch (err) {
      console.error("Company logo upload error:", err);
      setError(err.message || "Unable to upload company logo.");
    } finally {
      setUploadingLogo(false);
    }
  };

  // Remove company logo
  const handleRemoveLogo = async () => {
    if (!logoUrl) return;

    try {
      setRemovingLogo(true);
      setError("");
      setSuccess("");

      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;
      if (!user) throw new Error("You must be logged in.");

      const { data: files, error: listError } = await supabase.storage
        .from("company-logos")
        .list(user.id);

      if (listError) throw listError;

      if (files?.length) {
        const paths = files.map((file) => `${user.id}/${file.name}`);

        const { error: removeError } = await supabase.storage
          .from("company-logos")
          .remove(paths);

        if (removeError) throw removeError;
      }

      const { error: updateError } = await supabase
        .from("companies")
        .update({
          logo_url: null,
          updated_at: new Date().toISOString(),
        })
        .eq("recruiter_id", user.id);

      if (updateError) throw updateError;

      setLogoUrl("");
      setSelectedLogo(null);
      setLogoPreview("");

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      setSuccess("Company logo removed successfully.");
    } catch (err) {
      console.error("Company logo removal error:", err);
      setError(err.message || "Unable to remove company logo.");
    } finally {
      setRemovingLogo(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const savedCompany = await saveCompanyProfile(formData);

      setFormData({
        company_name: savedCompany.company_name || "",
        company_description: savedCompany.company_description || "",
        industry: savedCompany.industry || "",
        website: savedCompany.website || "",
        location: savedCompany.location || "",
        company_size: savedCompany.company_size || "",
      });

      setLogoUrl(savedCompany.logo_url || logoUrl);

      setSuccess("Company profile saved successfully.");
    } catch (err) {
      console.error("Company profile saving error:", err);
      setError(err.message || "Unable to save company profile.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center">
        <div className="flex items-center gap-3 text-sm font-medium text-slate-500 dark:text-slate-400">
          <LoaderCircle size={22} className="animate-spin text-blue-600" />
          Loading company profile...
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-7">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 text-sm font-medium text-blue-600 dark:text-blue-400">
          <Building2 size={17} />
          Recruiter Workspace
        </div>

        <h1 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
          Company Profile
        </h1>

        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Manage your company information and help candidates learn about your
          organization.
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

      {/* Company Logo */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7">
        <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-5 dark:border-slate-800">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
            <ImagePlus size={22} />
          </div>

          <div>
            <h2 className="font-bold text-slate-900 dark:text-white">
              Company Logo
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Upload your company brand logo.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          <div className="flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-dashed border-slate-300 bg-slate-50 dark:border-slate-700 dark:bg-slate-950">
            {logoPreview || logoUrl ? (
              <img
                src={logoPreview || logoUrl}
                alt="Company logo preview"
                className="h-full w-full object-contain p-2"
              />
            ) : (
              <Building2
                size={42}
                className="text-slate-300 dark:text-slate-700"
              />
            )}
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              Upload company logo
            </p>

            <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
              PNG, JPG, or WEBP. Maximum file size: 2 MB.
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              onChange={handleLogoChange}
              className="mt-4 block w-full text-sm text-slate-500 file:mr-4 file:rounded-lg file:border-0 file:bg-blue-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-blue-700 hover:file:bg-blue-100 dark:file:bg-blue-500/10 dark:file:text-blue-400"
            />

            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleLogoUpload}
                disabled={!selectedLogo || uploadingLogo || removingLogo}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {uploadingLogo ? (
                  <LoaderCircle size={17} className="animate-spin" />
                ) : (
                  <Upload size={17} />
                )}
                {uploadingLogo ? "Uploading..." : "Upload Logo"}
              </button>

              {logoUrl && (
                <button
                  type="button"
                  onClick={handleRemoveLogo}
                  disabled={removingLogo || uploadingLogo}
                  className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-50 dark:border-red-900/50 dark:text-red-400 dark:hover:bg-red-950/30"
                >
                  {removingLogo ? (
                    <LoaderCircle size={17} className="animate-spin" />
                  ) : (
                    <Trash2 size={17} />
                  )}
                  {removingLogo ? "Removing..." : "Remove Logo"}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Company Profile Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-7">
          <div className="mb-6 flex items-center gap-3 border-b border-slate-100 pb-5 dark:border-slate-800">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
              <Building2 size={22} />
            </div>

            <div>
              <h2 className="font-bold text-slate-900 dark:text-white">
                Company Information
              </h2>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Basic information about your organization.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* Company Name */}
            <div className="md:col-span-2">
              <label htmlFor="company_name" className={labelClasses}>
                Company Name *
              </label>

              <input
                id="company_name"
                name="company_name"
                type="text"
                required
                maxLength={150}
                value={formData.company_name}
                onChange={handleChange}
                placeholder="Enter your company name"
                className={inputClasses}
              />
            </div>

            {/* Industry */}
            <div>
              <label htmlFor="industry" className={labelClasses}>
                Industry
              </label>

              <div className="relative">
                <BriefcaseBusiness
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="industry"
                  name="industry"
                  type="text"
                  value={formData.industry}
                  onChange={handleChange}
                  placeholder="e.g. Information Technology"
                  className={`${inputClasses} pl-11`}
                />
              </div>
            </div>

            {/* Company Size */}
            <div>
              <label htmlFor="company_size" className={labelClasses}>
                Company Size
              </label>

              <div className="relative">
                <Users
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <select
                  id="company_size"
                  name="company_size"
                  value={formData.company_size}
                  onChange={handleChange}
                  className={`${inputClasses} pl-11`}
                >
                  <option value="">Select company size</option>
                  <option value="1-10">1–10 employees</option>
                  <option value="11-50">11–50 employees</option>
                  <option value="51-200">51–200 employees</option>
                  <option value="201-500">201–500 employees</option>
                  <option value="501-1000">501–1000 employees</option>
                  <option value="1000+">1000+ employees</option>
                </select>
              </div>
            </div>

            {/* Website */}
            <div>
              <label htmlFor="website" className={labelClasses}>
                Company Website
              </label>

              <div className="relative">
                <Globe
                  size={17}
                  className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  id="website"
                  name="website"
                  type="url"
                  value={formData.website}
                  onChange={handleChange}
                  placeholder="https://example.com"
                  className={`${inputClasses} pl-11`}
                />
              </div>
            </div>

            {/* Location */}
            <div>
              <label htmlFor="location" className={labelClasses}>
                Company Location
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
                  placeholder="e.g. Islamabad, Pakistan"
                  className={`${inputClasses} pl-11`}
                />
              </div>
            </div>

            {/* Description */}
            <div className="md:col-span-2">
              <label htmlFor="company_description" className={labelClasses}>
                Company Description
              </label>

              <div className="relative">
                <FileText
                  size={17}
                  className="pointer-events-none absolute left-4 top-4 text-slate-400"
                />

                <textarea
                  id="company_description"
                  name="company_description"
                  rows={6}
                  maxLength={2000}
                  value={formData.company_description}
                  onChange={handleChange}
                  placeholder="Tell candidates about your company, mission, culture, and what makes your organization special..."
                  className={`${inputClasses} resize-y pl-11`}
                />
              </div>

              <p className="mt-2 text-right text-xs text-slate-400">
                {formData.company_description.length}/2000 characters
              </p>
            </div>
          </div>
        </section>

        {/* Save Button */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={saving || !formData.company_name.trim()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? (
              <>
                <LoaderCircle size={18} className="animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save size={18} />
                Save Company Profile
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CompanyProfile;
