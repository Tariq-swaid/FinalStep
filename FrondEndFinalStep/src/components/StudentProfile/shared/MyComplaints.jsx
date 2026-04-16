import React, { useState } from "react";
import { ComplaintService } from "../../../services";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { useLanguage } from "../../../hooks/useLanguage";
import {
  FaCheckCircle,
  FaClock,
  FaExclamationCircle,
  FaUserShield,
  FaInbox,
  FaTrash,
  FaEdit,
} from "react-icons/fa";
import "./MyComplaints.css";
import { toast } from "react-toastify";
import UpdateComplaintModal from "../../Models/UpdateComplaintModal";

const MyComplaints = () => {
  const { token } = useSelector((state) => state.auth);
  const { t, language } = useLanguage();
  const queryClient = useQueryClient();
  const [deleteConfirm, setDeleteConfirm] = useState({ show: false, id: null });
  const [updateModal, setUpdateModal] = useState({
    show: false,
    complaint: null,
  });

  const DeleteMyComplaint = useMutation({
    mutationFn: (complaintId) => ComplaintService.DeleteComplaint(complaintId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myComplaints"] });
      toast.success(t("complaints.deleteSuccess"));
      setDeleteConfirm({ show: false, id: null });
    },
    onError: (error) => {
      console.error("Error deleting complaint:", error);
      toast.error(t("complaints.deleteError"));
      setDeleteConfirm({ show: false, id: null });
    },
  });

  const handleDelete = (complaintId) => {
    setDeleteConfirm({ show: true, id: complaintId });
  };

  const confirmDelete = () => {
    if (deleteConfirm.id) {
      DeleteMyComplaint.mutate(deleteConfirm.id);
    }
  };

  const cancelDelete = () => {
    setDeleteConfirm({ show: false, id: null });
  };

  const handleUpdate = (complaint) => {
    setUpdateModal({ show: true, complaint });
  };

  console.log("Current language:", language);
  console.log("Test translation:", t("complaints.myComplaints"));

  const { data, isLoading, isError } = useQuery({
    queryKey: ["myComplaints"],
    queryFn: () => ComplaintService.GetMyComplaints(),
    enabled: !!token,
  });

  // Safe data extraction (handles both direct array or nested pagination)
  const complaints = data?.data?.items || data?.items || [];

  console.log("MyComplaints Data:", data);
  console.log("Complaints Array:", complaints);

  // Helper: Format Date
  const formatDate = (dateString) => {
    if (!dateString) return t("complaints.noDate");
    return new Date(dateString).toLocaleDateString(t("complaints.locale"), {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Helper: Status Configuration
  const getStatusConfig = (status) => {
    const s = String(status).toLowerCase();

    // 2 = Resolved
    if (s === "resolved" || s === "2")
      return {
        className: "status-accepted",
        icon: <FaCheckCircle />,
        text: t("complaints.statusResolved"),
      };

    // 3 = Dismissed
    if (s === "dismissed" || s === "rejected" || s === "3")
      return {
        className: "status-rejected",
        icon: <FaExclamationCircle />,
        text: t("complaints.statusDismissed"),
      };

    // 1 (or 0/Unknown) = Pending
    return {
      className: "status-pending",
      icon: <FaClock />,
      text: t("complaints.statusPending"),
    };
  };

  // Helper: Priority Class
  const getPriorityClass = (priority) => {
    const p = String(priority).toLowerCase();
    if (p === "high") return "priority-high";
    if (p === "medium") return "priority-medium";
    return "priority-low";
  };

  // Helper: Priority Translation
  const getPriorityText = (priority) => {
    const p = String(priority).toLowerCase();
    if (p === "high") return t("complaints.priorityHigh");
    if (p === "medium") return t("complaints.priorityMedium");
    if (p === "low") return t("complaints.priorityLow");
    return t("complaints.noPriority");
  };

  if (isLoading) {
    return (
      <div className="sidebar-state-container">
        <div className="spinner"></div>
        <p>{t("common.loading")}</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="sidebar-state-container error">
        <FaExclamationCircle className="state-icon" />
        <p>{t("complaints.unavailable")}</p>
      </div>
    );
  }

  return (
    <div
      className="my-complaints-sidebar"
      style={{
        padding: "2rem",
        backgroundColor: "var(--bg-color)",
        minHeight: "100vh",
      }}
    >
      <div className="sidebar-header" style={{ marginBottom: "2rem" }}>
        <h3 style={{ fontSize: "2rem", color: "var(--text-color)" }}>
          {t("complaints.myComplaints")}
        </h3>
        <span className="count-badge">{complaints.length}</span>
      </div>

      {complaints.length === 0 ? (
        <div className="sidebar-state-container">
          <FaInbox className="state-icon" />
          <p>{t("complaints.noComplaints")}</p>
        </div>
      ) : (
        <div className="sidebar-list">
          {complaints.map((complaint) => {
            const statusConfig = getStatusConfig(complaint.status);

            return (
              <div
                key={complaint.id}
                className="sidebar-card"
                style={{
                  backgroundColor: "var(--card-bg)",
                  padding: "1.5rem",
                  marginBottom: "1rem",
                  border: "1px solid var(--border-color)",
                  borderRadius: "10px",
                }}
              >
                {/* ID and Date */}
                <div
                  className="card-top"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "1rem",
                  }}
                >
                  <span
                    className="complaint-id"
                    style={{
                      fontSize: "0.9rem",
                      color: "var(--text-color-secondary)",
                    }}
                  >
                    #{complaint.id}
                  </span>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "1rem",
                    }}
                  >
                    <span
                      className="complaint-date"
                      style={{
                        fontSize: "0.85rem",
                        color: "var(--text-color-secondary)",
                      }}
                    >
                      {formatDate(complaint.createdAt)}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleUpdate(complaint);
                      }}
                      className="update-complaint-btn"
                      style={{
                        background: "transparent",
                        border: "none",
                        color: "#3498db",
                        cursor: "pointer",
                        fontSize: "1.2rem",
                        padding: "0.5rem",
                        transition: "all 0.2s",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        zIndex: 10,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = "#2980b9";
                        e.currentTarget.style.transform = "scale(1.1)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = "#3498db";
                        e.currentTarget.style.transform = "scale(1)";
                      }}
                      title={t("common.edit")}
                    >
                      <FaEdit />
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(complaint.id);
                      }}
                      className="delete-complaint-btn"
                      style={{
                        background: "transparent",
                        border: "none",
                        color: "#e74c3c",
                        cursor: "pointer",
                        fontSize: "1.2rem",
                        padding: "0.5rem",
                        transition: "all 0.2s",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        zIndex: 10,
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.color = "#c0392b";
                        e.currentTarget.style.transform = "scale(1.1)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.color = "#e74c3c";
                        e.currentTarget.style.transform = "scale(1)";
                      }}
                      title={t("complaints.delete")}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </div>

                {/* Title */}
                <h4
                  className="card-title"
                  style={{
                    fontSize: "1.2rem",
                    fontWeight: "600",
                    color: "var(--text-color)",
                    marginBottom: "1rem",
                  }}
                >
                  {complaint.title}
                </h4>

                {/* Description */}
                <p
                  style={{
                    color: "var(--text-color-secondary)",
                    marginBottom: "1rem",
                    lineHeight: "1.6",
                  }}
                >
                  {complaint.description}
                </p>

                {/* Status Row */}
                <div
                  className="card-meta-row"
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div
                    className={`status-badge ${statusConfig.className}`}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      padding: "0.5rem 1rem",
                      borderRadius: "20px",
                      fontSize: "0.85rem",
                      fontWeight: "600",
                    }}
                  >
                    {statusConfig.icon}
                    <span>{statusConfig.text}</span>
                  </div>

                  <span
                    className={`priority-text ${getPriorityClass(
                      complaint.priority
                    )}`}
                    style={{ fontWeight: "700", fontSize: "0.85rem" }}
                  >
                    {t("complaints.priority")}:{" "}
                    {getPriorityText(complaint.priority)}
                  </span>
                </div>

                {/* Admin Note Preview (Only if exists) */}
                {complaint.adminNotes && (
                  <div
                    className="admin-note-preview"
                    style={{
                      marginTop: "1rem",
                      paddingTop: "1rem",
                      borderTop: "1px solid var(--border-color)",
                      color: "var(--primary-color)",
                    }}
                  >
                    <FaUserShield className="admin-icon" />
                    <span>
                      {t("complaints.adminResponse")}: {complaint.adminNotes}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* Update Complaint Modal */}
      <UpdateComplaintModal
        isOpen={updateModal.show}
        onClose={() => setUpdateModal({ show: false, complaint: null })}
        complaint={updateModal.complaint}
      />

      {/* Delete Confirmation Modal */}
      {deleteConfirm.show && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
          onClick={cancelDelete}
        >
          <div
            style={{
              backgroundColor: "var(--card-bg)",
              padding: "2rem",
              borderRadius: "12px",
              maxWidth: "400px",
              width: "90%",
              boxShadow: "0 10px 40px rgba(0, 0, 0, 0.3)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
              <FaExclamationCircle
                style={{
                  fontSize: "3rem",
                  color: "#e74c3c",
                  marginBottom: "1rem",
                }}
              />
              <h3
                style={{ color: "var(--text-color)", marginBottom: "0.5rem" }}
              >
                {t("complaints.confirmDelete")}
              </h3>
            </div>
            <div
              style={{
                display: "flex",
                gap: "1rem",
                justifyContent: "center",
              }}
            >
              <button
                onClick={cancelDelete}
                style={{
                  padding: "0.75rem 1.5rem",
                  borderRadius: "8px",
                  border: "1px solid var(--border-color)",
                  backgroundColor: "transparent",
                  color: "var(--text-color)",
                  cursor: "pointer",
                  fontSize: "1rem",
                  fontWeight: "500",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "var(--border-color)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                }}
              >
                {t("common.cancel")}
              </button>
              <button
                onClick={confirmDelete}
                style={{
                  padding: "0.75rem 1.5rem",
                  borderRadius: "8px",
                  border: "none",
                  backgroundColor: "#e74c3c",
                  color: "white",
                  cursor: "pointer",
                  fontSize: "1rem",
                  fontWeight: "500",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#c0392b";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "#e74c3c";
                }}
              >
                {t("common.delete")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyComplaints;
