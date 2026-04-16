import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import SectionCard from "../../shared/SectionCard";
import useLanguage from "../../../../hooks/useLanguage";
import GroupsIcon from "@mui/icons-material/Groups";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import PersonIcon from "@mui/icons-material/Person";
import ArticleIcon from "@mui/icons-material/Article";
import CodeIcon from "@mui/icons-material/Code"; // Icon for technologies
import SchoolIcon from "@mui/icons-material/School"; // Icon for project type
import ViewModuleIcon from "@mui/icons-material/ViewModule";
import ViewListIcon from "@mui/icons-material/ViewList";
import MarkProject from "../../../UI/Buttons/MarkProject";

const SupervisedProjectsSection = ({ projectsData = [], completeProjectsList = [] }) => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("active"); // 'active', 'completed'
  const [viewMode, setViewMode] = useState("grid"); // 'grid' or 'list'


  // --- Statistics Calculation ---
  const stats = useMemo(() => {
    const allProjects = [...projectsData, ...completeProjectsList];
    return {
      active: projectsData.length,
      completed: completeProjectsList.length,
      total: allProjects.length,
      // Calculate unique students across all projects
      students: [
        ...new Set(
          allProjects.flatMap(
            (p) => p.teamMembers?.map((m) => m.studentId) || []
          )
        ),
      ].length,
    };
  }, [projectsData, completeProjectsList]);

  const tabs = [
    {
      id: "active",
      label: t("supervisedProjects.activeProjects") || "Active Projects",
      count: stats.active,
      icon: PlayArrowIcon,
    },
    {
      id: "completed",
      label: t("supervisedProjects.completedProjects") || "Completed Projects",
      count: stats.completed,
      icon: CheckCircleIcon,
    },
  ];

  // --- Helper to format date ---
  const formatDate = (dateString) => {
    if (!dateString || dateString.startsWith("0001")) return "TBD";
    return new Date(dateString).toLocaleDateString("en-GB"); // DD/MM/YYYY format
  };

  const ProjectCard = ({ project, type }) => {
    const handleViewDetails = () => {
      navigate(`/projects/${project.id}`);
    };

    const handleActionClick = (e) => {
      e.stopPropagation();
    };

    return (
      <div
        onClick={handleViewDetails}
        className={`p-4 rounded-xl transition-all duration-300 cursor-pointer group relative overflow-hidden bg-[var(--card-bg)] ${type === "active"
          ? "hover:border-[var(--primary-color)] hover:shadow-lg"
          : "hover:border-[var(--primary-color)] hover:shadow-lg"
          } ${viewMode === "list" ? "mb-4" : "h-full"} 
        hover:scale-[1.02] hover:bg-[var(--hover-bg)] border border-transparent`}
        style={{
          boxShadow: "var(--btn-shadow)",
        }}
      >
        <div className="flex justify-between items-start mb-3 relative z-10">
          <div className="flex-1">
            <h5 className="font-bold text-[var(--text-color)] text-lg group-hover:text-[var(--primary-color)] transition-colors duration-300">
              {project.title}
            </h5>
            {/* Project Type Badge */}
            <div className="flex items-center gap-1 mt-1">
              <SchoolIcon
                sx={{ fontSize: 14, color: "var(--text-color-secondary)" }}
              />
              <span className="text-xs text-[var(--text-color-secondary)]">
                {project.projectType}
              </span>
            </div>
          </div>

          <span
            className={`text-xs px-2 py-1 rounded-full ml-2 whitespace-nowrap transition-all duration-300 ${type === "active"
              ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-100"
              : "bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-200"
              }`}
          >
            {type === "active" ? "In Progress" : "Completed"}
          </span>
        </div>

        {/* Students Info */}
        <div className="mb-3 relative z-10">
          <div className="flex items-center mb-2">
            <PersonIcon
              fontSize="small"
              className="ml-1 text-[var(--text-color)] group-hover:text-[var(--primary-color)] transition-colors duration-300"
            />
            <span className="text-sm font-medium text-[var(--text-color)]">
              {t("supervisedProjects.students") || "Students"}:
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {project.teamMembers && project.teamMembers.length > 0 ? (
              project.teamMembers.map((member) => (
                <div
                  key={member.studentId}
                  className="flex items-center gap-1 text-xs px-2 py-1 rounded-full bg-[var(--primary-color--overlay)] text-[var(--text-color)] border border-[var(--border-color)]"
                >
                  {/* Optional: Show small avatar if available */}
                  {/* {member.pictureUrl && (
                  <img src={member.pictureUrl} alt="" className="w-4 h-4 rounded-full" />
                 )} */}
                  <span>{member.fullName}</span>
                  {member.isManager && (
                    <span
                      title="Manager"
                      className="text-[var(--primary-color)] text-[10px]"
                    >
                      ★
                    </span>
                  )}
                </div>
              ))
            ) : (
              <span className="text-xs text-gray-500 italic">
                No members assigned
              </span>
            )}
          </div>
        </div>

        {/* Technologies Used (New Section based on JSON) */}
        {project.technologyIds && project.technologyIds.length > 0 && (
          <div className="mb-3 relative z-10">
            <div className="flex items-center gap-1 mb-1">
              <CodeIcon
                fontSize="small"
                className="text-[var(--text-color-secondary)]"
              />
              <span className="text-xs text-[var(--text-color-secondary)]">
                Tech Stack
              </span>
            </div>
            <div className="flex flex-wrap gap-1">
              {project.technologyIds.map((tech, idx) => (
                <span
                  key={idx}
                  className="text-[10px] px-1.5 py-0.5 rounded border border-[var(--border-color)] text-[var(--text-color-secondary)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Dates */}
        <div className="grid grid-cols-1 gap-2 text-sm relative z-10 mt-auto pt-2 border-t border-[var(--border-color)]">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <CalendarTodayIcon
                fontSize="small"
                className="mr-2 text-[var(--text-color)] group-hover:text-[var(--primary-color)]"
              />
              <span className="text-[var(--text-color-secondary)] text-xs">
                {type === "active"
                  ? t("supervisedProjects.expectedCompletion") || "Target Date"
                  : t("supervisedProjects.completionDate") || "Date"}
              </span>
            </div>
            <div className="font-medium text-[var(--text-color)]">
              {formatDate(project.year)}
            </div>
          </div>
        </div>

        {/* Action for Completed Projects */}
        {type === "completed" && (
          <div className="mt-3 flex justify-end items-center relative z-50" onClick={handleActionClick}>
            <MarkProject projectId={project.id} />
          </div>
        )}
      </div>
    );
  };

  // --- Main Render ---
  return (
    <div className="space-y-6">
      <SectionCard
        title={
          t("supervisedProjects.supervisedProjects") || "Supervised Projects"
        }
        icon={<GroupsIcon sx={{ color: "var(--primary-color)" }} />}
      >
        {/* Tabs */}
        <div className="flex border-b border-[var(--border-color)] mb-6">
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 py-3 px-4 text-center font-medium transition-all duration-200 cursor-pointer flex items-center justify-center ${activeTab === tab.id
                  ? "border-b-2 border-[var(--primary-color)] text-[var(--primary-color)]"
                  : "text-[var(--text-color-secondary)] hover:text-[var(--primary-color)]"
                  }`}
              >
                <IconComponent className="ml-2" />
                {tab.label}
                <span
                  className={`text-xs px-2 py-1 rounded-full mr-2 ml-2 ${activeTab === tab.id
                    ? "bg-[var(--primary-color)] text-white"
                    : "bg-[var(--bg-color)] text-[var(--text-color)]"
                    }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
          <div className="text-sm text-[var(--text-color-secondary)]">
            Showing {activeTab === "active" ? stats.active : stats.completed}{" "}
            projects
          </div>
          <div className="flex gap-2 items-center">
            <div className="flex gap-1 bg-[var(--bg-color)] p-1 rounded-lg border border-[var(--border-color)]">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-md ${viewMode === "grid"
                  ? "bg-[var(--card-bg)] shadow-sm text-[var(--primary-color)]"
                  : "text-[var(--text-color-secondary)]"
                  }`}
              >
                <ViewModuleIcon fontSize="small" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-md ${viewMode === "list"
                  ? "bg-[var(--card-bg)] shadow-sm text-[var(--primary-color)]"
                  : "text-[var(--text-color-secondary)]"
                  }`}
              >
                <ViewListIcon fontSize="small" />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="min-h-[200px]">
          {activeTab === "active" ? (
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 md:grid-cols-2 gap-4"
                  : "space-y-4"
              }
            >
              {projectsData.map((project) => (
                <ProjectCard key={project.id} project={project} type="active" />
              ))}
              {projectsData.length === 0 && (
                <div className="text-center py-12 col-span-2 text-[var(--text-color-secondary)]">
                  <PlayArrowIcon className="text-gray-400 text-4xl mb-2" />
                  <p>
                    {t("supervisedProjects.noActiveProjects") ||
                      "No active projects"}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div
              className={
                viewMode === "grid"
                  ? "grid grid-cols-1 md:grid-cols-2 gap-4"
                  : "space-y-4"
              }
            >
              {completeProjectsList.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  type="completed"
                />
              ))}
              {completeProjectsList.length === 0 && (
                <div className="text-center py-12 col-span-2 text-[var(--text-color-secondary)]">
                  <CheckCircleIcon className="text-gray-400 text-4xl mb-2" />
                  <p>
                    {t("supervisedProjects.noCompletedProjects") ||
                      "No completed projects"}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </SectionCard>
    </div>
  );
};

export default SupervisedProjectsSection;
