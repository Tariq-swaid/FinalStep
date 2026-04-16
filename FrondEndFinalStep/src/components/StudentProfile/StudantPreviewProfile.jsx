import { useState, useEffect } from "react";
import ProfileHeader from "./components/ProfileHeader/ProfileHeader";
import SkillsSection from "./components/SkillsSection/SkillsSection";
import AvailabilityStatus from "./components/AvailabilityStatus/AvailabilityStatus";
import ProjectSectionPreview from "./components/ProjectsSection/projectSectionPreivew";
import ContactStudent from "./components/ContactStudent/ContactStudent";
import { Folder, Code, Share } from "@mui/icons-material";
import useLanguage from "../../hooks/useLanguage";

const StudantPreviewProfile = ({ profileDate, projectData }) => {
  // ✅ FIX 5: Initialize with a safety fallback if profileDate is undefined
  const [cuurntState, setcurruntState] = useState(profileDate || {});
  const [activeTab, setActiveTab] = useState("projects");
  const { t } = useLanguage();

  useEffect(() => {
    console.log("🔄 StudentProfile - profileData changed:", profileDate);
    if (profileDate) {
      setcurruntState(profileDate);
    }
  }, [profileDate]);

  // ✅ FIX 6: Prevent crash if state is empty/undefined
  if (!cuurntState || Object.keys(cuurntState).length === 0) {
    // Optional: You can return a loader here or use mockData as fallback
    return <div>Loading Profile...</div>;
  }

  // Now it is safe to destructure
  const {
    firstName,
    lastName,
    studentId,
    gender,
    bio,
    isAvailable,
    pictureUrl,
    email,
    selectMajor,
    phoneNumber,
    skills,
    githubURL,
    linkedInURL,
    semester,
    projectID,
  } = cuurntState;

  const tabs = [
    { id: "projects", label: t("profile.projects"), icon: Folder },
    { id: "skills", label: t("profile.skills"), icon: Code },
    { id: "contact", label: t("profile.contact"), icon: Share },
  ];

  return (
    <div
      className="min-h-screen p-4 md:p-6 relative"
      style={{ backgroundColor: "var(--bg-light)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Profile Header */}
        <div className="mb-6">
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

        {/* Availability Status */}
        <div className="mb-6">
          <AvailabilityStatus currentStatus={isAvailable} semester={semester} />
        </div>

        {/* Tab Navigation */}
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

        {/* Tab Content */}
        <div className="min-h-[500px]">
          {activeTab === "projects" && (
            <ProjectSectionPreview activeProject={projectData} />
          )}

          {activeTab === "skills" && <SkillsSection techSkills={skills} />}

          {activeTab === "contact" && (
            <ContactStudent
              studentId={studentId}
              studentName={`${firstName} ${lastName}`}
              phoneNumber={phoneNumber}
              projectID={projectID}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default StudantPreviewProfile;
