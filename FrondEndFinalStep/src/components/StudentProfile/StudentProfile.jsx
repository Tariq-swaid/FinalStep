import React, { useState, useEffect } from "react";
import ProfileHeader from "./components/ProfileHeader/ProfileHeader";
import AvailabilityStatus from "./components/AvailabilityStatus/AvailabilityStatus";
import SkillsSection from "./components/SkillsSection/SkillsSection";
import ProjectsSection from "./components/ProjectsSection/ProjectsSection";
import MyRequestsSection from "./components/MyRequestsSection/MyRequestsSection";
import ProfileManagementSection from "./components/profileMangemantSection/ProfileManagementSection ";
import EditProfileModal from "./components/Models/EditProfileModal";
import ReasonModal from "../Models/ReasonModel"; // Import ReasonModal
import ReceivedMarksSection from "./../Evaluation/ReceivedMarksSection";
import useLanguage from "../../hooks/useLanguage";
import MyComplaints from "./shared/Mycomplaints";

const StudentProfile = ({ profileData, projectData }) => {
  const { t } = useLanguage();

  // Modal states
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // State to hold current profile data safely
  const [currentProfileData, setCurrentProfileData] = useState(null);

  // Update state when profileData prop arrives
  useEffect(() => {
    if (profileData) {
      setCurrentProfileData(profileData);
      console.log(
        "✅ StudentProfile - currentProfileData updated:",
        profileData
      );
    }
  }, [profileData]);

  // Check if any modal is open
  const isAnyModalOpen = isEditModalOpen || isDeleteModalOpen;

  // Handlers for modals
  const handleOpenEditModal = () => setIsEditModalOpen(true);
  const handleCloseEditModal = () => setIsEditModalOpen(false);

  const handleOpenDeleteModal = () => setIsDeleteModalOpen(true);
  const handleCloseDeleteModal = () => setIsDeleteModalOpen(false);

  const handleProfileUpdate = (updatedData) => {
    setCurrentProfileData(updatedData);
    setIsEditModalOpen(false);
  };

  const handleDeleteAccount = (reason) => {
    setIsDeleteModalOpen(false);
  };

  // If profile data not yet loaded, show loading
  if (!currentProfileData) {
    return <div>Loading profile...</div>;
  }

  // Destructure safely now
  const {
    firstName,
    lastName,
    studentId,
    gender,
    bio,
    isAvailable,
    semester,
    pictureUrl,
    email,
    selectMajor,
    phoneNumber,
    skills,
    githubURL,
    linkedInURL,
  } = currentProfileData;

  return (
    <div
      className="min-h-screen relative"
      style={{ backgroundColor: "var(--bg-light)" }}
    >
      {/* ============================================ */}
      {/* LINKEDIN-STYLE LAYOUT */}
      {/* ============================================ */}

      <div className="relative px-4 sm:px-6 lg:px-8 py-6">
        <div className="max-w-7xl mx-auto">
          {/* Modal Overlay Effect */}
          <div
            className={`${isAnyModalOpen ? "opacity-50 pointer-events-none blur-sm" : ""
              } transition-all duration-500`}
          >
            {/* ============================================ */}
            {/* TOP SECTION - Profile Card (Full Width) */}
            {/* ============================================ */}
            <div className="mb-6 animate-fade-in-up">
              <ProfileHeader
                Profileimage={pictureUrl}
                firstName={firstName}
                lastName={lastName}
                id={studentId}
                gender={gender}
                phone={phoneNumber}
                bio={bio}
                selectMajor={selectMajor}
                email={email}
                githubUrl={githubURL}
                linkedInUrl={linkedInURL}
                skills={skills}
              />
            </div>

            {/* ============================================ */}
            {/* MAIN CONTENT AREA - Two Column Layout */}
            {/* Left: Main Content (65%) | Right: Sidebar (35%) */}
            {/* ============================================ */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* ========================================== */}
              {/* LEFT COLUMN - Main Content */}
              {/* Takes 2/3 of the space */}
              {/* ========================================== */}
              <div className="lg:col-span-2 space-y-6 animate-fade-in-left">
                {/* Profile Management Section */}
                <div className="transform transition-all duration-300 hover:shadow-lg">
                  <ProfileManagementSection
                    onEditProfile={handleOpenEditModal}
                    onDeleteAccount={handleOpenDeleteModal}
                    profileData={currentProfileData}
                    onProfileUpdate={handleProfileUpdate}
                  />
                </div>

                {/* Projects Section */}
                <div className="transform transition-all duration-300 hover:shadow-lg">
                  <ProjectsSection activeProject={projectData} />
                </div>

                {/* Skills Section */}
                <div className="transform transition-all duration-300 hover:shadow-lg">
                  <SkillsSection techSkills={skills} />
                </div>

                {/* Received Marks Section */}
                <div className="transform transition-all duration-300 hover:shadow-lg">
                  <ReceivedMarksSection projectId={projectData?.id} />
                </div>
              </div>

              {/* ========================================== */}
              {/* RIGHT SIDEBAR - Sticky Side Panel */}
              {/* Takes 1/3 of the space */}
              {/* ========================================== */}
              <aside className="lg:col-span-1 animate-fade-in-right animation-delay-300">
                <div className="sticky top-6 space-y-6">
                  {/* Availability Status */}
                  <div className="transform transition-all duration-300 hover:scale-[1.02]">
                    <AvailabilityStatus
                      currentStatus={isAvailable}
                      semester={semester}
                    />
                  </div>

                  {/* My Requests */}
                  <div className="transform transition-all duration-300 hover:scale-[1.02]">
                    <MyRequestsSection />
                  </div>

                  {/* My Complaints */}
                  <MyComplaints />
                </div>
              </aside>
            </div>
          </div>
        </div>
      </div>

      {/* ============================================ */}
      {/* MODALS */}
      {/* ============================================ */}

      {/* Edit Profile Modal */}
      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={handleCloseEditModal}
        profileData={currentProfileData}
        onSave={handleProfileUpdate}
      />

      {/* Delete Account Modal */}
      <ReasonModal
        isOpen={isDeleteModalOpen}
        onClose={handleCloseDeleteModal}
        type="DeleteStudentAccount"
        StudentId={studentId}
        userRole="student"
        title={t("DoctorProfile.deleteAccountTitle")}
        message={t("DoctorProfile.deleteAccountMessage")}
        onConfirm={handleDeleteAccount}
        isProjectManager={false}
      />
    </div>
  );
};

export default StudentProfile;
