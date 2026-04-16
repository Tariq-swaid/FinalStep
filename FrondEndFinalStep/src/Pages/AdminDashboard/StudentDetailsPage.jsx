import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import AdminService from "../../services/Admin.service";
import {
  FaArrowRight,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaCalendar,
  FaClock,
  FaExclamationTriangle,
  FaUserTag,
  FaGraduationCap,
} from "react-icons/fa";
import "./StudentDetailsPage.css";

const StudentDetailsPage = () => {
  const { userId } = useParams();
  const navigate = useNavigate();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["GetAdmainUserById", userId],
    queryFn: () => AdminService.GetAdmainUserById(userId),
    enabled: !!userId,
  });

  const student = data?.data;

  const formatDate = (dateString) => {
    if (!dateString) return "غير متوفر";

    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // Format the date in Arabic
    const options = {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };

    const formattedDate = date.toLocaleDateString("ar-EG", options);

    // Add relative time
    if (diffDays === 0) {
      return `اليوم - ${formattedDate}`;
    } else if (diffDays === 1) {
      return `أمس - ${formattedDate}`;
    } else if (diffDays < 7) {
      return `منذ ${diffDays} أيام - ${formattedDate}`;
    } else if (diffDays < 30) {
      const weeks = Math.floor(diffDays / 7);
      return `منذ ${weeks} أسبوع - ${formattedDate}`;
    } else if (diffDays < 365) {
      const months = Math.floor(diffDays / 30);
      return `منذ ${months} شهر - ${formattedDate}`;
    }

    return formattedDate;
  };

  const getStatusStyle = (status) => {
    const statusMap = {
      active: {
        backgroundColor: "var(--status-accepted-bg)",
        color: "var(--status-accepted-text)",
        text: "نشط",
      },
      restricted: {
        backgroundColor: "var(--status-rejected-bg)",
        color: "var(--status-rejected-text)",
        text: "محظور",
      },
    };

    return (
      statusMap[status?.toLowerCase()] || {
        backgroundColor: "var(--status-pending-bg)",
        color: "var(--status-pending-text)",
        text: status || "غير محدد",
      }
    );
  };

  const getRoleInArabic = (role) => {
    if (!role) return "غير محدد";
    const lowerRole = role.toLowerCase();
    if (lowerRole.includes("student")) return "طالب";
    if (lowerRole.includes("supervisor")) return "مشرف";
    if (lowerRole.includes("admin")) return "مسؤول";
    return role;
  };

  if (isLoading) {
    return (
      <div className="student-details-page">
        <div className="details-container">
          <div className="details-header">
            <div className="skeleton skeleton-header"></div>
          </div>
          <div className="details-content">
            {[...Array(8)].map((_, index) => (
              <div key={index} className="detail-item skeleton-item">
                <div className="skeleton skeleton-icon"></div>
                <div className="detail-content">
                  <div className="skeleton skeleton-label"></div>
                  <div className="skeleton skeleton-value"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="student-details-page">
        <div className="details-container">
          <div className="error-state">
            <FaExclamationTriangle size={48} />
            <h2>حدث خطأ أثناء تحميل البيانات</h2>
            <p>{error?.message || "يرجى المحاولة مرة أخرى"}</p>
            <button
              className="back-button"
              onClick={() => navigate("/admin/students")}
            >
              العودة إلى قائمة المستخدمين
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!student) {
    return (
      <div className="student-details-page">
        <div className="details-container">
          <div className="error-state">
            <FaUser size={48} />
            <h2>لم يتم العثور على المستخدم</h2>
            <button
              className="back-button"
              onClick={() => navigate("/admin/students")}
            >
              العودة إلى قائمة المستخدمين
            </button>
          </div>
        </div>
      </div>
    );
  }

  const statusConfig = getStatusStyle(student.status);

  return (
    <div className="student-details-page">
      <div className="details-container">
        {/* Header */}
        <div className="details-header">
          <button
            className="back-button"
            onClick={() => navigate("/admin/students")}
            aria-label="العودة"
          >
            <FaArrowRight />
            <span>العودة</span>
          </button>
        </div>

        {/* User Profile Card */}
        <div className="profile-card">
          <div className="profile-avatar">
            <FaUser size={60} />
          </div>
          <div className="profile-info">
            <h2 className="user-name">{`${student.firstName} ${student.lastName}`}</h2>
            <div className="user-meta">
              <span className="role-badge">
                {getRoleInArabic(student.role)}
              </span>
              <span
                className="status-badge"
                style={{
                  backgroundColor: statusConfig.backgroundColor,
                  color: statusConfig.color,
                }}
              >
                {statusConfig.text}
              </span>
            </div>
          </div>
        </div>

        {/* Restriction Warning */}
        {student.isRestricted && student.restrictionReason && (
          <div className="restriction-alert">
            <div className="alert-icon">
              <FaExclamationTriangle size={24} />
            </div>
            <div className="alert-content">
              <h3>تحذير: حساب محظور</h3>
              <p className="restriction-reason">{student.restrictionReason}</p>
            </div>
          </div>
        )}

        {/* Details Grid */}
        <div className="details-content">
          <div className="detail-item">
            <div className="detail-icon">
              <FaEnvelope />
            </div>
            <div className="detail-content">
              <span className="detail-label">البريد الإلكتروني</span>
              <span className="detail-value">
                {student.email || "غير متوفر"}
              </span>
            </div>
          </div>

          <div className="detail-item">
            <div className="detail-icon">
              <FaPhone />
            </div>
            <div className="detail-content">
              <span className="detail-label">رقم الهاتف</span>
              <span className="detail-value">
                {student.phoneNumber || "غير متوفر"}
              </span>
            </div>
          </div>

          <div className="detail-item">
            <div className="detail-icon">
              <FaGraduationCap />
            </div>
            <div className="detail-content">
              <span className="detail-label">التخصص</span>
              <span className="detail-value">
                {student.selectMajor || "غير محدد"}
              </span>
            </div>
          </div>

          <div className="detail-item">
            <div className="detail-icon">
              <FaUserTag />
            </div>
            <div className="detail-content">
              <span className="detail-label">معرف المستخدم</span>
              <span className="detail-value detail-id">{student.id}</span>
            </div>
          </div>

          <div className="detail-item">
            <div className="detail-icon">
              <FaCalendar />
            </div>
            <div className="detail-content">
              <span className="detail-label">تاريخ الإنشاء</span>
              <span className="detail-value">
                {formatDate(student.createdAt)}
              </span>
            </div>
          </div>

          <div className="detail-item">
            <div className="detail-icon">
              <FaClock />
            </div>
            <div className="detail-content">
              <span className="detail-label">آخر تسجيل دخول</span>
              <span className="detail-value">
                {formatDate(student.lastLogin)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDetailsPage;
