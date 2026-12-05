import { useEffect, useRef, useState } from "react";

import {
  UserRound,
  Mail,
  Phone,
  MapPin,
  BriefcaseBusiness,
  GraduationCap,
  Code2,
  Pencil,
  Save,
  Plus,
  X,
  Camera,
  Trash2,
  Upload,
  FileText,
  Download,
  Eye,
} from "lucide-react";

import {
  getMyProfile,
  updateMyProfile,
  uploadProfileAvatar,
  removeProfileAvatar,
  uploadCandidateResume,
  getCandidateResumeUrl,
  removeCandidateResume,
} from "../../services/profileService";

function Profile() {
  const fileInputRef = useRef(null);

  const resumeInputRef = useRef(null);

  const [resumePath, setResumePath] = useState("");
  const [selectedResume, setSelectedResume] = useState(null);
  const [isResumeLoading, setIsResumeLoading] = useState(false);

  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isAvatarLoading, setIsAvatarLoading] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    phone: "",
    location: "",
    headline: "",
    about: "",
    education: "",
    institution: "",
    experience: "",
  });

  const [savedProfile, setSavedProfile] = useState(null);

  const [skills, setSkills] = useState([]);
  const [savedSkills, setSavedSkills] = useState([]);

  const [avatarUrl, setAvatarUrl] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState(null);
  const [avatarPreview, setAvatarPreview] = useState("");

  const [newSkill, setNewSkill] = useState("");

  // Convert database profile into frontend format
  const mapProfile = (data) => ({
    fullName: data.full_name || "",
    email: data.email || "",
    phone: data.phone || "",
    location: data.location || "",
    headline: data.headline || "",
    about: data.bio || "",
    education: data.education || "",
    institution: data.institution || "",
    experience: data.experience || "",
  });

  // Fetch profile from Supabase
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setIsLoading(true);
        setError("");

        const data = await getMyProfile();

        const formattedProfile = mapProfile(data);

        const formattedSkills = Array.isArray(data.skills) ? data.skills : [];

        setProfile(formattedProfile);
        setSavedProfile(formattedProfile);

        setSkills(formattedSkills);
        setSavedSkills(formattedSkills);

        setAvatarUrl(data.avatar_url || "");
        setResumePath(data.resume_url || "");
      } catch (err) {
        console.error("Profile loading error:", err);
        setError(err.message || "Unable to load your profile.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Release temporary preview URLs
  useEffect(() => {
    return () => {
      if (avatarPreview) {
        URL.revokeObjectURL(avatarPreview);
      }
    };
  }, [avatarPreview]);

  // Update profile fields
  const updateField = (event) => {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Select profile image
  const handleAvatarSelect = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setError("");
    setSuccess("");

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a JPG, PNG, or WEBP image.");
      event.target.value = "";
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("Profile image must be smaller than 2 MB.");
      event.target.value = "";
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    setSelectedAvatar(file);
    setAvatarPreview(previewUrl);
  };

  // Upload selected profile image
  const handleAvatarUpload = async () => {
    if (!selectedAvatar) return;

    try {
      setIsAvatarLoading(true);
      setError("");
      setSuccess("");

      const uploadedUrl = await uploadProfileAvatar(selectedAvatar);

      setAvatarUrl(uploadedUrl);
      setSelectedAvatar(null);
      setAvatarPreview("");

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      setSuccess("Profile image uploaded successfully.");
    } catch (err) {
      console.error("Avatar upload error:", err);
      setError(err.message || "Unable to upload profile image.");
    } finally {
      setIsAvatarLoading(false);
    }
  };

  // Cancel selected image preview
  const handleCancelAvatar = () => {
    setSelectedAvatar(null);
    setAvatarPreview("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Remove existing profile image
  const handleAvatarRemove = async () => {
    try {
      setIsAvatarLoading(true);
      setError("");
      setSuccess("");

      await removeProfileAvatar();

      setAvatarUrl("");
      setSelectedAvatar(null);
      setAvatarPreview("");

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      setSuccess("Profile image removed successfully.");
    } catch (err) {
      console.error("Avatar removal error:", err);
      setError(err.message || "Unable to remove profile image.");
    } finally {
      setIsAvatarLoading(false);
    }
  };

  const handleResumeSelect = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setError("");
    setSuccess("");

    if (file.type !== "application/pdf") {
      setError("Please select a PDF resume.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Resume must be smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    setSelectedResume(file);
  };

  const handleResumeUpload = async () => {
    if (!selectedResume) return;

    try {
      setIsResumeLoading(true);
      setError("");
      setSuccess("");

      const uploadedPath = await uploadCandidateResume(selectedResume);

      setResumePath(uploadedPath);
      setSelectedResume(null);

      if (resumeInputRef.current) {
        resumeInputRef.current.value = "";
      }

      setSuccess("Resume uploaded successfully.");
    } catch (err) {
      console.error("Resume upload error:", err);
      setError(err.message || "Unable to upload resume.");
    } finally {
      setIsResumeLoading(false);
    }
  };

  const handleResumeView = async () => {
    try {
      setIsResumeLoading(true);
      setError("");

      const signedUrl = await getCandidateResumeUrl(resumePath);

      window.open(signedUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      console.error("Resume viewing error:", err);
      setError(err.message || "Unable to open resume.");
    } finally {
      setIsResumeLoading(false);
    }
  };

  // HandleResume Hnadler

  const handleResumeRemove = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete your uploaded resume?",
    );

    if (!confirmed) return;

    try {
      setIsResumeLoading(true);
      setError("");
      setSuccess("");

      await removeCandidateResume();

      setResumePath("");
      setSelectedResume(null);

      if (resumeInputRef.current) {
        resumeInputRef.current.value = "";
      }

      setSuccess("Resume removed successfully.");
    } catch (err) {
      console.error("Resume removal error:", err);
      setError(err.message || "Unable to remove resume.");
    } finally {
      setIsResumeLoading(false);
    }
  };

  // Add skill
  const addSkill = () => {
    const skill = newSkill.trim();

    if (!skill) return;

    if (
      skills.some(
        (existingSkill) => existingSkill.toLowerCase() === skill.toLowerCase(),
      )
    ) {
      return;
    }

    setSkills((previous) => [...previous, skill]);
    setNewSkill("");
  };

  // Remove skill
  const removeSkill = (skillToRemove) => {
    setSkills((previous) =>
      previous.filter((skill) => skill !== skillToRemove),
    );
  };

  // Cancel profile editing
  const handleCancel = () => {
    setProfile(savedProfile);
    setSkills(savedSkills);

    setNewSkill("");
    setIsEditing(false);

    setError("");
    setSuccess("");
  };

  // Save profile
  const handleSave = async () => {
    try {
      setIsSaving(true);
      setError("");
      setSuccess("");

      const updatedData = await updateMyProfile({
        full_name: profile.fullName.trim(),
        phone: profile.phone.trim(),
        location: profile.location.trim(),
        headline: profile.headline.trim(),
        bio: profile.about.trim(),
        education: profile.education.trim(),
        institution: profile.institution.trim(),
        experience: profile.experience.trim(),
        skills,
      });

      const formattedProfile = mapProfile(updatedData);

      setProfile(formattedProfile);
      setSavedProfile(formattedProfile);

      const updatedSkills = Array.isArray(updatedData.skills)
        ? updatedData.skills
        : [];

      setSkills(updatedSkills);
      setSavedSkills(updatedSkills);

      setIsEditing(false);
      setNewSkill("");

      setSuccess("Your profile has been updated successfully.");
    } catch (err) {
      console.error("Profile update error:", err);
      setError(err.message || "Unable to update your profile.");
    } finally {
      setIsSaving(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white";

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />

          <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
            Loading your profile...
          </p>
        </div>
      </div>
    );
  }

  if (error && !savedProfile) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 dark:border-red-900 dark:bg-red-950/30">
        <p className="font-semibold text-red-600 dark:text-red-400">
          Unable to load your profile
        </p>

        <p className="mt-2 text-sm text-red-500">{error}</p>

        <button
          onClick={() => window.location.reload()}
          className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm font-medium text-blue-600 dark:text-blue-400">
            Candidate Portal
          </p>

          <h1 className="text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
            My Profile
          </h1>

          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Manage your professional information and career details.
          </p>
        </div>

        <button
          type="button"
          disabled={isSaving}
          onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
        >
          {isEditing ? <Save size={17} /> : <Pencil size={17} />}

          {isSaving ? "Saving..." : isEditing ? "Save Changes" : "Edit Profile"}
        </button>
      </section>

      {/* Feedback */}
      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600 dark:border-red-900 dark:bg-red-950/30 dark:text-red-400">
          {error}
        </div>
      )}

      {success && (
        <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:border-green-900 dark:bg-green-950/30 dark:text-green-400">
          {success}
        </div>
      )}

      {/* Profile Overview */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
          {/* Avatar */}
          <div className="relative h-28 w-28 shrink-0">
            {avatarPreview || avatarUrl ? (
              <img
                src={avatarPreview || avatarUrl}
                alt="Candidate profile"
                className="h-28 w-28 rounded-2xl border border-slate-200 object-cover dark:border-slate-700"
              />
            ) : (
              <div className="flex h-28 w-28 items-center justify-center rounded-2xl bg-blue-100 text-4xl font-bold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                {profile.fullName.charAt(0).toUpperCase() || "C"}
              </div>
            )}

            <button
              type="button"
              disabled={isAvatarLoading}
              onClick={() => fileInputRef.current?.click()}
              aria-label="Choose profile image"
              className="absolute -bottom-2 -right-2 rounded-full border-4 border-white bg-blue-600 p-2 text-white transition hover:bg-blue-700 disabled:opacity-50 dark:border-slate-900"
            >
              <Camera size={17} />
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={handleAvatarSelect}
              className="hidden"
            />
          </div>

          {/* Candidate Details */}
          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {profile.fullName || "Your Name"}
            </h2>

            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {profile.headline || "Add your professional headline"}
            </p>

            <p className="mt-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <MapPin size={15} />
              {profile.location || "Add your location"}
            </p>

            <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
              JPG, PNG or WEBP. Maximum file size: 2 MB.
            </p>

            {/* Avatar Actions */}
            <div className="mt-4 flex flex-wrap gap-2">
              {selectedAvatar ? (
                <>
                  <button
                    type="button"
                    disabled={isAvatarLoading}
                    onClick={handleAvatarUpload}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                  >
                    <Upload size={15} />
                    {isAvatarLoading ? "Uploading..." : "Upload Image"}
                  </button>

                  <button
                    type="button"
                    disabled={isAvatarLoading}
                    onClick={handleCancelAvatar}
                    className="rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                avatarUrl && (
                  <button
                    type="button"
                    disabled={isAvatarLoading}
                    onClick={handleAvatarRemove}
                    className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50 dark:border-red-900 dark:hover:bg-red-950/30"
                  >
                    <Trash2 size={15} />
                    {isAvatarLoading ? "Removing..." : "Remove Photo"}
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Personal Information */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-6 flex items-center gap-3">
          <UserRound className="text-blue-600 dark:text-blue-400" />

          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Personal Information
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {[
            { label: "Full Name", name: "fullName", icon: UserRound },
            { label: "Email Address", name: "email", icon: Mail },
            { label: "Phone Number", name: "phone", icon: Phone },
            { label: "Location", name: "location", icon: MapPin },
            {
              label: "Professional Headline",
              name: "headline",
              icon: BriefcaseBusiness,
            },
          ].map((field) => {
            const Icon = field.icon;

            return (
              <div key={field.name}>
                <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
                  {field.label}
                </label>

                <div className="relative">
                  <Icon
                    size={17}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    name={field.name}
                    type={field.name === "email" ? "email" : "text"}
                    value={profile[field.name]}
                    onChange={updateField}
                    disabled={!isEditing || field.name === "email"}
                    className={`${inputClass} pl-10 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500 dark:disabled:bg-slate-800`}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-5">
          <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
            About Me
          </label>

          <textarea
            name="about"
            rows={4}
            value={profile.about}
            onChange={updateField}
            disabled={!isEditing}
            className={`${inputClass} resize-none disabled:cursor-not-allowed disabled:bg-slate-50 dark:disabled:bg-slate-800`}
          />
        </div>
      </section>

      {/* Skills */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-5 flex items-center gap-3">
          <Code2 className="text-blue-600 dark:text-blue-400" />

          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Skills
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          {skills.map((skill) => (
            <span
              key={skill}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700 dark:bg-blue-500/10 dark:text-blue-400"
            >
              {skill}

              {isEditing && (
                <button
                  type="button"
                  onClick={() => removeSkill(skill)}
                  aria-label={`Remove ${skill}`}
                  className="hover:text-red-500"
                >
                  <X size={14} />
                </button>
              )}
            </span>
          ))}
        </div>

        {isEditing && (
          <div className="mt-5 flex flex-col gap-2 sm:flex-row">
            <input
              value={newSkill}
              onChange={(event) => setNewSkill(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
                  event.preventDefault();
                  addSkill();
                }
              }}
              placeholder="Add a skill..."
              className={inputClass}
            />

            <button
              type="button"
              onClick={addSkill}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
            >
              <Plus size={17} />
              Add Skill
            </button>
          </div>
        )}
      </section>

      {/* Education */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-5 flex items-center gap-3">
          <GraduationCap className="text-blue-600 dark:text-blue-400" />

          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Education
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Degree
            </label>

            <input
              name="education"
              value={profile.education}
              onChange={updateField}
              disabled={!isEditing}
              className={`${inputClass} disabled:bg-slate-50 dark:disabled:bg-slate-800`}
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
              Institution
            </label>

            <input
              name="institution"
              value={profile.institution}
              onChange={updateField}
              disabled={!isEditing}
              className={`${inputClass} disabled:bg-slate-50 dark:disabled:bg-slate-800`}
            />
          </div>
        </div>
      </section>

      {/* Resume Management */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-5 flex items-center gap-3">
          <FileText className="text-blue-600 dark:text-blue-400" />

          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Resume Management
            </h2>

            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
              Upload and manage your professional resume.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-dashed border-slate-300 p-5 dark:border-slate-700">
          <input
            ref={resumeInputRef}
            type="file"
            accept=".pdf,application/pdf"
            onChange={handleResumeSelect}
            className="hidden"
          />

          {resumePath ? (
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex min-w-0 items-center gap-3">
                <div className="rounded-xl bg-blue-50 p-3 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  <FileText size={25} />
                </div>

                <div className="min-w-0">
                  <p className="font-semibold text-slate-900 dark:text-white">
                    Resume uploaded
                  </p>

                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    PDF document
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={isResumeLoading}
                  onClick={handleResumeView}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  <Eye size={15} />
                  View
                </button>

                <button
                  type="button"
                  disabled={isResumeLoading}
                  onClick={() => resumeInputRef.current?.click()}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  Replace
                </button>

                <button
                  type="button"
                  disabled={isResumeLoading}
                  onClick={handleResumeRemove}
                  className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50 dark:border-red-900 dark:hover:bg-red-950/30"
                >
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center">
              <FileText size={35} className="mx-auto text-slate-400" />

              <p className="mt-3 font-semibold text-slate-900 dark:text-white">
                Upload your resume
              </p>

              <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                PDF format only, maximum 5 MB.
              </p>

              <button
                type="button"
                disabled={isResumeLoading}
                onClick={() => resumeInputRef.current?.click()}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
              >
                <Upload size={16} />
                Choose Resume
              </button>
            </div>
          )}

          {selectedResume && (
            <div className="mt-5 flex flex-col justify-between gap-3 border-t border-slate-200 pt-4 dark:border-slate-700 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-800 dark:text-white">
                  {selectedResume.name}
                </p>

                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {(selectedResume.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  disabled={isResumeLoading}
                  onClick={handleResumeUpload}
                  className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                >
                  {isResumeLoading ? "Uploading..." : "Upload PDF"}
                </button>

                <button
                  type="button"
                  disabled={isResumeLoading}
                  onClick={() => {
                    setSelectedResume(null);

                    if (resumeInputRef.current) {
                      resumeInputRef.current.value = "";
                    }
                  }}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 dark:border-slate-700 dark:text-slate-300"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Experience */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-5 flex items-center gap-3">
          <BriefcaseBusiness className="text-blue-600 dark:text-blue-400" />

          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Experience
          </h2>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-300">
            Experience Level
          </label>

          <input
            name="experience"
            value={profile.experience}
            onChange={updateField}
            disabled={!isEditing}
            className={`${inputClass} disabled:bg-slate-50 dark:disabled:bg-slate-800`}
          />
        </div>
      </section>

      {/* Bottom Actions */}
      {isEditing && (
        <div className="flex justify-end gap-3">
          <button
            type="button"
            disabled={isSaving}
            onClick={handleCancel}
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={isSaving}
            onClick={handleSave}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            <Save size={17} />
            {isSaving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      )}
    </div>
  );
}

export default Profile;
