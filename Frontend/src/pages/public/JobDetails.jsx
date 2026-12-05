import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  BriefcaseBusiness,
  MapPin,
  Clock3,
  Banknote,
  Building2,
  CalendarDays,
  Bookmark,
  CheckCircle2,
  Globe,
  Users,
  GraduationCap,
  Share2,
} from "lucide-react";

import Container from "../../components/layout/Container";

const jobsData = [
  {
    id: 1,
    title: "Frontend React Developer",
    company: "TechNova Solutions",
    initials: "TN",
    location: "Lahore, Pakistan",
    type: "Full-time",
    salary: "PKR 80K - 120K",
    category: "Development",
    experience: "1-2 Years",
    posted: "2 days ago",
    deadline: "December 25, 2026",
    description:
      "We are looking for a talented Frontend React Developer to join our growing development team. You will work on building modern, responsive, and user-friendly web applications while collaborating with designers and backend developers.",
    responsibilities: [
      "Build responsive user interfaces using React.js.",
      "Develop reusable components and maintain clean code.",
      "Integrate REST APIs with frontend applications.",
      "Collaborate with UI/UX designers and backend developers.",
      "Optimize application performance and user experience.",
    ],
    qualifications: [
      "Bachelor's degree in Computer Science or a related field.",
      "Strong knowledge of JavaScript and React.js.",
      "Understanding of HTML5, CSS3, and Tailwind CSS.",
      "Experience working with REST APIs.",
      "Knowledge of Git and version control.",
    ],
    skills: [
      "React.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "REST API",
      "Git",
    ],
    about:
      "TechNova Solutions is a technology company focused on building innovative digital products and scalable software solutions. Our team works on modern technologies to deliver meaningful digital experiences.",
    website: "www.technovasolutions.com",
    employees: "50-100 Employees",
  },
  {
    id: 2,
    title: "MERN Stack Developer",
    company: "Digital Sphere",
    initials: "DS",
    location: "Islamabad, Pakistan",
    type: "Remote",
    salary: "PKR 100K - 150K",
    category: "Development",
    experience: "1-3 Years",
    posted: "1 day ago",
    deadline: "December 30, 2026",
    description:
      "Digital Sphere is looking for a MERN Stack Developer to develop and maintain full-stack web applications. The ideal candidate should understand frontend and backend development and enjoy solving technical challenges.",
    responsibilities: [
      "Develop frontend applications using React.",
      "Build backend APIs using Node.js and Express.js.",
      "Design and manage MongoDB databases.",
      "Implement authentication and authorization.",
      "Write maintainable and reusable application code.",
    ],
    qualifications: [
      "Knowledge of MongoDB, Express.js, React, and Node.js.",
      "Understanding of REST API development.",
      "Knowledge of JWT authentication.",
      "Experience with Git and GitHub.",
    ],
    skills: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "JWT",
      "REST API",
      "Git",
    ],
    about:
      "Digital Sphere provides web development and digital transformation services to businesses. The company focuses on delivering scalable and reliable software solutions.",
    website: "www.digitalsphere.com",
    employees: "20-50 Employees",
  },
  {
    id: 3,
    title: "UI/UX Designer",
    company: "Creative Minds",
    initials: "CM",
    location: "Karachi, Pakistan",
    type: "Full-time",
    salary: "PKR 70K - 110K",
    category: "Design",
    experience: "1-2 Years",
    posted: "3 days ago",
    deadline: "January 5, 2027",
    description:
      "We are seeking a creative UI/UX Designer to design intuitive digital experiences and user-friendly interfaces for web and mobile applications.",
    responsibilities: [
      "Create wireframes and interactive prototypes.",
      "Design modern user interfaces in Figma.",
      "Conduct user research and usability testing.",
      "Collaborate with developers and product teams.",
    ],
    qualifications: [
      "Experience with Figma and design tools.",
      "Understanding of UX principles.",
      "Strong visual design and communication skills.",
    ],
    skills: ["Figma", "UI Design", "UX Research", "Wireframing", "Prototyping"],
    about:
      "Creative Minds is a digital design agency helping businesses create memorable digital products and experiences.",
    website: "www.creativeminds.com",
    employees: "10-50 Employees",
  },
  {
    id: 4,
    title: "Backend Node.js Developer",
    company: "CodeCraft Technologies",
    initials: "CC",
    location: "Remote",
    type: "Contract",
    salary: "PKR 90K - 140K",
    category: "Development",
    experience: "1-3 Years",
    posted: "4 days ago",
    deadline: "January 10, 2027",
    description:
      "CodeCraft Technologies is hiring a Backend Node.js Developer to develop reliable server-side applications and scalable REST APIs.",
    responsibilities: [
      "Develop REST APIs using Node.js and Express.",
      "Manage MongoDB databases.",
      "Implement secure authentication systems.",
      "Optimize backend performance.",
    ],
    qualifications: [
      "Strong JavaScript and Node.js knowledge.",
      "Experience with Express.js and MongoDB.",
      "Understanding of API security and JWT.",
    ],
    skills: ["Node.js", "Express.js", "MongoDB", "JavaScript", "JWT"],
    about:
      "CodeCraft Technologies builds custom software and backend solutions for growing businesses.",
    website: "www.codecraft.com",
    employees: "20-50 Employees",
  },
  {
    id: 5,
    title: "Digital Marketing Specialist",
    company: "Growth Avenue",
    initials: "GA",
    location: "Lahore, Pakistan",
    type: "Part-time",
    salary: "PKR 50K - 80K",
    category: "Marketing",
    experience: "1-2 Years",
    posted: "5 days ago",
    deadline: "January 15, 2027",
    description:
      "Growth Avenue is looking for a Digital Marketing Specialist to manage online campaigns and improve brand visibility.",
    responsibilities: [
      "Manage social media campaigns.",
      "Develop marketing strategies.",
      "Analyze campaign performance.",
      "Create digital marketing content.",
    ],
    qualifications: [
      "Knowledge of digital marketing platforms.",
      "Understanding of SEO and social media.",
      "Strong communication and analytical skills.",
    ],
    skills: ["SEO", "Social Media", "Content Marketing", "Google Analytics"],
    about:
      "Growth Avenue helps businesses grow through digital marketing, branding, and online strategies.",
    website: "www.growthavenue.com",
    employees: "10-50 Employees",
  },
  {
    id: 6,
    title: "Junior Python Developer",
    company: "NextGen Software",
    initials: "NG",
    location: "Islamabad, Pakistan",
    type: "Full-time",
    salary: "PKR 60K - 90K",
    category: "Development",
    experience: "Fresh Graduate - 1 Year",
    posted: "1 week ago",
    deadline: "January 20, 2027",
    description:
      "Join our development team as a Junior Python Developer and contribute to backend applications and API integrations.",
    responsibilities: [
      "Develop applications using Python.",
      "Build and maintain backend APIs.",
      "Work with databases and application logic.",
      "Collaborate with senior developers.",
    ],
    qualifications: [
      "Understanding of Python fundamentals.",
      "Basic knowledge of Django or Flask.",
      "Understanding of databases and REST APIs.",
    ],
    skills: ["Python", "Django", "Flask", "SQL", "REST API"],
    about:
      "NextGen Software develops innovative software products and technology solutions for modern businesses.",
    website: "www.nextgensoftware.com",
    employees: "50-100 Employees",
  },
];

