import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import SectionCard from "../../shared/SectionCard";
import {
  Folder,
  Person,
  CalendarToday,
  School,
  PlayArrow,
  CheckCircle,
  Code,
  Group,
  ChevronLeft,
  ChevronRight,
} from "@mui/icons-material";
import useLanguage from "../../../../hooks/useLanguage";

const SupervisedProjectsSectionPreview = ({ projectsData = [], completeProjectsList = [] }) => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("active");
  const [currentPage, setCurrentPage] = useState(1);
  const projectsPerPage = 4;


  // Pagination
  const getCurrentProjects = () => {
    const sourceList =
      activeTab === "active" ? projectsData : completeProjectsList;
    const startIndex = (currentPage - 1) * projectsPerPage;
    return sourceList.slice(startIndex, startIndex + projectsPerPage);
  };

  const getTotalPages = () => {
    const total =
      activeTab === "active" ? projectsData.length : completeProjectsList.length;
    return Math.ceil(total / projectsPerPage) || 1;
  };

  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
  };

  React.useEffect(() => {
    setCurrentPage(1);
  }, [activeTab]);

  // Helper: Format Type String
  const formatProjectType = (typeString) => {
    if (!typeString) return "Project";
    if (typeString === "Project By Students")
      return t("DoctorPreview.studentProject") || "Student Project";
    if (typeString === "Project By Doctor")
      return t("DoctorPreview.doctorProject") || "Doctor Project";
    return typeString;
  };

  // Helper: Format Date
  const formatDate = (dateString) => {
    if (!dateString || dateString.startsWith("0001")) return "TBD";
    return new Date(dateString).getFullYear();
  };

  // Helper: Status Badge
  const getStatusBadge = (isActive) => {
    if (!isActive) {
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border gap-1 bg-green-100 text-green-800 border-green-200">
          <CheckCircle fontSize="small" style={{ fontSize: "1rem" }} />
          {t("DoctorPreview.completed") || "Completed"}
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border gap-1 bg-blue-100 text-blue-800 border-blue-200">
        <PlayArrow fontSize="small" style={{ fontSize: "1rem" }} />
        {t("DoctorPreview.inProgress") || "In Progress"}
      </span>
    );
  };

  // --- Project Card Component ---
  const ProjectPreviewCard = ({ project, isActive }) => (
    <div
      onClick={() => navigate(`/projects/${project.id}`)}
      className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-xl p-5 hover:border-[var(--primary-color)] hover:shadow-md transition-all duration-300 group h-full flex flex-col cursor-pointer"
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <Folder className="text-[var(--primary-color)] text-2xl mt-1 flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <h4
              className="font-bold text-lg text-[var(--text-color)] group-hover:text-[var(--primary-color)] transition-colors duration-300 mb-1 truncate"
              title={project.title}
            >
              {project.title}
            </h4>
            <p className="text-sm text-[var(--text-color-secondary)] line-clamp-2 min-h-[40px]">
              {project.shortDescription ||
                project.longDescription ||
                t("DoctorPreview.noDescription")}
            </p>
          </div>
        </div>
        <div className="flex-shrink-0">{getStatusBadge(isActive)}</div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-2 gap-3 mb-4 mt-auto">
        {/* Team Size */}
        <div className="flex items-center gap-2 text-[var(--text-color-secondary)] bg-[var(--bg-light)] rounded-lg p-2">
          <Group fontSize="small" className="text-[var(--primary-color)]" />
          <div className="min-w-0">
            <div className="text-[10px] text-[var(--text-color-secondary)] uppercase tracking-wider">
              {t("DoctorPreview.teamSize") || "Team"}
            </div>
            <div className="font-medium text-sm text-[var(--text-color)] truncate">
              {project.currentMemberCount} / {project.numberOfUsers}
            </div>
          </div>
        </div>

        {/* Year */}
        <div className="flex items-center gap-2 text-[var(--text-color-secondary)] bg-[var(--bg-light)] rounded-lg p-2">
          <CalendarToday
            fontSize="small"
            className="text-[var(--primary-color)]"
          />
          <div className="min-w-0">
            <div className="text-[10px] text-[var(--text-color-secondary)] uppercase tracking-wider">
              {t("DoctorPreview.year") || "Year"}
            </div>
            <div className="font-medium text-sm text-[var(--text-color)] truncate">
              {formatDate(project.year)}
            </div>
          </div>
        </div>

        {/* Project Type */}
        <div className="flex items-center gap-2 text-[var(--text-color-secondary)] bg-[var(--bg-light)] rounded-lg p-2 col-span-2">
          <School fontSize="small" className="text-[var(--primary-color)]" />
          <div className="min-w-0">
            <div className="text-[10px] text-[var(--text-color-secondary)] uppercase tracking-wider">
              {t("DoctorPreview.type") || "Type"}
            </div>
            <div className="font-medium text-sm text-[var(--text-color)] truncate">
              {formatProjectType(project.projectType)}
            </div>
          </div>
        </div>
      </div>

      {/* Technologies */}
      {project.technologyIds && project.technologyIds.length > 0 && (
        <div className="pt-3 border-t border-[var(--border-color)]">
          <div className="flex items-center gap-1 mb-2">
            <Code
              fontSize="small"
              className="text-[var(--text-color-secondary)]"
              style={{ fontSize: "1rem" }}
            />
            <span className="text-xs text-[var(--text-color-secondary)] font-medium">
              {t("DoctorPreview.technologies") || "Stack"}:
            </span>
          </div>
          <div className="flex flex-wrap gap-1">
            {project.technologyIds.slice(0, 4).map((tech, idx) => (
              <span
                key={idx}
                className="text-[10px] px-2 py-0.5 bg-[var(--bg-light)] border border-[var(--border-color)] rounded text-[var(--text-color-secondary)]"
              >
                {tech}
              </span>
            ))}
            {project.technologyIds.length > 4 && (
              <span className="text-[10px] px-2 py-0.5 text-[var(--text-color-secondary)]">
                +{project.technologyIds.length - 4}
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );

  const totalPages = getTotalPages();
  const currentProjects = getCurrentProjects();
  const activeCount = projectsData.length;
  const completedCount = completeProjectsList.length;

  return (
    <SectionCard
      title={t("DoctorPreview.supervisedProjects") || "Supervised Projects"}
      icon={<Folder sx={{ color: "var(--primary-color)" }} />}
    >
      {/* Navigation Tabs */}
      <div className="flex border-b border-[var(--border-color)] mb-6">
        <button
          className={`flex-1 py-3 px-4 text-center font-medium transition-all duration-200 cursor-pointer flex items-center justify-center ${activeTab === "active"
            ? "border-b-2 border-[var(--primary-color)] text-[var(--primary-color)]"
            : "text-[var(--text-color-secondary)] hover:text-[var(--primary-color)]"
            }`}
          onClick={() => setActiveTab("active")}
        >
          <PlayArrow className="ml-2" fontSize="small" />
          {t("DoctorPreview.activeProjects") || "Active"}
          <span
            className={`text-xs px-2 py-1 rounded-full mr-2 ml-2 ${activeTab === "active"
              ? "bg-[var(--primary-color)] text-white"
              : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300"
              }`}
          >
            {activeCount}
          </span>
        </button>
        <button
          className={`flex-1 py-3 px-4 text-center font-medium transition-all duration-200 cursor-pointer flex items-center justify-center ${activeTab === "completed"
            ? "border-b-2 border-[var(--primary-color)] text-[var(--primary-color)]"
            : "text-[var(--text-color-secondary)] hover:text-[var(--primary-color)]"
            }`}
          onClick={() => setActiveTab("completed")}
        >
          <CheckCircle className="ml-2" fontSize="small" />
          {t("DoctorPreview.completedProjects") || "Completed"}
          <span
            className={`text-xs px-2 py-1 rounded-full mr-2 ml-2 ${activeTab === "completed"
              ? "bg-[var(--primary-color)] text-white"
              : "bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-300"
              }`}
          >
            {completedCount}
          </span>
        </button>
      </div>

      {/* Project List */}
      <div className="min-h-[300px]">
        {currentProjects.length > 0 ? (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {currentProjects.map((project, index) => (
                <ProjectPreviewCard
                  key={project.id || index}
                  project={project}
                  isActive={activeTab === "active"}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-2 mt-8 pt-6 border-t border-[var(--border-color)]">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className="p-2 rounded-lg border border-[var(--border-color)] disabled:opacity-50 hover:bg-[var(--hover-bg)]"
                >
                  <ChevronRight />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (page) => (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`px-3 py-2 rounded-lg transition-colors ${currentPage === page
                        ? "bg-[var(--primary-color)] text-white"
                        : "text-[var(--text-color-secondary)] hover:bg-[var(--hover-bg)]"
                        }`}
                    >
                      {page}
                    </button>
                  )
                )}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className="p-2 rounded-lg border border-[var(--border-color)] disabled:opacity-50 hover:bg-[var(--hover-bg)]"
                >
                  <ChevronLeft />
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-16 text-[var(--text-color-secondary)]">
            {activeTab === "active" ? (
              <PlayArrow className="text-6xl mb-6 mx-auto opacity-20" />
            ) : (
              <CheckCircle className="text-6xl mb-6 mx-auto opacity-20" />
            )}
            <p className="text-lg">
              {activeTab === "active"
                ? t("DoctorPreview.noActiveProjects") ||
                "No active projects found"
                : t("DoctorPreview.noCompletedProjects") ||
                "No completed projects found"}
            </p>
          </div>
        )}
      </div>

      {/* Summary Stats Footer */}
      <div className="mt-6 pt-6 border-t border-[var(--border-color)]">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-xl font-bold text-[var(--primary-color)]">
              {activeCount}
            </div>
            <div className="text-xs text-[var(--text-color-secondary)]">
              {t("DoctorPreview.activeProjects") || "Active"}
            </div>
          </div>
          <div>
            <div className="text-xl font-bold text-green-600">
              {completedCount}
            </div>
            <div className="text-xs text-[var(--text-color-secondary)]">
              {t("DoctorPreview.completedProjects") || "Completed"}
            </div>
          </div>
          <div>
            <div className="text-xl font-bold text-[var(--text-color)]">
              {activeCount + completedCount}
            </div>
            <div className="text-xs text-[var(--text-color-secondary)]">
              {t("DoctorPreview.totalProjects") || "Total"}
            </div>
          </div>
        </div>
      </div>
    </SectionCard>
  );
};

export default SupervisedProjectsSectionPreview;
