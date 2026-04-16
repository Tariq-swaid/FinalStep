import React from "react";
import StudentProfile from "../../components/StudentProfile/StudentProfile";
import { useQuery } from "@tanstack/react-query";
import { StudentService, ProjectService } from "../../services";
import { useSelector } from "react-redux";
import ProfileLoader from "../../components/UI/ProfileLoader";
import useLanguage from "../../hooks/useLanguage";


const StudentProfilepage = () => {
  const token = useSelector((state) => state.auth.token);
  const userId = useSelector((state) => state.auth.userId);
  const { t } = useLanguage();
  // Normalize API response to match StudentProfile component expectations
  const normalizeApiData = (apiData) => {
    if (!apiData) return null;
    // Helper to format graduation semester nicely
    const formatSemester = (dateString) => {
      if (!dateString) return "";

      const date = new Date(dateString);
      const month = date.getMonth(); // JavaScript months are 0-]
      const year = date.getFullYear();

      // Determine semester based on month
      let semesterName = "";
      if (month <= 10 || month <= 2) {
        semesterName = t("common.firstSemester"); // First semester (Fall)
      } else if (month >= 3 && month <= 6) {
        semesterName = t("common.secondSemester"); // Second semester (Spring)
      }

      return `${semesterName} ${year}`;
    };
    return {
      // Map API fields to component expected fields
      firstName: apiData.firstName || "",
      lastName: apiData.lastName || "",
      studentId: apiData.studentId || "",
      gender: apiData.gender || "",
      email: apiData.email || "",
      bio: apiData.bio || "",
      pictureUrl: apiData.pictureUrl || "",
      currentProjectTitle: apiData.currentProjectTitle || "",
      isAvailable: apiData.isAvailable || false,
      selectMajor: apiData.selectMajor || "",
      semester: formatSemester(apiData.gradutionSemester) || "",
      gradutionSemester: apiData.gradutionSemester || "",
      skills: apiData.skills || [],
      phoneNumber: apiData.phoneNumber || "",
      githubURL: apiData.githubURL || "",
      linkedInURL: apiData.linkedInURL || "",
    };
  };

  const {
    data: apiProfileData,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["studentProfile", userId],
    queryFn: () => {
      const response = StudentService.GetMyProfile();
      return response;
    },
    enabled: !!token,
  });

  const { data: projectsData } = useQuery({
    queryKey: ["MyProjectStudent"],
    queryFn: () => ProjectService.GetMyProject(),
    enabled: !!token,
  });
  // Show unauthorized if no token
  if (!token) {
    console.warn("⚠️ No token found - user not authenticated");
    return <div>Please log in to view your profile</div>;
  }

  // Show loading state
  if (isLoading) {
    console.log("⏳ Loading student profile data...");
    return <ProfileLoader />;
  }

  // Handle error state
  if (isError) {
    console.error("❌ Error loading profile:", error);
    console.error("❌ Error details:", error.response?.data || error.message);

    // Use mock data on error
    return <StudentProfile />;
  }

  // Normalize the API data to match component expectations
  const normalizedData = normalizeApiData(apiProfileData);
  console.log("✅ Normalized Profile Data:", normalizedData);

  // Use normalized data or fallback to mock data
  const profileDataToUse = normalizedData;

  return (
    <>
      <StudentProfile
        profileData={profileDataToUse}
        projectData={projectsData}
      />
    </>
  );
};

export default StudentProfilepage;