const relatedJobs = [
  {
    id: 2,
    title: "MERN Stack Developer",
    company: "Digital Sphere",
    salary: "PKR 100K - 150K",
  },
  {
    id: 4,
    title: "Backend Node.js Developer",
    company: "CodeCraft Technologies",
    salary: "PKR 90K - 140K",
  },
  {
    id: 6,
    title: "Junior Python Developer",
    company: "NextGen Software",
    salary: "PKR 60K - 90K",
  },
];

function getSavedJobs() {
  try {
    const savedJobs = JSON.parse(
      localStorage.getItem("hirehub-saved-jobs") || "[]",
    );

    return Array.isArray(savedJobs) ? savedJobs : [];
  } catch {
    return [];
  }
}

function JobDetails() {
  const { id } = useParams();

  const [savedJobIds, setSavedJobIds] = useState(getSavedJobs);

  const job = jobsData.find((item) => item.id === Number(id));

  const isSaved = job ? savedJobIds.includes(job.id) : false;

  const handleSaveJob = () => {
    if (!job) return;

    const updatedJobs = isSaved
      ? savedJobIds.filter((savedId) => savedId !== job.id)
      : [...savedJobIds, job.id];

    setSavedJobIds(updatedJobs);

    try {
      localStorage.setItem("hirehub-saved-jobs", JSON.stringify(updatedJobs));
    } catch (error) {
      console.error("Unable to save job:", error);
    }
  };

  const handleShareJob = async () => {
    if (!job) return;

    try {
      if (navigator.share) {
        await navigator.share({
          title: job.title,
          text: `Check out this job at ${job.company}`,
          url: window.location.href,
        });
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(window.location.href);
        alert("Job link copied to clipboard!");
      } else {
        alert("Sharing is not supported in this browser.");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error("Unable to share job:", error);
      }
    }
  };

  if (!job) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center bg-slate-50 px-5 transition-colors dark:bg-slate-950">
        <div className="text-center">
          <BriefcaseBusiness
            size={45}
            className="mx-auto mb-5 text-slate-400"
          />

          <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
            Job Not Found
          </h1>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            This job may have been removed or is no longer available.
          </p>

          <Link
            to="/jobs"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
          >
            <ArrowLeft size={17} />
            Back to Jobs
          </Link>
        </div>
      </div>
    );
  }

  const related = relatedJobs.filter((item) => item.id !== job.id).slice(0, 2);

  return (
    <div className="min-h-screen bg-slate-50 py-10 transition-colors duration-300 dark:bg-slate-950">
      <Container>
        {/* Back Navigation */}
        <Link
          to="/jobs"
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
        >
          <ArrowLeft size={17} />
          Back to Jobs
        </Link>

        {/* Job Header */}
        <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-start">
            <div className="flex flex-col gap-5 sm:flex-row">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-xl font-extrabold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                {job.initials}
              </div>

              <div>
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
                    {job.category}
                  </span>

                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                    Actively Hiring
                  </span>
                </div>

                <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                  {job.title}
                </h1>

                <p className="mt-2 flex items-center gap-2 text-sm font-medium text-slate-500 dark:text-slate-400">
                  <Building2 size={17} />
                  {job.company}
                </p>

                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-3 text-sm text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-2">
                    <MapPin size={16} />
                    {job.location}
                  </span>

                  <span className="flex items-center gap-2">
                    <BriefcaseBusiness size={16} />
                    {job.type}
                  </span>

                  <span className="flex items-center gap-2">
                    <Clock3 size={16} />
                    {job.posted}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleSaveJob}
                className={`flex h-12 w-12 items-center justify-center rounded-xl border transition ${
                  isSaved
                    ? "border-blue-200 bg-blue-50 text-blue-600 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-400"
                    : "border-slate-200 text-slate-500 hover:border-blue-200 hover:text-blue-600 dark:border-slate-700 dark:text-slate-400 dark:hover:text-blue-400"
                }`}
                aria-label={isSaved ? "Unsave job" : "Save job"}
                title={isSaved ? "Unsave job" : "Save job"}
              >
                <Bookmark size={20} fill={isSaved ? "currentColor" : "none"} />
              </button>

              <button
                type="button"
                onClick={handleShareJob}
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition hover:border-blue-200 hover:text-blue-600 dark:border-slate-700 dark:text-slate-400 dark:hover:text-blue-400"
                aria-label="Share job"
                title="Share job"
              >
                <Share2 size={19} />
              </button>

              <a
                href="mailto:careers@example.com?subject=Job%20Application"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:bg-blue-700"
              >
                Apply Now
                <ArrowRight size={17} />
              </a>
            </div>
          </div>

          {/* Job Highlights */}
          <div className="mt-8 grid gap-4 border-t border-slate-100 pt-7 dark:border-slate-800 sm:grid-cols-2 lg:grid-cols-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                <Banknote size={19} />
              </div>

              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Salary Range
                </p>
                <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                  {job.salary}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                <GraduationCap size={19} />
              </div>

              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Experience
                </p>
                <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                  {job.experience}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                <CalendarDays size={19} />
              </div>

              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Posted
                </p>
                <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                  {job.posted}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                <Clock3 size={19} />
              </div>

              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Apply Before
                </p>
                <p className="mt-1 text-sm font-bold text-slate-900 dark:text-white">
                  {job.deadline}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_340px]">
          {/* Job Description */}
          <div className="space-y-7">
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Job Description
              </h2>

              <p className="mt-4 text-sm leading-8 text-slate-600 dark:text-slate-400">
                {job.description}
              </p>
            </section>

            {/* Responsibilities */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Key Responsibilities
              </h2>

              <ul className="mt-5 space-y-4">
                {job.responsibilities.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-sm leading-7 text-slate-600 dark:text-slate-400"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-1 shrink-0 text-blue-600 dark:text-blue-400"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            {/* Qualifications */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Requirements & Qualifications
              </h2>

              <ul className="mt-5 space-y-4">
                {job.qualifications.map((item, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 text-sm leading-7 text-slate-600 dark:text-slate-400"
                  >
                    <CheckCircle2
                      size={18}
                      className="mt-1 shrink-0 text-blue-600 dark:text-blue-400"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </section>

            {/* Skills */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                Required Skills
              </h2>

              <div className="mt-5 flex flex-wrap gap-2">
                {job.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-lg border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </section>

            {/* Company Information */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                About the Company
              </h2>

              <div className="mt-5 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 font-bold text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                  {job.initials}
                </div>

                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">
                    {job.company}
                  </h3>

                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    {job.employees}
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm leading-8 text-slate-600 dark:text-slate-400">
                {job.about}
              </p>

              <div className="mt-5 flex flex-wrap gap-5 border-t border-slate-100 pt-5 dark:border-slate-800">
                <span className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <Globe size={16} />
                  {job.website}
                </span>

                <span className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                  <Users size={16} />
                  {job.employees}
                </span>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-28">
            {/* Job Overview */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Job Overview
              </h2>

              <div className="mt-6 space-y-5">
                {[
                  {
                    icon: BriefcaseBusiness,
                    label: "Job Type",
                    value: job.type,
                  },
                  {
                    icon: MapPin,
                    label: "Location",
                    value: job.location,
                  },
                  {
                    icon: Banknote,
                    label: "Salary",
                    value: job.salary,
                  },
                  {
                    icon: GraduationCap,
                    label: "Experience",
                    value: job.experience,
                  },
                  {
                    icon: CalendarDays,
                    label: "Deadline",
                    value: job.deadline,
                  },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3">
                    <Icon
                      size={18}
                      className="mt-0.5 shrink-0 text-blue-600 dark:text-blue-400"
                    />

                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {label}
                      </p>

                      <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-200">
                        {value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <a
                href="mailto:careers@example.com?subject=Job%20Application"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700"
              >
                Apply for This Job
                <ArrowRight size={17} />
              </a>

              <p className="mt-4 text-center text-xs leading-5 text-slate-400">
                Make sure your resume is updated before applying.
              </p>
            </section>

            {/* Related Jobs */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Related Jobs
              </h2>

              <div className="mt-5 space-y-5">
                {related.map((item) => (
                  <div
                    key={item.id}
                    className="border-b border-slate-100 pb-5 last:border-0 last:pb-0 dark:border-slate-800"
                  >
                    <h3 className="text-sm font-bold text-slate-800 dark:text-slate-200">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {item.company}
                    </p>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-blue-600 dark:text-blue-400">
                        {item.salary}
                      </span>

                      <Link
                        to={`/jobs/${item.id}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-blue-600 dark:text-slate-400 dark:hover:text-blue-400"
                      >
                        View
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                to="/jobs"
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400"
              >
                Explore All Jobs
                <ArrowRight size={16} />
              </Link>
            </section>
          </aside>
        </div>
      </Container>
    </div>
  );
}

export default JobDetails;
