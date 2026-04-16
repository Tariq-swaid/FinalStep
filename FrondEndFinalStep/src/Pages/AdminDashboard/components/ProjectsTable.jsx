import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ProjectRow from "./ProjectRow";
import Pagination from "./Pagination";
import { DeleteProject } from "../../../components/Models/DeleteProject";
import { useQuery } from "@tanstack/react-query";
import AdminService from "../../../services/Admin.service";
import { useSelector } from "react-redux";

const ProjectsTable = ({ onActionClick }) => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [selectedStatus, setSelectedStatus] = useState("all");

  const { token } = useSelector((state) => state.auth);

  const getApiStatus = (uiStatus) => {
    switch (uiStatus) {
      case "waiting":
        return "Waiting";
      case "working":
        return "Working";
      case "completed":
        return "Completed";
      default:
        return "";
    }
  };

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["GetProjects", currentPage, itemsPerPage, selectedStatus],
    queryFn: () => {
      const apiStatus = getApiStatus(selectedStatus);
      return AdminService.GetProjectByAdmain(
        currentPage,
        itemsPerPage,
        apiStatus,
      );
    },
    enabled: !!token,
    keepPreviousData: true,
  });

  const projectsList = data?.data?.items || [];
  const apiMeta = data?.data || {};
  const totalPages = apiMeta.totalPages || 1;

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleDeleteClick = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const handleStatusChange = (status) => {
    setSelectedStatus(status);
    setCurrentPage(1);
  };

  const handleShowDetails = (project) => {
    navigate("/admin/project-details", { state: { project } });
  };

  const handleDeleteConfirm = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
    if (onActionClick) {
      onActionClick();
    }
  };

  return (
    <div className="content-section animate-slide-up animation-delay-600">
      {isLoading && (
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th
                  colSpan="8"
                  style={{
                    fontSize: "18px",
                    fontWeight: "bold",
                    padding: "15px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span>إدارة المشاريع</span>
                    <div
                      className="filter-buttons"
                      style={{
                        display: "flex",
                        gap: "10px",
                        flexWrap: "wrap",
                      }}
                    >
                      {[
                        { key: "all", label: "الكل" },
                        { key: "waiting", label: "قيد الانتظار" },
                        { key: "working", label: "قيد العمل" },
                        { key: "completed", label: "مكتمل" },
                      ].map((btn) => (
                        <button
                          key={btn.key}
                          onClick={() => handleStatusChange(btn.key)}
                          className={
                            selectedStatus === btn.key
                              ? "filter-btn active"
                              : "filter-btn"
                          }
                          style={{
                            padding: "8px 16px",
                            borderRadius: "6px",
                            border:
                              selectedStatus === btn.key
                                ? "2px solid #4f46e5"
                                : "1px solid #ddd",
                            backgroundColor:
                              selectedStatus === btn.key ? "#4f46e5" : "white",
                            color:
                              selectedStatus === btn.key ? "white" : "#333",
                            cursor: "pointer",
                            fontSize: "14px",
                            fontWeight: "500",
                            transition: "all 0.3s ease",
                          }}
                        >
                          {btn.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </th>
              </tr>
              <tr>
                <th>اسم المشروع</th>
                <th>الفكرة (الوصف)</th>
                <th>الحالة</th>
                <th>المشرف</th>
                <th>قائد الفريق</th>
                <th>عدد الأعضاء</th>
                <th>تاريخ البدء</th>
                <th>الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {[...Array(itemsPerPage)].map((_, index) => (
                <tr key={index} className="skeleton-row">
                  <td>
                    <div className="skeleton skeleton-text"></div>
                  </td>
                  <td>
                    <div className="skeleton skeleton-text"></div>
                  </td>
                  <td>
                    <div className="skeleton skeleton-badge"></div>
                  </td>
                  <td>
                    <div className="skeleton skeleton-text"></div>
                  </td>
                  <td>
                    <div className="skeleton skeleton-text"></div>
                  </td>
                  <td>
                    <div className="skeleton skeleton-badge"></div>
                  </td>
                  <td>
                    <div className="skeleton skeleton-text"></div>
                  </td>
                  <td>
                    <div className="skeleton skeleton-button"></div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {isError && (
        <div style={{ textAlign: "center", padding: "20px", color: "red" }}>
          خطأ: {error?.message}
        </div>
      )}

      {!isLoading && !isError && (
        <>
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th
                    colSpan="8"
                    style={{
                      fontSize: "18px",
                      fontWeight: "bold",
                      padding: "15px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span>إدارة المشاريع</span>
                      <div
                        className="filter-buttons"
                        style={{
                          display: "flex",
                          gap: "10px",
                          flexWrap: "wrap",
                        }}
                      >
                        {[
                          { key: "all", label: "الكل" },
                          { key: "waiting", label: "قيد الانتظار" },
                          { key: "working", label: "قيد العمل" },
                          { key: "completed", label: "مكتمل" },
                        ].map((btn) => (
                          <button
                            key={btn.key}
                            onClick={() => handleStatusChange(btn.key)}
                            className={
                              selectedStatus === btn.key
                                ? "filter-btn active"
                                : "filter-btn"
                            }
                            style={{
                              padding: "8px 16px",
                              borderRadius: "6px",
                              border:
                                selectedStatus === btn.key
                                  ? "2px solid #4f46e5"
                                  : "1px solid #ddd",
                              backgroundColor:
                                selectedStatus === btn.key
                                  ? "#4f46e5"
                                  : "white",
                              color:
                                selectedStatus === btn.key ? "white" : "#333",
                              cursor: "pointer",
                              fontSize: "14px",
                              fontWeight: "500",
                              transition: "all 0.3s ease",
                            }}
                          >
                            {btn.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </th>
                </tr>
                <tr>
                  <th>اسم المشروع</th>
                  <th>الفكرة (الوصف)</th>
                  <th>الحالة</th>
                  <th>المشرف</th>
                  {/* --- ADDED HEADER HERE --- */}
                  <th>قائد الفريق</th>
                  <th>عدد الأعضاء</th>
                  <th>تاريخ البدء</th>
                  <th>الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {projectsList.length > 0 ? (
                  projectsList.map((project) => (
                    <ProjectRow
                      key={project.id}
                      project={project}
                      onDeleteClick={handleDeleteClick}
                      ShowDetails={handleShowDetails}
                    />
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="8"
                      style={{ textAlign: "center", padding: "20px" }}
                    >
                      لا يوجد مشاريع
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}

      {isModalOpen && selectedProject && (
        <DeleteProject
          projectId={selectedProject.id}
          projectTitle={selectedProject.name}
          onClose={handleDeleteConfirm}
          isAdmin={true}
        />
      )}
    </div>
  );
};

export default ProjectsTable;
