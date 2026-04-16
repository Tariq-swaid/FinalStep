import React, { useState, useEffect } from "react";
import ProfileHeader from "./components/ProfileHeader/ProfileHeader";
import AvailabilityStatus from "./components/AvailabilityStatus/AvailabilityStatus";
import SupervisedProjectsSection from "./components/SupervisedProjectsSection/SupervisedProjectsSection";
import StatisticsSection from "./components/StatisticsSection/StatisticsSection";
import MyRequestsSection from "./components/MyRequestsSection/MyRequestsSection";
import ProfileManagementSection from "./components/profileMangemantSection/ProfileManagementSection ";
import EditProfileModal from "./components/Models/EditProfileModal";
import ReasonModal from "../../components/Models/ReasonModel";
import AverageRatingSection from "./../Evaluation/AverageRatingSection";
import DoctorRatingSection from "./components/DoctorRatingSection/DoctorRatingSection";
import SupervisorEvaluationsSection from "../Evaluation/SupervisorEvaluationsSection";
import useLanguage from "../../hooks/useLanguage";
import { RatingService } from "../../services";
import { useQuery } from "@tanstack/react-query";

const DoctorProfile = ({ profileData, projectsList = [], completeProjectsList = [] }) => {
  const { t } = useLanguage();

  const { data: ratingData } = useQuery({
    queryKey: ["averageRating"],
    queryFn: RatingService.getAverageRatingForSupervisor,
    select: (data) => data || { averageRating: 0, totalRatings: 0, projectsSupervised: 0 },
  });
  // Initialize state, but also sync it when props change (The Fix)
  const [currentProfileData, setCurrentProfileData] = useState(
    profileData || {}
  );
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  // FIX: Sync state when API data arrives from parent
  useEffect(() => {
    if (profileData) {
      setCurrentProfileData(profileData);
    }
  }, [profileData]);

  const isAnyModalOpen = isEditModalOpen || isDeleteModalOpen;

  const handleProfileUpdate = (updatedData) => {
    setCurrentProfileData(updatedData);
    setIsEditModalOpen(false);
  };

  const handleDeleteAccount = (reason) => {
    console.log("Deleting account:", reason);
    setIsDeleteModalOpen(false);
  };

  // Safe destructuring with defaults
  const {
    firstName = "",
    lastName = "",
    supervisorId = "",
    gender = "",
    email = "",
    bio = "",
    pictureUrl = "",
    academicDegree = "",
    timeWork = "",
    googleScolerURL = "",
    linkedInURL = "",
    researchGateURL = "",
    githubURL = "",
    selectMajor = "",
    phoneNumber = "",
    addressOffice = "",
    isAvailable = false,
  } = currentProfileData;

  return (
    <div
      className="min-h-screen p-4 md:p-8 relative"
      style={{ backgroundColor: "var(--bg-light)" }}
    >
      <div
        className={`${isAnyModalOpen ? "opacity-30 pointer-events-none" : ""
          } transition-opacity duration-300`}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Left Column: Personal Info */}
          <div className="space-y-6">
            <ProfileHeader
              imgUrl={pictureUrl}
              firstName={firstName}
              lastName={lastName}
              supervisorId={supervisorId}
              gender={gender}
              phoneNumber={phoneNumber}
              email={email}
              bio={bio}
              academicDegree={academicDegree}
              specialization={selectMajor}
              officeLocation={addressOffice}
              officeHours={timeWork}
              rating={ratingData}
              scholarUrl={googleScolerURL}
              researchGateUrl={researchGateURL}
              linkedinUrl={linkedInURL}
              githubUrl={githubURL}
              role="doctor"
            />

            <AvailabilityStatus
              currentStatus={{ isAvailable: isAvailable, officeHours: timeWork }}
            />
            <StatisticsSection
              supervisedProjects={projectsList}
              completedProjects={completeProjectsList}
            />
            <SupervisorEvaluationsSection supervisorId={supervisorId} />


          </div>

          {/* Right Column: Management & Projects */}
          <div className="space-y-6">
            <ProfileManagementSection
              onEditProfile={() => setIsEditModalOpen(true)}
              onDeleteAccount={() => setIsDeleteModalOpen(true)}
              profileData={currentProfileData}
              onProfileUpdate={handleProfileUpdate}
              role="doctor"
            />

            <AverageRatingSection />

            <DoctorRatingSection />


            <SupervisedProjectsSection projectsData={projectsList} completeProjectsList={completeProjectsList} />

            <MyRequestsSection />
          </div>
        </div>
      </div>

      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        profileData={currentProfileData}
        onSave={handleProfileUpdate}
        role="doctor"
      />

      <ReasonModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={handleDeleteAccount}
        type="DeleteAccount"
        title={t("DoctorProfile.deleteAccountTitle")}
        message={t("DoctorProfile.deleteAccountMessage")}
      />
    </div>
  );
};

export default DoctorProfile;
