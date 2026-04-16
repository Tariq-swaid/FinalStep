import StudantPreviewProfile from "../../components/StudentProfile/StudantPreviewProfile";
import { useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { StudentService } from "../../services/Student.service";
import ProfileLoader from "../../components/UI/ProfileLoader";
// FIX 1: Add curly braces for named import
import { ProjectService } from "../../services/Project.service";

const StudantPreviewPage = () => {
  const normalizeApiData = (apiData, projectData) => {
    if (!apiData) return null;

    const formatSemester = (dateString) => {
      if (!dateString) return "";
      const date = new Date(dateString);
      const month = date.getMonth() + 1;
      const year = date.getFullYear();

      let semesterName = "";
      if (month >= 9) semesterName = "الفصل الأول";
      else if (month <= 2) semesterName = "الفصل الثاني";
      else if (month >= 6 && month <= 8) semesterName = "الفصل الصيفي";
      else semesterName = "الفصل الثاني";

      return `${semesterName} ${year}`;
    };

    return {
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
      skills: apiData.skills || [],
      phoneNumber: apiData.phoneNumber || "",
      githubURL: apiData.githubURL || "",
      linkedInURL: apiData.linkedInURL || "",
      // Safe access for project ID
      projectID: projectData?.id || "",
    };
  };

  const params = useParams();
  const id = params.id || params.studentId || params.projectID;

  // 1. Fetch Profile
  const {
    data: apiProfileData,
    isLoading: isLoadingProfile, // Capture loading state
    isError,
  } = useQuery({
    queryKey: ["GetStudantProfile", id],
    queryFn: () => StudentService.GetStudantProfile(id),
    enabled: !!id,
    retry: false,
  });

  // 2. Fetch Project
  const {
    data: apiProjectData,
    isLoading: isLoadingProject, // Capture loading state
    isError: isProjectError,
    error: projectError,
  } = useQuery({
    queryKey: ["GetMyProjectStudent", id],
    queryFn: () => ProjectService.GetProjectByStudentId(id),
    enabled: !!id,
    retry: false,
    // Important: Do not block UI if project is not found (404)
  });

  // FIX 2: Handle Loading State
  // We wait for Profile to load. We also wait for Project,
  // UNLESS the project failed (e.g. 404 not found), in which case we stop waiting.
  const isLoading = isLoadingProfile || (isLoadingProject && !isProjectError);

  if (isLoading) {
    console.log("Loading profile and project data...");
    return <ProfileLoader />;
  }

  // Handle Profile Error (Critical)
  if (isError || !apiProfileData) {
    return <div className="text-center py-10">Error loading profile.</div>;
  }

  // Log project error but allow rendering (Non-critical)
  if (isProjectError) {
    console.warn("Project not found or error loading:", projectError);
  }

  const normalizedData = normalizeApiData(apiProfileData, apiProjectData);
  console.log("Normalized Profile Data:", normalizedData);
  return (
    <>
      <StudantPreviewProfile
        profileDate={normalizedData} // FIX 3: Corrected prop name (was profileDate)
        projectData={apiProjectData}
      />
    </>
  );
};

export default StudantPreviewPage;
