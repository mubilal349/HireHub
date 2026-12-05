import { useState } from "react";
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
} from "lucide-react";

function Profile() {
  const [isEditing, setIsEditing] = useState(false);

  const [profile, setProfile] = useState({
    fullName: "Candidate Name",
    email: "candidate@example.com",
    phone: "+92 300 1234567",
    location: "Lahore, Pakistan",
    headline: "Full Stack Web Developer",
    about:
      "Passionate web developer interested in building modern, responsive, and user-friendly web applications.",
    education: "Bachelor's Degree",
    institution: "University Name",
    experience: "Fresh Graduate",
  });

  const [skills, setSkills] = useState([
    "React",
    "JavaScript",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Tailwind CSS",
  ]);

  const [newSkill, setNewSkill] = useState("");

  const updateField = (event) => {
    const { name, value } = event.target;

    setProfile((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const addSkill = () => {
    const skill = newSkill.trim();

    if (
      skill &&
      !skills.some(
        (existingSkill) => existingSkill.toLowerCase() === skill.toLowerCase(),
      )
    ) {
      setSkills((previous) => [...previous, skill]);
      setNewSkill("");
    }
  };

  const removeSkill = (skillToRemove) => {
    setSkills((previous) =>
      previous.filter((skill) => skill !== skillToRemove),
    );
  };

  const handleSave = () => {
    setIsEditing(false);
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-slate-950 dark:text-white";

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
          onClick={() => (isEditing ? handleSave() : setIsEditing(true))}
          className="inline-flex w-fit items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          {isEditing ? <Save size={17} /> : <Pencil size={17} />}
          {isEditing ? "Save Changes" : "Edit Profile"}
        </button>
      </section>

      {/* Profile Overview */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-blue-100 text-3xl font-bold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
            {profile.fullName.charAt(0).toUpperCase()}
          </div>

          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {profile.fullName}
            </h2>

            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {profile.headline}
            </p>

            <p className="mt-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <MapPin size={15} />
              {profile.location}
            </p>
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
            {
              label: "Full Name",
              name: "fullName",
              icon: UserRound,
            },
            {
              label: "Email Address",
              name: "email",
              icon: Mail,
            },
            {
              label: "Phone Number",
              name: "phone",
              icon: Phone,
            },
            {
              label: "Location",
              name: "location",
              icon: MapPin,
            },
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
                    value={profile[field.name]}
                    onChange={updateField}
                    disabled={!isEditing}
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
            className={`${inputClass} resize-none disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500 dark:disabled:bg-slate-800`}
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

      {isEditing && (
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSave}
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            <Save size={17} />
            Save Changes
          </button>
        </div>
      )}
    </div>
  );
}

export default Profile;
