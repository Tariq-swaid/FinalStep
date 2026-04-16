import React from "react";
import { useNavigate } from "react-router-dom";
import useLanguage from "../../../../hooks/useLanguage";

const ActiveProject = ({ activeProject }) => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  if (!activeProject) {
    return null;
  }

  const handleViewDetails = () => {
    navigate(`/projects/${activeProject.id}`);
  };

  return (
    <div
      className="p-6 rounded-lg border shadow-sm"
      style={{
        borderColor: "var(--border-color)",
        backgroundColor: "var(--card-bg)",
      }}
    >
      {/* Header with Title and Status */}
      <div className="mb-4">
        <h4
          className="text-xl font-bold mb-3"
          style={{ color: "var(--primary-color)" }}
        >
          {activeProject.title}
        </h4>
        <div className="flex flex-wrap gap-2 items-center">
          <span className="text-xs font-semibold bg-green-100 text-green-700 px-3 py-1 rounded-full">
            {t("studentProfile.active")}
          </span>
          {activeProject.hasOpenings && (
            <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
              {t("studentProfile.acceptingMembers") || "قبول أعضاء"}
            </span>
          )}
        </div>
      </div>

      {/* Main Description */}
      {activeProject.longDescription && (
        <p className="text-sm text-gray-600 mb-4 leading-relaxed">
          {activeProject.longDescription}
        </p>
      )}

      {/* Project Stats */}
      <div
        className="grid grid-cols-2 gap-4 mb-4 p-4 rounded-lg"
        style={{ backgroundColor: "var(--hover-bg)" }}
      >
        <div>
          <p className="text-xs text-gray-500 mb-1">
            {t("studentProfile.projectType") || "نوع المشروع"}
          </p>
          <p
            className="text-sm font-semibold"
            style={{ color: "var(--text-color)" }}
          >
            {activeProject.projectType}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">
            {t("studentProfile.supervisor") || "المشرف"}
          </p>
          <p
            className="text-sm font-semibold"
            style={{ color: "var(--text-color)" }}
          >
            {activeProject.supervisorName || t("studentProfile.notAssigned")}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">
            {t("studentProfile.teamSize") || "حجم الفريق"}
          </p>
          <p
            className="text-sm font-semibold"
            style={{ color: "var(--text-color)" }}
          >
            {activeProject.currentMemberCount} / {activeProject.numberOfUsers}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 mb-1">
            {t("studentProfile.technologies") || "التقنيات"}
          </p>
          <p
            className="text-sm font-semibold"
            style={{ color: "var(--text-color)" }}
          >
            {activeProject.technologyIds?.length || 0}{" "}
            {t("studentProfile.tech") || "تقنية"}
          </p>
        </div>
      </div>

      {/* View Details Button */}
      <button
        onClick={handleViewDetails}
        className="w-full py-2 px-4 rounded-lg font-medium transition-colors"
        style={{
          backgroundColor: "var(--primary-color)",
          color: "white",
        }}
        onMouseEnter={(e) => {
          e.target.style.opacity = "0.9";
        }}
        onMouseLeave={(e) => {
          e.target.style.opacity = "1";
        }}
      >
        {t("studentProfile.projectDetails") || "تفاصيل المشروع"}
      </button>
    </div>
  );
};

export default ActiveProject;
