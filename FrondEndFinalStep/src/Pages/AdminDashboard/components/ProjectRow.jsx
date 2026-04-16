import { FaTrash, FaEye } from "react-icons/fa";
const ProjectRow = ({ project, onDeleteClick, ShowDetails }) => {
  // Destructure keys including teamMembers
  const {
    name,
    description,
    status,
    supervisor,
    createdDate,
    numberOfUsers,
    teamMembers,
  } = project;

  // Format Date
  const formattedDate = createdDate
    ? new Date(createdDate).toLocaleDateString("en-GB")
    : "غير محدد";

  // --- NEW LOGIC: Find Team Leader ---
  // We look for a member where isManager is true OR role is "Team Lead"
  const teamLeader = teamMembers?.find(
    (member) => member.isManager === true || member.role === "Team Lead"
  );
  const leaderName = teamLeader
    ? `${teamLeader.firstName} ${teamLeader.lastName}`
    : "غير محدد";

  const getStatusStyle = (statusString) => {
    const statusKey = statusString?.toLowerCase() || "";

    const statusMap = {
      waiting: {
        backgroundColor: "var(--status-busy-bg)",
        color: "var(--status-busy-text)",
        text: "قيد الانتظار",
      },
      working: {
        backgroundColor: "var(--status-pending-bg)",
        color: "var(--status-pending-text)",
        text: "قيد العمل",
      },
      completed: {
        backgroundColor: "var(--status-accepted-bg)",
        color: "var(--status-accepted-text)",
        text: "مكتمل",
      },
    };

    return (
      statusMap[statusKey] || {
        backgroundColor: "#f3f4f6",
        color: "#374151",
        text: statusString || "غير معروف",
      }
    );
  };

  const statusConfig = getStatusStyle(status);

  return (
    <tr>
      <td className="fw-bold">{name}</td>
      <td
        className="text-secondary"
        style={{
          maxWidth: "200px",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {description || "لا يوجد وصف"}
      </td>

      <td>
        <span
          className="status-badge"
          style={{
            backgroundColor: statusConfig.backgroundColor,
            color: statusConfig.color,
          }}
        >
          {statusConfig.text}
        </span>
      </td>

      <td>{supervisor || "بدون مشرف"}</td>

      {/* --- ADDED COLUMN: Team Leader Name --- */}
      <td style={{ fontWeight: "500", color: "#4b5563" }}>{leaderName}</td>

      <td>{numberOfUsers}</td>
      <td>{formattedDate}</td>

      <td>
        <div className="flex gap-2">
          <button
            className="action-btn"
            onClick={() => ShowDetails?.(project)}
            aria-label={`عرض ${name}`}
            title="عرض المشروع"
          >
            <FaEye />
          </button>
          <button
            className="action-btn"
            onClick={() => onDeleteClick?.(project)}
            aria-label={`حذف ${name}`}
            title="حذف المشروع"
          >
            <FaTrash />
          </button>
        </div>
      </td>
    </tr>
  );
};

export default ProjectRow;
