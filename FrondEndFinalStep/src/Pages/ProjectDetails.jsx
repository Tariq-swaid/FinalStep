import React from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { ProjectService } from "../services";
import InviteStudentButton from "../components/UI/Buttons/InviteStudentButton";
import RequestSupervisionButton from "../components/UI/Buttons/RequestSupervisionButton";
import UpdateProjectButton from "../components/UI/Buttons/UpdateProjectButton";
import DeleteProjectButton from "../components/UI/Buttons/DeleteProjectButton";
import RemoveMemberButton from "../components/UI/Buttons/RemoveMemberButton";
import LeaveTeamButton from "../components/UI/Buttons/LeaveTeamButton";
import JoinProjectButton from "../components/UI/Buttons/JoinProjectButton";
import ChangeManagerButton from "../components/UI/Buttons/ChangeManagerButton";
import RequestToSuperviseButton from "../components/UI/Buttons/RequestToSuperviseButton";
import LeaveSupervisorButton from "../components/UI/Buttons/LeaveSupervisorButton";
import ReceivedMarksSection from "../components/Evaluation/ReceivedMarksSection";
import { useLanguage } from "../hooks/useLanguage";
import {
  Users,
  Calendar,
  UserCheck,
  Code,
  Star,
  UserPlus,
  ArrowLeft,
  Lightbulb,
  Briefcase,
  Award,
  FileText,
  Share2,
  Heart,
} from "lucide-react";
import { toast } from "react-toastify";

