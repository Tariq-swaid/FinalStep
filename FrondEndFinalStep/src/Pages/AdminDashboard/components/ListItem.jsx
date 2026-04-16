import React from "react";
import {
  FaEnvelope,
  FaClock,
  FaExclamationCircle,
  FaCheckCircle,
  FaTrash,
} from "react-icons/fa";

const ListItem = ({
  id,
  title,
  authorEmail,
  createdAt,
  description,
  status,
  priority,
  onDelete,
}) => {
  // دالة تحويل التاريخ
  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));

    if (diffInHours < 1) return "منذ لحظات";
    if (diffInHours < 24) return `منذ ${diffInHours} ساعة`;
    if (diffInHours < 48) return "منذ يوم";
    return date.toLocaleDateString("ar-EG", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const getPriorityClass = (priority) => {
    switch (priority?.toLowerCase()) {
      case "high":
        return "priority-high";
      case "medium":
        return "priority-medium";
      case "low":
        return "priority-low";
      default:
        return "priority-low";
    }
  };

  // 🛠️ إصلاح: التعامل مع 0 أو null على أنها قيد الانتظار
  // Inside ListItem.jsx

  // FIX: Handle both Numbers (1, 2) AND Text ("Pending", "Resolved")
  const getStatusClass = (status) => {
    const statusStr = String(status).toLowerCase(); // Convert to lowercase for easier comparison

    // Check for "1" OR "pending"
    if (
      statusStr === "1" ||
      statusStr === "pending" ||
      statusStr === "0" ||
      statusStr === "unknown"
    )
      return "status-pending";

    // Check for "2" OR "resolved"
    if (statusStr === "2" || statusStr === "resolved") return "status-resolved";

    // Check for "3" OR "dismissed"
    if (
      statusStr === "3" ||
      statusStr === "dismissed" ||
      statusStr === "rejected"
    )
      return "status-dismissed";

    return "status-pending"; // Default
  };

  const getStatusText = (status) => {
    // Handle null/undefined
    if (!status) return "قيد الانتظار";

    const statusStr = String(status).toLowerCase();

    if (
      statusStr === "1" ||
      statusStr === "pending" ||
      statusStr === "0" ||
      statusStr === "unknown"
    )
      return "قيد الانتظار";

    if (statusStr === "2" || statusStr === "resolved") return "محلولة";

    if (
      statusStr === "3" ||
      statusStr === "dismissed" ||
      statusStr === "rejected"
    )
      return "مرفوضة";

    return status; // Return the actual text if we don't recognize it
  };

  const getPriorityText = (priority) => {
    switch (priority?.toLowerCase()) {
      case "high":
        return "عالية";
      case "medium":
        return "متوسطة";
      case "low":
        return "منخفضة";
      default:
        return "منخفضة";
    }
  };

  return (
    <div className="complaint-card animate-slide-up">
      <div className="complaint-header">
        <div className="complaint-title-section">
          <h4 className="complaint-title">{title}</h4>
          <span className="complaint-id">#{id}</span>
        </div>
        <div className="complaint-badges">
          <span className={`priority-badge ${getPriorityClass(priority)}`}>
            <FaExclamationCircle className="badge-icon" />
            {getPriorityText(priority)}
          </span>
          <span className={`status-badge ${getStatusClass(status)}`}>
            <FaCheckCircle className="badge-icon" />
            {getStatusText(status)}
          </span>
        </div>
      </div>

      <p className="complaint-description">{description}</p>

      <div className="complaint-footer">
        <div className="complaint-meta">
          <span className="meta-item">
            <FaEnvelope className="meta-icon" />
            {authorEmail}
          </span>
          <span className="meta-item">
            <FaClock className="meta-icon" />
            {formatDate(createdAt)}
          </span>
        </div>
        {onDelete && (
          <button
            className="delete-complaint-btn"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(id);
            }}
            title="حذف الشكوى"
          >
            <FaTrash />
          </button>
        )}
      </div>
    </div>
  );
};

export default ListItem;
