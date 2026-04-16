import { FaBan, FaCheckCircle, FaInfoCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const UserRow = ({ user, onActionClick, onActivateClick }) => {
  const navigate = useNavigate();
  const { name, email, role, status, isActive } = user;

  const getStatusStyle = (status) => {
    const statusMap = {
      active: {
        backgroundColor: "var(--status-accepted-bg)",
        color: "var(--status-accepted-text)",
        text: "نشط",
      },
      online: {
        backgroundColor: "var(--status-accepted-bg-hover)",
        color: "var(--success-color)",
        text: "متصل",
      },
      busy: {
        backgroundColor: "var(--status-pending-bg)",
        color: "var(--status-pending-text)",
        text: "مشغول",
      },
    };

    return statusMap[status] || statusMap.busy;
  };

  const statusConfig = getStatusStyle(status);

  return (
    <tr>
      <td className="fw-bold">{name}</td>
      <td className="text-secondary">{email}</td>
      <td>{role}</td>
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
      <td>
        <div style={{ display: "flex", gap: "8px" }}>
          {/* Details Button */}
          <button
            className="action-btn details-btn"
            onClick={() => navigate(`/admin/student-details/${user.id}`)}
            aria-label={`عرض تفاصيل ${name}`}
            title="عرض التفاصيل"
            style={{
              backgroundColor: "var(--primary-color)",
              color: "white",
              border: "none",
              padding: "5px 10px",
              borderRadius: "5px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
            }}
          >
            <FaInfoCircle style={{ marginLeft: "8px" }} />
            تفاصيل
          </button>

          {/* LOGIC CHANGED HERE */}
          {!isActive ? (
            // IF USER IS RESTRICTED (NOT ACTIVE) -> SHOW ACTIVATE BUTTON
            <button
              className="action-btn active-btn"
              onClick={() => onActivateClick?.(user)}
              aria-label={`تفعيل ${name}`}
              title="تفعيل الحساب"
              style={{
                backgroundColor: "var(--success-color)", // Green
                color: "white",
                border: "none",
                padding: "5px 10px",
                borderRadius: "5px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
              }}
            >
              <FaCheckCircle style={{ marginLeft: "8px" }} />
              تفعيل
            </button>
          ) : (
            // IF USER IS ACTIVE -> SHOW RESTRICT BUTTON
            <button
              className="action-btn"
              onClick={() => onActionClick?.(user)}
              aria-label={`تقييد ${name}`}
              title="تقييد الحساب"
              style={{
                backgroundColor: "#dc3545", // Red (Bootstrap Danger Color)
                color: "white",
                border: "none",
                padding: "5px 10px",
                borderRadius: "5px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
              }}
            >
              <FaBan style={{ marginLeft: "8px" }} />
              تقييد
            </button>
          )}
        </div>
      </td>
    </tr>
  );
};

export default UserRow;
