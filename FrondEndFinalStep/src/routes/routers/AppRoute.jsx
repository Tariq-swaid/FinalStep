import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux"; // Need this to check if user is Admin
import {
  ForgetPassword,
  RegistrationPage,
  LoginPage,
  UpdatePassword,
  MailSend,
  HomePage,
  ProjectsPage,
} from "./../../Pages";
import { AuthLayout, MainLayout } from "../../layOut";
import AdminLayout from "../../layOut/AdminLayout"; // Your Admin Layout
import ProtectedRoute from "../../components/ProtectedRoute";
import {
  Dashboard,
  StudentsManagement,
  ProjectsManagement,
  ComplaintsPage,
  AnnouncementsPage,
  SettingsPage,
  StudentDetailsPage,
} from "../../Pages/Admin";
import TechnologiesPage from "../../Pages/Admin/TechnologiesPage";
import StatisticsPage from "../../Pages/Admin/StatisticsPage";
import ProjectDetails from "../../Pages/ProjectDetails";
import HowToStartPage from "../../Pages/HowToStartPage";
import StudantPreviewPage from "../../Pages/Students/StudantPreviewPage";
import DoctorPreviewpage from "../../Pages/Doctors/DoctorPreviewpage";
import Notifications from "../../Pages/NotificationPage";
import MarkingPage from "../../Pages/MarkingPage";
import EvaluationPage from "../../Pages/EvaluationPage";
import ChatbotPage from "../../Pages/ChatbotPage";
import ProfileWrapper from "../../components/common/ProfileWrapper";
import ShowDetailsProject from "../../Pages/AdminDashboard/components/Models/ShowDetilesProject";
import MyComplaints from "../../components/StudentProfile/shared/Mycomplaints";
import SecretChatPage from "../../Pages/SecretChat";

// --- NEW HELPER COMPONENT ---
// If the user is an Admin, this forces them away from Student pages
const PublicOnlyRoute = ({ children }) => {
  const { isAdmin } = useSelector((state) => state.auth);

  if (isAdmin) {
    // If Admin tries to see public pages, send them to Dashboard immediately
    return <Navigate to="/admin" replace />;
  }
  return children;
};

function AppRoute() {
  return (
    <>
      <Routes>
        {/* CASE 2 FIX: Wrapped MainLayout in PublicOnlyRoute.
           This means Admins CANNOT see MainLayout (Home, Projects, etc.)
        */}
        <Route
          path="/"
          element={
            <PublicOnlyRoute>
              <MainLayout />
            </PublicOnlyRoute>
          }
        >
          <Route index element={<HomePage />} />
          <Route path="/Projects" element={<ProjectsPage />} />
          <Route path="/HowToStartPage" element={<HowToStartPage />} />
          <Route path="/Notification" element={<Notifications />} />
          <Route path="Projects/:ProjectId" element={<ProjectDetails />} />
          <Route path="/MyProfile" element={<ProfileWrapper />} />
          <Route path="chatbot" element={<ChatbotPage />} />
          <Route path="/MyComplaints" element={<MyComplaints />} />

          <Route path="/Students/:studentId" element={<StudantPreviewPage />} />
          <Route path="/Doctors/:doctorId" element={<DoctorPreviewpage />} />

          <Route path="/evaluate/:projectId" element={<EvaluationPage />} />
          <Route path="/mark/:projectId" element={<MarkingPage />} />
        </Route>

        {/* CASE 1 FIX: Admin Route
           When navigate('/admin') is called in Login, it comes here.
           It renders AdminLayout.
        */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute adminOnly={true}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="students" element={<StudentsManagement />} />
          <Route
            path="student-details/:userId"
            element={<StudentDetailsPage />}
          />
          <Route path="projects" element={<ProjectsManagement />} />
          <Route path="project-details" element={<ShowDetailsProject />} />
          <Route path="complaints" element={<ComplaintsPage />} />
          <Route path="statistics" element={<StatisticsPage />} />
          <Route path="announcements" element={<AnnouncementsPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="technologies" element={<TechnologiesPage />} />
        </Route>

        {/* Auth Routes */}
        <Route path="/Auth" element={<AuthLayout />}>
          <Route path="Login" element={<LoginPage />} />
          <Route path="Registration" element={<RegistrationPage />} />
          <Route path="ForgetPassword" element={<ForgetPassword />} />
          <Route path="UpdatePassword/*" element={<UpdatePassword />} />
          <Route path="MailSend" element={<MailSend />} />
        </Route>


        {/* Easter Egg Route */}
        <Route path="/SecretChat" element={<SecretChatPage />} />
      </Routes>
    </>
  );
}

export default AppRoute;
