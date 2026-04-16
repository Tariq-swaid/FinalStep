import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import SectionCard from "../../shared/SectionCard";
import {
  Folder,
  Visibility,
  CalendarToday,
  Person,
  PlayArrow,
  ArrowBack,
  Group,
  Code,
  PersonAdd,
  School,
} from "@mui/icons-material";
import useLanguage from "../../../../hooks/useLanguage";

const StudentProjectsPreview = ({ activeProject }) => {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [selectedProject, setSelectedProject] = useState(null);

  // Get status badge
  const getStatusBadge = () => {
    return (
      <span
        className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border gap-1"
        style={{
          backgroundColor: "var(--status-pending-bg)",
          color: "var(--status-pending-text)",
          borderColor: "var(--status-pending-border)",
        }}
      >
        <PlayArrow fontSize="small" />
        {t("profile.projectInProgress")}
      </span>
    );
  };

  // Full Width Project Card Component
  const FullWidthProjectCard = ({ project }) => {
    if (!project) return null;

    return (
      <div
        className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-xl p-6 hover:border-[var(--primary-color)] hover:shadow-lg transition-all duration-300 cursor-pointer group mb-4"
        onClick={() => setSelectedProject(project)}
      >
        <div className="flex flex-col gap-4">
          {/* Header Section */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
            <div className="flex items-start gap-3 flex-1">
              <Folder className="text-[var(--primary-color)] text-2xl mt-1 flex-shrink-0" />
              <div className="flex-1">
                <h4 className="font-bold text-xl text-[var(--text-color)] group-hover:text-[var(--primary-color)] transition-colors duration-300 mb-2">
                  {project.title}
                </h4>
                <p className="text-[var(--text-color-secondary)] leading-relaxed line-clamp-2">
                  {project.shortDescription ||
                    project.longDescription ||
                    t("profile.projectInProgress")}
                </p>
              </div>
            </div>
            {getStatusBadge()}
          </div>

          {/* Technologies */}
          {project.technologyIds && project.technologyIds.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              <Code fontSize="small" className="text-[var(--primary-color)]" />
              {project.technologyIds.map((tech, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-[var(--bg-light)] text-[var(--text-color)] rounded-full text-xs font-medium border border-[var(--border-color)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          )}

          {/* Project Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="flex items-center text-[var(--text-color-secondary)] bg-[var(--bg-light)] rounded-lg p-3">
              <Person
                fontSize="small"
                className="ml-2 text-[var(--primary-color)]"
              />
              <div>
                <div className="text-xs text-[var(--text-color-secondary)]">
                  {t("profile.supervisor")}
                </div>
                <div className="font-medium text-[var(--text-color)]">
                  {project.supervisorName || "لا يوجد"}
                </div>
              </div>
            </div>

            <div className="flex items-center text-[var(--text-color-secondary)] bg-[var(--bg-light)] rounded-lg p-3">
              <Group
                fontSize="small"
                className="ml-2 text-[var(--primary-color)]"
              />
              <div>
                <div className="text-xs text-[var(--text-color-secondary)]">
                  أعضاء الفريق
                </div>
                <div className="font-medium text-[var(--text-color)]">
                  {project.currentMemberCount || 0} /{" "}
                  {project.numberOfUsers || 0}
                </div>
              </div>
            </div>

            <div className="flex items-center text-[var(--text-color-secondary)] bg-[var(--bg-light)] rounded-lg p-3">
              <CalendarToday
                fontSize="small"
                className="ml-2 text-[var(--primary-color)]"
              />
              <div>
                <div className="text-xs text-[var(--text-color-secondary)]">
                  {t("profile.projectYear")}
                </div>
                <div className="font-medium text-[var(--text-color)]">
                  {project.year ? new Date(project.year).getFullYear() : "2024"}
                </div>
              </div>
            </div>

            <div className="flex items-center text-[var(--text-color-secondary)] bg-[var(--bg-light)] rounded-lg p-3">
              <PersonAdd
                fontSize="small"
                className="ml-2 text-[var(--primary-color)]"
              />
              <div>
                <div className="text-xs text-[var(--text-color-secondary)]">
                  حالة الانضمام
                </div>
                <div className="font-medium text-[var(--text-color)]">
                  {project.hasOpenings ? "متاح" : "مكتمل"}
                </div>
              </div>
            </div>
          </div>

          {/* Team Members Preview */}
          {project.teamMembers && project.teamMembers.length > 0 && (
            <div className="flex items-center gap-3 pt-3 border-t border-[var(--border-color)]">
              <span className="text-sm text-[var(--text-color-secondary)]">
                الفريق:
              </span>
              <div className="flex -space-x-2">
                {project.teamMembers.slice(0, 5).map((member, index) => (
                  <div
                    key={index}
                    className="relative group"
                    title={member.fullName}
                  >
                    {member.pictureUrl ? (
                      <img
                        src={member.pictureUrl}
                        alt={member.fullName}
                        className="w-10 h-10 rounded-full border-2 border-[var(--card-bg)] object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-full border-2 border-[var(--card-bg)] bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-sm font-bold">
                        {member.fullName?.charAt(0) || "U"}
                      </div>
                    )}
                    {member.isManager && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-yellow-500 rounded-full border-2 border-[var(--card-bg)] flex items-center justify-center">
                        <span className="text-white text-[8px]">★</span>
                      </div>
                    )}
                  </div>
                ))}
                {project.teamMembers.length > 5 && (
                  <div className="w-10 h-10 rounded-full border-2 border-[var(--card-bg)] bg-[var(--bg-light)] flex items-center justify-center text-xs font-medium text-[var(--text-color)]">
                    +{project.teamMembers.length - 5}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* View Details Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/projects/${project.id}`);
            }}
            className="bg-[var(--primary-color)] text-white px-4 py-2 rounded-lg hover:opacity-90 transition-all duration-200 flex items-center justify-center text-sm font-medium mt-2"
          >
            <Visibility fontSize="small" className="ml-2" />
            {t("profile.projectViewDetails")}
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      <SectionCard
        title={t("profile.myProjects")}
        icon={<Folder sx={{ color: "var(--primary-color)" }} />}
      >
        {/* Active Project Content */}
        <div className="min-h-[300px]">
          {activeProject ? (
            <div className="space-y-4">
              <FullWidthProjectCard project={activeProject} />
            </div>
          ) : (
            <div className="text-center py-16 text-[var(--text-color-secondary)]">
              <PlayArrow className="text-6xl mb-6 mx-auto opacity-50" />
              <p className="text-lg">{t("profile.noActiveProjects")}</p>
            </div>
          )}
        </div>
      </SectionCard>

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-[var(--modal-bg)] rounded-xl p-6 max-w-5xl w-full max-h-[90vh] overflow-y-auto border border-[var(--border-color)]">
            {/* Modal Header */}
            <div className="flex justify-between items-start mb-6 pb-4 border-b border-[var(--border-color)]">
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="text-[var(--text-color-secondary)] hover:text-[var(--primary-color)] transition-colors duration-200 p-1"
                >
                  <ArrowBack />
                </button>
                <div>
                  <h3 className="text-2xl font-bold text-[var(--text-color)] flex items-center gap-2">
                    <Folder className="text-[var(--primary-color)] text-3xl" />
                    {selectedProject.title}
                  </h3>
                  <p className="text-sm text-[var(--text-color-secondary)] mt-1">
                    {selectedProject.projectType}
                  </p>
                </div>
              </div>
              {getStatusBadge()}
            </div>

            <div className="space-y-6">
              {/* Short Description */}
              {selectedProject.shortDescription && (
                <div className="bg-[var(--bg-light)] rounded-xl p-4">
                  <p className="text-[var(--text-color)] font-medium">
                    {selectedProject.shortDescription}
                  </p>
                </div>
              )}

              {/* Technologies */}
              {selectedProject.technologyIds &&
                selectedProject.technologyIds.length > 0 && (
                  <div className="bg-[var(--bg-light)] rounded-xl p-4">
                    <h4 className="font-semibold text-lg text-[var(--text-color)] mb-3 flex items-center gap-2">
                      <Code className="text-[var(--primary-color)]" />
                      التقنيات المستخدمة
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologyIds.map((tech, index) => (
                        <span
                          key={index}
                          className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-lg text-sm font-medium shadow-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

              {/* Project Info Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="flex items-center bg-[var(--bg-light)] rounded-xl p-4 gap-3">
                  <Person className="text-[var(--primary-color)] text-3xl" />
                  <div>
                    <div className="text-sm text-[var(--text-color-secondary)]">
                      المشرف
                    </div>
                    <div className="font-semibold text-[var(--text-color)] text-lg">
                      {selectedProject.supervisorName || "لا يوجد"}
                    </div>
                  </div>
                </div>

                <div className="flex items-center bg-[var(--bg-light)] rounded-xl p-4 gap-3">
                  <CalendarToday className="text-[var(--primary-color)] text-3xl" />
                  <div>
                    <div className="text-sm text-[var(--text-color-secondary)]">
                      سنة المشروع
                    </div>
                    <div className="font-semibold text-[var(--text-color)] text-lg">
                      {selectedProject.year
                        ? new Date(selectedProject.year).getFullYear()
                        : "2024"}
                    </div>
                  </div>
                </div>

                <div className="flex items-center bg-[var(--bg-light)] rounded-xl p-4 gap-3">
                  <Group className="text-[var(--primary-color)] text-3xl" />
                  <div>
                    <div className="text-sm text-[var(--text-color-secondary)]">
                      عدد الأعضاء
                    </div>
                    <div className="font-semibold text-[var(--text-color)] text-lg">
                      {selectedProject.currentMemberCount || 0} /{" "}
                      {selectedProject.numberOfUsers || 0}
                    </div>
                  </div>
                </div>

                <div className="flex items-center bg-[var(--bg-light)] rounded-xl p-4 gap-3">
                  <PersonAdd className="text-[var(--primary-color)] text-3xl" />
                  <div>
                    <div className="text-sm text-[var(--text-color-secondary)]">
                      حالة الانضمام
                    </div>
                    <div className="font-semibold text-[var(--text-color)] text-lg">
                      {selectedProject.hasOpenings
                        ? "متاح للانضمام"
                        : "الفريق مكتمل"}
                    </div>
                  </div>
                </div>
              </div>

              {/* Long Description */}
              {selectedProject.longDescription && (
                <div className="bg-[var(--bg-light)] rounded-xl p-6">
                  <h4 className="font-semibold text-lg text-[var(--text-color)] mb-3">
                    وصف المشروع
                  </h4>
                  <p className="text-[var(--text-color-secondary)] leading-relaxed">
                    {selectedProject.longDescription}
                  </p>
                </div>
              )}

              {/* Team Members */}
              {selectedProject.teamMembers &&
                selectedProject.teamMembers.length > 0 && (
                  <div className="bg-[var(--bg-light)] rounded-xl p-6">
                    <h4 className="font-semibold text-lg text-[var(--text-color)] mb-4 flex items-center gap-2">
                      <Group className="text-[var(--primary-color)]" />
                      أعضاء الفريق ({selectedProject.teamMembers.length})
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedProject.teamMembers
                        .filter((member) => !member.isDeleted)
                        .map((member, index) => (
                          <div
                            key={index}
                            className="flex items-center gap-3 bg-[var(--card-bg)] rounded-lg p-3 border border-[var(--border-color)]"
                          >
                            <div className="relative">
                              {member.pictureUrl ? (
                                <img
                                  src={member.pictureUrl}
                                  alt={member.fullName}
                                  className="w-12 h-12 rounded-full object-cover border-2 border-[var(--primary-color)]"
                                />
                              ) : (
                                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white text-lg font-bold border-2 border-[var(--primary-color)]">
                                  {member.fullName?.charAt(0) || "U"}
                                </div>
                              )}
                              {member.isManager && (
                                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-yellow-500 rounded-full border-2 border-[var(--card-bg)] flex items-center justify-center">
                                  <span className="text-white text-xs">★</span>
                                </div>
                              )}
                            </div>
                            <div className="flex-1">
                              <div className="font-semibold text-[var(--text-color)]">
                                {member.fullName}
                                {member.isManager && (
                                  <span className="mr-2 text-xs bg-yellow-500 text-white px-2 py-0.5 rounded-full">
                                    قائد
                                  </span>
                                )}
                              </div>
                              <div className="text-sm text-[var(--text-color-secondary)]">
                                {member.studentId}
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                )}

              {/* Actions */}
              <div className="flex gap-3 justify-end pt-4 border-t border-[var(--border-color)]">
                <button
                  onClick={() => setSelectedProject(null)}
                  className="px-6 py-3 text-[var(--text-color-secondary)] border border-[var(--border-color)] rounded-xl hover:bg-[var(--hover-bg)] hover:text-[var(--primary-color)] hover:border-[var(--primary-color)] transition-all duration-200 cursor-pointer font-medium"
                >
                  {t("profile.close")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default StudentProjectsPreview;