const ProjectDetails = () => {
  const { t, isRTL } = useLanguage();
  const navigate = useNavigate();
  const { ProjectId } = useParams();
  const userId = useSelector((state) => state?.auth?.userId);
  const userRole = useSelector((state) => state?.auth?.role);
  const isInProject = useSelector((state) => state?.auth?.user?.isInProject);
  const { data: project, isLoading: loading } = useQuery({
    queryKey: ["Project", ProjectId],
    queryFn: () => ProjectService.GetProjectById(ProjectId),
  });
  const getProjectSemester = (fullDate) => {
    const month = new Date(fullDate).getMonth() + 1;
    return month >= 10 || month <= 1 ? t("common.firstSemester") : t("common.secondSemester");
  };
  if (loading)
    return (
      <div className="min-h-screen bg-[var(--bg-color)] flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--primary-color)]"></div>
          <p className="mt-4 text-[var(--text-color)]">
            {t("pages.projectDetailsPage.loading")}
          </p>
        </div>
      </div>
    );

  if (!project)
    return (
      <div className="min-h-screen bg-[var(--bg-color)] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[var(--danger-color)] text-xl font-semibold mb-4">
            {t("pages.projectDetailsPage.loadingError")}
          </p>
          <button
            onClick={() => navigate(-1)}
            className="px-6 py-2 bg-[var(--primary-color)] text-white rounded-lg hover:shadow-lg transition-shadow"
          >
            {t("common.back")}
          </button>
        </div>
      </div>
    );

  const isManager = project.teamMembers?.some(
    (member) => member.studentId === userId && member.isManager
  );

  const isMember = project.teamMembers?.some(
    (member) => member.studentId === userId
  );

  // Check if current user is the supervisor of this project
  const isSupervisor = userRole === "Supervisor" && project.supervisorId === userId;

  // Check if supervisor but not supervising this project
  const isSupervisorNotAssigned =
    userRole === "Supervisor" && !isSupervisor && !project.supervisorId;

  // Check if project is complete
  const isProjectComplete = project.statusId === 3;

  // Check if student can rate supervisor
  const canRateSupervisor = isMember && isProjectComplete;
  console.log("Project Data:", project);
  console.log("User Role:", userRole);
  console.log("Is Member:", isMember);
  console.log("Is Manager:", isManager);
  console.log("Is Supervisor:", isSupervisor);
  console.log("Is Supervisor Not Assigned:", isSupervisorNotAssigned);
  console.log("Is Project Complete:", isProjectComplete);
  console.log("Can Rate Supervisor:", canRateSupervisor);
  console.log("User ID:", userId);
  console.log("Project Supervisor ID:", project.supervisorId);

  return (
    <div
      className={`min-h-screen bg-[var(--bg-color)] py-8 px-4 ${isRTL ? "dir-rtl" : "dir-ltr"
        }`}
    >
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-[var(--primary-color)] hover:text-[var(--primary-color-hover)] mb-6 transition-colors font-medium"
        >
          <ArrowLeft className="w-5 h-5" />
          {t("common.back")}
        </button>

        {/* Hero Section with Image */}
        <div className="relative h-72 rounded-xl overflow-hidden shadow-xl mb-8">
          {project.pictureUrl ? (
            <img
              src={project.pictureUrl}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[var(--primary-color)] via-[var(--primary-color)] to-[var(--primary-color-hover)] flex items-center justify-center">
              <Briefcase className="w-24 h-24 text-white opacity-30" />
            </div>
          )}
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm flex flex-col justify-between p-6">
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-4xl font-bold text-[var(--text-light)] mb-2">
                  {project.title}
                </h1>
                <div className="flex items-center gap-2 text-[var(--text-light)]">
                  <Briefcase className="w-5 h-5" />
                  <span className="text-sm font-medium text-[var(--text-light)]">
                    {project.projectType}
                  </span>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(window.location.href);
                    toast.info(
                      t("common.linkCopied") || "Link copied to clipboard!"
                    );
                  }}
                  className="p-3 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-full transition-all group"
                  title="Share project"
                >
                  <Share2 className="w-6 h-6 text-[var(--text-light)]" />
                </button>
              </div>
            </div>
            {/* Project Meta */}
            <div className="flex gap-6 text-[var(--text-light)] flex-wrap">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-[var(--text-light)]" />
                <span className="text-sm text-[var(--text-light)]">
                  {project.currentMemberCount}/{project.numberOfUsers}{" "}
                  {t("projects.members")}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[var(--text-light)]" />
                <span className="text-sm text-[var(--text-light)]">
                  {new Date(project.year).getFullYear()}
                </span>
              </div>
              {project.hasOpenings && (
                <div className="flex items-center gap-2 px-3 py-1 bg-green-500/30 rounded-full">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse "></span>
                  <span className="text-sm text-[var(--text-light)]">
                    {t("projects.openings")}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Description Card */}
            <div className="bg-[var(--card-bg)] rounded-xl shadow-md border border-[var(--border-color)] p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-[var(--primary-color)] rounded-lg">
                  <FileText className="w-5 h-5 text-[var(--text-light)]" />
                </div>
                <h2 className="text-xl font-bold text-[var(--text-color)]">
                  {t("pages.projectDetailsPage.projectDetails")}
                </h2>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-sm font-semibold text-[var(--text-color-secondary)] mb-1 uppercase tracking-wide">
                    {t("pages.projectDetailsPage.shortDescription")}
                  </h3>
                  <p className="text-[var(--text-color-secondary)] leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>
                <div className="border-t border-[var(--border-color)] pt-4">
                  <h3 className="text-sm font-semibold text-[var(--text-color-secondary)] mb-2 uppercase tracking-wide flex items-center gap-2">
                    <Lightbulb className="w-4 h-4" />
                    {t("pages.projectDetailsPage.mainIdea")}
                  </h3>
                  <p className="text-[var(--text-color)] leading-relaxed">
                    {project.longDescription}
                  </p>
                </div>
              </div>
            </div>

            {/* Technologies Card */}
            <div className="bg-[var(--card-bg)] rounded-xl shadow-md border border-[var(--border-color)] p-6 hover:shadow-lg transition-shadow mt-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-[var(--primary-color)] rounded-lg">
                  <Code className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-[var(--text-color)]">
                  {t("pages.projectDetailsPage.technologies")}
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.technologyIds?.length ? (
                  project.technologyIds.map((tech, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-[var(--primary-color)] to-[var(--primary-color-hover)] text-white shadow-sm hover:shadow-md transition-shadow"
                    >
                      {tech}
                    </span>
                  ))
                ) : (
                  <span className="text-[var(--text-color-secondary)]">
                    {t("pages.projectDetailsPage.noTechnologies")}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Sidebar */}
          <div className="space-y-6">
            {/* Project Info Card */}
            <div className="bg-[var(--card-bg)] rounded-xl shadow-md border border-[var(--border-color)] p-6 hover:shadow-lg transition-shadow">
              <h3 className="text-lg font-bold text-[var(--text-color)] mb-4 flex items-center gap-2">
                <Award className="w-5 h-5 text-[var(--primary-color)]" />
                {t("pages.projectDetailsPage.projectInfo")}
              </h3>
              <div className="space-y-3">
                <div className="pb-3 border-b border-[var(--border-color)]">
                  <p className="text-xs font-semibold text-[var(--text-color-secondary)] uppercase tracking-wide mb-1">
                    {t("pages.projectDetailsPage.projectTitle")}
                  </p>
                  <p className="text-[var(--text-color)] font-medium line-clamp-2">
                    {project.title}
                  </p>
                </div>
                <div className="pb-3 border-b border-[var(--border-color)]">
                  <p className="text-xs font-semibold text-[var(--text-color-secondary)] uppercase tracking-wide mb-1">
                    {t("pages.projectDetailsPage.semester")}
                  </p>
                  <p className="text-[var(--text-color)] font-medium">
                    {getProjectSemester(project?.year)}
                  </p>
                </div>
                <div className="pb-3 border-b border-[var(--border-color)]">
                  <p className="text-xs font-semibold text-[var(--text-color-secondary)] uppercase tracking-wide mb-1">
                    {t("pages.projectDetailsPage.year")}
                  </p>
                  <p className="text-[var(--text-color)] font-medium">
                    {new Date(project.year).getFullYear()}
                  </p>
                </div>
                <div className="pb-3 border-b border-[var(--border-color)]">
                  <p className="text-xs font-semibold text-[var(--text-color-secondary)] uppercase tracking-wide mb-1">
                    {t("pages.projectDetailsPage.manager")}
                  </p>
                  <p className="text-[var(--text-color)] font-medium">
                    {project.teamMembers?.find((member) => member.isManager)
                      ?.fullName || t("pages.projectDetailsPage.noManagerAssigned")}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-[var(--text-color-secondary)] uppercase tracking-wide mb-1">
                    {t("pages.projectDetailsPage.allowedCount")}
                  </p>
                  <p className="text-[var(--text-color)] font-medium">
                    {project.numberOfUsers}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-3 mt-5">
              <div className="bg-gradient-to-br from-[var(--primary-color)] to-[var(--primary-color-hover)] rounded-xl p-4 text-[var(--text-light)] shadow-md">
                <p className="text-xs font-medium opacity-90 mb-1 text-[var(--text-light)]">
                  {t("projects.current")}
                </p>
                <p className="text-3xl  text-[var(--text-light)]">
                  {project.currentMemberCount}
                </p>
              </div>
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-4 text-[var(--text-light)] shadow-md">
                <p className="text-xs font-medium opacity-90 mb-1 text-[var(--text-light)]">
                  {t("projects.available")}
                </p>
                <p className="text-3xl  text-[var(--text-light)]">
                  {project.numberOfUsers - project.currentMemberCount}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Supervisor Section */}
        {project.supervisorId && (
          <div className="bg-[var(--card-bg)] rounded-xl shadow-md border border-[var(--border-color)] p-6 mb-8 hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 bg-[var(--primary-color)] rounded-lg">
                <Users className="w-5 h-5 text-white" />
              </div>
              <h2 className="text-xl font-bold text-[var(--text-color)]">
                {t("pages.projectDetailsPage.supervisor")}
              </h2>
            </div>

            <div
              onClick={() => navigate(`/Doctors/${project.supervisorId}`)}
              className="bg-[var(--bg-color)] border border-[var(--border-color)] rounded-lg p-4 hover:border-[var(--primary-color)] hover:shadow-md transition-all group cursor-pointer max-w-xs"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="relative">
                  {project.supervisorPictureUrl ? (
                    <img
                      src={project.supervisorPictureUrl}
                      alt={project.supervisorName}
                      className="w-12 h-12 rounded-full object-cover border-2 border-[var(--primary-color)]"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--primary-color)] to-[var(--primary-color-hover)] flex items-center justify-center text-white font-bold text-sm">
                      {project.supervisorName?.charAt(0)}
                    </div>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-[var(--text-color)] truncate group-hover:text-[var(--primary-color)] transition-colors">
                    {project.supervisorName}
                  </h3>
                  <p className="text-xs text-[var(--text-color-secondary)]">
                    {t("pages.projectDetailsPage.supervisor")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Team Members Section */}
        <div className="bg-[var(--card-bg)] rounded-xl shadow-md border border-[var(--border-color)] p-6 mb-8 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-3 bg-[var(--primary-color)] rounded-lg">
              <Users className="w-5 h-5 text-white" />
            </div>
            <h2 className="text-xl font-bold text-[var(--text-color)]">
              {t("pages.projectDetailsPage.teamMembers")}
            </h2>
            <span className="ml-auto px-3 py-1 bg-[var(--primary-color)] text-white rounded-full text-sm font-medium">
              {project.teamMembers?.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {project.teamMembers?.map((member) => (
              <div
                key={member.studentId}
                onClick={() => navigate(`/Students/${member.studentId}`)}
                className="bg-[var(--bg-color)] border border-[var(--border-color)] rounded-lg p-4 hover:border-[var(--primary-color)] hover:shadow-md transition-all group cursor-pointer"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="relative">
                    {member.pictureUrl ? (
                      <img
                        src={member.pictureUrl}
                        alt={member.fullName}
                        className="w-12 h-12 rounded-full object-cover border-2 border-[var(--primary-color)]"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--primary-color)] to-[var(--primary-color-hover)] flex items-center justify-center text-white font-bold text-sm">
                        {member.fullName.charAt(0)}
                      </div>
                    )}
                    {member.isManager && (
                      <div className="absolute -top-1 -right-1 w-5 h-5 bg-yellow-500 rounded-full flex items-center justify-center text-white text-xs font-bold border-2 border-[var(--card-bg)]">
                        ★
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-[var(--text-color)] truncate group-hover:text-[var(--primary-color)] transition-colors">
                      {member.fullName}
                    </h3>
                    <p className="text-xs text-[var(--text-color-secondary)] flex items-center gap-1">
                      <span
                        className={`w-2 h-2 rounded-full ${member.gender === "ذكر" || member.gender === "Male"
                          ? "bg-blue-500"
                          : "bg-pink-500"
                          }`}
                      ></span>
                      {member.gender}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {member.isManager ? (
                    <span className="flex-1 px-3 py-1 bg-yellow-100 text-yellow-800 text-xs font-semibold rounded-full text-center">
                      {t("pages.projectDetailsPage.manager_badge")}
                    </span>
                  ) : (
                    <span className="flex-1 px-3 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full text-center">
                      {t("projects.member")}
                    </span>
                  )}
                  {isManager && !member.isManager && (
                    <div onClick={(e) => e.stopPropagation()}>
                      <RemoveMemberButton
                        studentId={member.studentId}
                        projectId={project.id}
                      />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Evaluation Section - Show ReceivedMarksSection if project is complete */}
        {isProjectComplete && (
          <div className="mb-8">
            <ReceivedMarksSection projectId={project.id} />
          </div>
        )}

        {/* Status Message - Project is Complete */}
        {isProjectComplete && (
          <div
            className="mb-8 p-4 rounded-lg border-l-4"
            style={{
              backgroundColor: "var(--status-accepted-bg)",
              borderLeftColor: "var(--success-color)",
              color: "var(--status-accepted-text)",
            }}
          >
            <p className="font-semibold">
              ℹ️{" "}
              {t("evaluation.projectEnded") ||
                "This project has been completed. You cannot perform actions on this project."}
            </p>
          </div>
        )}

        {/* Action Buttons Section */}
        {!isProjectComplete && (
          <div className="bg-[var(--card-bg)] rounded-xl shadow-md border border-[var(--border-color)] p-6">
            <h2 className="text-lg font-bold text-[var(--text-color)] mb-6">
              {t("common.actions")}
            </h2>

            {isSupervisor ? (
              // Supervisor (of this project) Actions
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                {/* <ChangeManagerButton
                  projectId={project.id}
                  teamMembers={project.teamMembers}
                  currentManagerId={userId}
                /> */}
                <InviteStudentButton projectId={project.id} />
                <LeaveSupervisorButton projectId={project.id} />
              </div>
            ) : isSupervisorNotAssigned ? (
              // Supervisor (not assigned to this project) - Show request supervision button
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <RequestToSuperviseButton projectId={project.id} />
              </div>
            ) : isManager ? (
              // Manager (Student) Actions
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <InviteStudentButton projectId={project.id} />

                {project.supervisorId == null && (
                  <RequestSupervisionButton projectId={project.id} />
                )}
                <UpdateProjectButton projectId={project.id} />
                <ChangeManagerButton
                  projectId={project.id}
                  teamMembers={project.teamMembers}
                  currentManagerId={userId}
                />
                <DeleteProjectButton projectId={project.id} />
              </div>
            ) : (
              // Non-Manager Actions
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                {!isMember && !isInProject && (
                  <JoinProjectButton projectId={project.id} />
                )}

                {isMember && (
                  <div>
                    <LeaveTeamButton projectId={project.id} />
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Evaluation Actions Section */}
        {isProjectComplete && (
          <div className="bg-[var(--card-bg)] rounded-xl shadow-md border border-[var(--border-color)] p-6 mt-8">
            <h2 className="text-lg font-bold text-[var(--text-color)] mb-6 flex items-center gap-2">
              <Award className="w-5 h-5 text-[var(--primary-color)]" />
              {t("evaluation.evaluation")}
            </h2>
            <div className="flex flex-wrap gap-3">
              {/* Supervisor Evaluation Button */}
              {isSupervisor && (
                <button
                  onClick={() => navigate(`/mark/${project.id}`)}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[var(--primary-color)] to-[var(--primary-color-hover)] text-white rounded-lg hover:shadow-lg transition-shadow font-medium"
                >
                  <Award className="w-4 h-4" />
                  {t("evaluation.evaluateProject") || "Evaluate Project"}
                </button>
              )}

              {/* Student Rating Button */}
              {canRateSupervisor && !isSupervisor && (
                <button
                  onClick={() => navigate(`/evaluate/${project.id}`)}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-lg hover:shadow-lg transition-shadow font-medium"
                >
                  <Star className="w-4 h-4" />
                  {t("evaluation.rateSupervisor") || "Rate Supervisor"}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetails;
