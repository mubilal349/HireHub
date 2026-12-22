import { Routes, Route } from "react-router-dom";

import PublicLayout from "../layout/PublicLayout";
import CandidateLayout from "../layout/CandidateLayout";
import RecruiterLayout from "../layout/RecruiterLayout";

import Home from "../pages/public/Home";
import Jobs from "../pages/public/Jobs";
import JobDetails from "../pages/public/JobDetails";
import ApplyJob from "../pages/public/ApplyJob";

import Login from "../pages/public/Login";
import Register from "../pages/public/Register";

import CandidateDashboard from "../pages/candidate/CandidateDashboard";
import Applications from "../pages/candidate/Applications";
import SavedJobs from "../pages/candidate/SavedJobs";
import Profile from "../pages/candidate/Profile";
import Settings from "../pages/candidate/Settings";
import ApplicationDetails from "../pages/candidate/ApplicationDetails";

import RecruiterDashboard from "../pages/recruiter/RecruiterDashboard";
import ManageJobs from "../pages/recruiter/ManageJobs";
import CreateJob from "../pages/recruiter/CreateJob";
import EditJob from "../pages/recruiter/EditJob";
import RecruiterApplications from "../pages/recruiter/RecruiterApplications";
import JobApplicants from "../pages/recruiter/JobApplicants";
import ApplicantDetails from "../pages/recruiter/ApplicantDetails";
import CompanyProfile from "../pages/recruiter/CompanyProfile";

import AdminDashboard from "../pages/admin/AdminDashboard";

import ForgotPassword from "../pages/public/ForgotPassword";
import ResetPassword from "../pages/public/ResetPassword";
import VerifyEmail from "../pages/public/VerifyEmail";

function AppRoutes() {
  return (
    <Routes>
      {/* Public Layout */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/jobs/:id/apply" element={<ApplyJob />} />
      </Route>

      {/* Authentication Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/verify-email" element={<VerifyEmail />} />

      {/* Candidate Dashboard Routes */}
      <Route element={<CandidateLayout />}>
        <Route path="/candidate/dashboard" element={<CandidateDashboard />} />
        <Route path="/candidate/applications" element={<Applications />} />
        <Route path="/candidate/saved-jobs" element={<SavedJobs />} />
        <Route path="/candidate/profile" element={<Profile />} />
        <Route path="/candidate/settings" element={<Settings />} />
        <Route
          path="/candidate/applications/:id"
          element={<ApplicationDetails />}
        />
      </Route>

      {/* Recruiter Dashboard */}
      <Route element={<RecruiterLayout />}>
        <Route path="/recruiter/dashboard" element={<RecruiterDashboard />} />
        <Route path="/recruiter/jobs" element={<ManageJobs />} />
        <Route path="/recruiter/jobs/create" element={<CreateJob />} />
        <Route path="/recruiter/jobs/:id/edit" element={<EditJob />} />
        <Route
          path="/recruiter/applications"
          element={<RecruiterApplications />}
        />
        <Route
          path="/recruiter/jobs/:id/applicants"
          element={<JobApplicants />}
        />

        <Route
          path="/recruiter/applicants/:applicationId"
          element={<ApplicantDetails />}
        />
        <Route path="/recruiter/company" element={<CompanyProfile />} />
      </Route>

      {/* Admin Dashboard */}
      <Route path="/admin/dashboard" element={<AdminDashboard />} />
    </Routes>
  );
}

export default AppRoutes;
