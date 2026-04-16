import React from "react";
import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { SupervisorService } from "../../services";
import DoctorProfile from "../../components/DoctorsProfile/DoctorProfile";
import ProfileLoader from "../../components/UI/ProfileLoader";
import { ProjectService } from "../../services/Project.service";

// Helper outside component to avoid recreation on render
// 1. HELPER: Updated to extract only IDs for the doctor profile view
const normalizeApiData = (apiData) => {
  if (!apiData) return null;
  const data = apiData.data || apiData;

  return {
    firstName: data.firstName || "",
    lastName: data.lastName || "",
    supervisorId: data.supervisorId || "",
    gender: data.gender || "",
    email: data.email || "",
    bio: data.bio || "",
    pictureUrl: data.pictureUrl || "",
    academicDegree: data.academicDegree || "",
    phoneNumber: data.phoneNumber || "",
    timeWork: data.timeWork || "",
    addressOffice: data.addressOffice || "",
    googleScolerURL: data.googleScolerURL || "",
    linkedInURL: data.linkedInURL || "",
    researchGateURL: data.researchGateURL || "",
    githubURL: data.githubURL || "",
    selectMajor: data.selectMajor || "",
    currentProjectTitle: data.currentProjectTitle || "",
    isAvailable: data.isAvaliable,
    // We don't map projectIDs here because we pass the full list separately
  };
};

const DoctorProfilePage = () => {
  const token = useSelector((state) => state.auth.token);
  const userId = useSelector((state) => state.auth.userId);

  const {
    data: normalizedProfileData,
    isLoading,
  } = useQuery({
    queryKey: ["supervisorProfile", userId],
    queryFn: async () => {
      // FIX: Added return and await
      const response = await SupervisorService.GetMyProfile();
      return response;
    },
    enabled: !!token,
    select: normalizeApiData, // Transforms data automatically after fetch
  });

  const { data: projectsResponse } = useQuery({
    queryKey: ["GetAllProjectsBySupervisorId", userId], // Unique key
    queryFn: async () => {
      // Assuming this returns the JSON with { items: [...] }
      const response = await ProjectService.GetAllProjectsBySupervisorId(userId);
      return response;
    },
  });
  const { data: completeProjectsResponse } = useQuery({
    queryKey: ["GetAllProjectsBySupervisorId", userId, true], // Unique key
    queryFn: async () => {
      // Assuming this returns the JSON with { items: [...] }
      const response = await ProjectService.GetAllProjectsBySupervisorId(userId, true);
      return response;
    },
  });

  if (!token) return <div>Please log in to view your profile</div>;

  if (isLoading) return <ProfileLoader />;


  const projectsList = projectsResponse?.items || projectsResponse?.data || [];
  const completeProjectsList = completeProjectsResponse?.items || completeProjectsResponse?.data || [];
  return (
    <DoctorProfile
      profileData={normalizedProfileData}
      projectsList={projectsList}
      completeProjectsList={completeProjectsList}
    />
  );
};

export default DoctorProfilePage;
