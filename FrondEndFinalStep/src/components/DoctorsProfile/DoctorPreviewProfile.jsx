import { useState, useEffect } from "react";
import ProfileHeader from "./components/ProfileHeader/ProfileHeader";
import AvailabilityStatus from "./components/AvailabilityStatus/AvailabilityStatus";
import SupervisedProjectsSection from "./components/SupervisedProjectsSection/SupervisedProjectsSection";
import StatisticsSection from "./components/StatisticsSection/StatisticsSection";
import DoctorRatingSection from "./components/DoctorRatingSection/DoctorRatingSection";
import ContactDoctorSection from "./components/ContactDoctorSection/ContactDoctorSection";
import { Folder, Assessment, Star, Share } from "@mui/icons-material";
import useLanguage from "../../hooks/useLanguage";
import SupervisedProjectsSectionPreview from "./components/SupervisedProjectsSection/SupervisedProjectsSectionPreview";
import { RatingService } from "../../services";
import { useQuery } from "@tanstack/react-query";

const DoctorPreviewProfile = ({ profileData, projectsList = [], completeProjectsList = [] }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState("projects");
  const [currentProfileData, setCurrentProfileData] = useState(
    profileData || {}
  );
  const { data: ratingData } = useQuery({
    queryKey: ["averageRating"],
    queryFn: () => RatingService.getAverageRatingForSupervisor(profileData.id),
    select: (data) =>
      data || { averageRating: 0, totalRatings: 0, projectsSupervised: 0 },
  });
  // Update state when props change
  useEffect(() => {
    if (profileData) {
      setCurrentProfileData(profileData);
    }
  }, [profileData]);

  if (!currentProfileData || Object.keys(currentProfileData).length === 0) {
    return <div>Loading...</div>;
  }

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
  } = currentProfileData;

  const tabs = [
    { id: "projects", label: t("DoctorPreview.projects"), icon: Folder },
    {
      id: "statistics",
      label: t("DoctorPreview.statistics"),
      icon: Assessment,
    },
    { id: "ratings", label: t("DoctorPreview.ratings"), icon: Star },
    { id: "contact", label: t("DoctorPreview.contact"), icon: Share },
  ];

  return (
    <div
      className="min-h-screen p-4 md:p-6 relative"
      style={{ backgroundColor: "var(--bg-light)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6">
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
        </div>

        {/* Availability */}
        <div className="mb-6">
          <AvailabilityStatus
            currentStatus={{
              isAvailable: profileData.isAvailable,
              officeHours: timeWork,
            }}
          />
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[var(--border-color)] mb-6 overflow-x-auto">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                className={`flex items-center gap-2 px-6 py-3 font-medium transition-all duration-200 whitespace-nowrap ${activeTab === tab.id
                    ? "border-b-2 text-[var(--primary-color)]"
                    : "text-[var(--text-color-secondary)] hover:text-[var(--primary-color)]"
                  }`}
                style={{
                  borderColor:
                    activeTab === tab.id
                      ? "var(--primary-color)"
                      : "transparent",
                }}
                onClick={() => setActiveTab(tab.id)}
              >
                <IconComponent fontSize="small" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="min-h-[500px]">
          {activeTab === "projects" && (
            <SupervisedProjectsSectionPreview projectsData={projectsList} completeProjectsList={completeProjectsList} />
          )}

          {activeTab === "statistics" && (
            <StatisticsSection
              supervisedProjects={projectsList}
              completedProjects={completeProjectsList}
            />
          )}

          {activeTab === "ratings" && <DoctorRatingSection />}

          {/* PASS PROJECTS LIST HERE */}
          {activeTab === "contact" && (
            <ContactDoctorSection
              doctorName={`${firstName} ${lastName}`}
              doctorId={supervisorId}
              phoneNumber={phoneNumber}
              email={email}
              projectsList={projectsList} // <--- Passing data
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorPreviewProfile;
