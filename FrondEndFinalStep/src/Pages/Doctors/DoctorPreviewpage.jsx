import React from "react";
import DoctorPreviewProfile from "../../components/DoctorsProfile/DoctorPreviewProfile";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { SupervisorService } from "../../services/Supervisor.service";
import { ProjectService } from "../../services/Project.service";
import ProfileLoader from "../../components/UI/ProfileLoader";

// 1. HELPER: Updated to extract only IDs for the doctor profile view
const normalizeApiData = (apiData) => {
  if (!apiData) return null;
  const data = apiData.data || apiData;

  return {
    id: data.id || "",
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
    isAvailable: data.IsAvaliable || false,
    // We don't map projectIDs here because we pass the full list separately
  };
};

const DoctorPreviewpage = () => {
  const params = useParams();
  // Handle different param names safely
  const id = params.id || params.supervisorId || params.doctorId;

  // 2. FETCH PROJECTS (The list you want to appear in the dropdown)
  const { data: projectsResponse } = useQuery({
    queryKey: ["GetAllProjectsBySupervisorId", id], // Unique key
    queryFn: async () => {
      // Assuming this returns the JSON with { items: [...] }
      const response = await ProjectService.GetAllProjectsBySupervisorId(id);
      return response;
    },
  });
  const { data: completeProjectResponse } = useQuery({
    queryKey: ["GetAllProjectsBySupervisorId", id, true], // Unique key
    queryFn: async () => {
      // Assuming this returns the JSON with { items: [...] }
      const response = await ProjectService.GetAllProjectsBySupervisorId(id, true);
      return response;
    },
  });

  // 3. FETCH DOCTOR PROFILE
  const { data: apiProfileData, isLoading } = useQuery({
    queryKey: ["GetSupervisorProfile", id],
    queryFn: () => SupervisorService.GetSupervisorProfile(id),
    enabled: !!id,
  });

  if (isLoading) {
    return <ProfileLoader />;
  }

  // 4. PREPARE DATA
  const normalizedData = normalizeApiData(apiProfileData);

  // Extract the array of projects safely from the response
  // Checks if response has .items (pagination) or is just an array
  const projectsList = projectsResponse?.items || projectsResponse?.data || [];
  const completeProjectsList = completeProjectResponse?.items || completeProjectResponse?.data || [];
  return (
    <>
      <DoctorPreviewProfile
        profileData={normalizedData}
        projectsList={projectsList}
        completeProjectsList={completeProjectsList}// <--- PASSING THE LIST DOWN
      />
    </>
  );
};

export default DoctorPreviewpage;
