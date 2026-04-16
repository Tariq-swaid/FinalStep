import {
  Users,
  UserCheck,
  Info,
  Calendar,
  Settings,
  ArrowRight,
  Github,
  FileText,
  Code,
  Star,
  Clock,
  Mail,
  Phone,
  Building2,
  Crown,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import AdminService from "../../../../services/Admin.service";
import { useSelector } from "react-redux";
import "./ShowDetailsProject.css";

const ShowDetailsProject = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Try to get ID from state, otherwise URL params could be used in future
  const passedProject = location.state?.project;
  const projectId = passedProject?.id;

  const { token } = useSelector((state) => state.auth);

  // Fetch Project Details
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["GetProjectDetails", projectId],
    queryFn: () => AdminService.GetProjectByID(projectId),
    enabled: !!projectId && !!token,
  });

  const apiData = data?.data;

  // Handle Loading
  if (isLoading) {
    return (
      <div className="project-details-loading">
        <div className="loading-content">
          <div className="loading-spinner"></div>
          <p>جاري تحميل تفاصيل المشروع...</p>
        </div>
      </div>
    );
  }

  // Handle Error
  if (isError || (!apiData && !passedProject)) {
    return (
      <div className="project-details-error">
        <div className="error-content">
          <h2>
            {isError
              ? `خطأ: ${error.message}`
              : "لم يتم العثور على بيانات المشروع"}
          </h2>
          <button onClick={() => navigate(-1)} className="error-back-btn">
            العودة
          </button>
        </div>
      </div>
    );
  }

  // --- DATA MAPPING ---
  // Use API data if available, otherwise fall back to passed props
  const rawProject = apiData || passedProject;

  // normalize the object to fit our UI
  const project = {
    ...rawProject,
    // Construct Supervisor Info object from flat API fields
    supervisorInfo: {
      name: rawProject.supervisor,
      email: rawProject.supervisorEmail || "غير متوفر",
      phone: rawProject.supervisorPhone || "غير متوفر",
      department: rawProject.supervisorDepartment || "غير محدد",
    },
  };

  // Helper for Status Colors
  const getStatusColor = (status) => {
    const s = status?.toLowerCase();
    if (s === "completed")
      return {
        bg: "var(--status-accepted-bg)",
        text: "var(--status-accepted-text)",
        label: "✓ مكتمل",
      };
    if (s === "working")
      return {
        bg: "var(--status-pending-bg)",
        text: "var(--status-pending-text)",
        label: "⚡ قيد العمل",
      };
    if (s === "waiting" || s === "pending")
      return {
        bg: "var(--status-busy-bg)",
        text: "var(--status-busy-text)",
        label: "⏳ قيد الانتظار",
      };
    if (s === "ended")
      return {
        bg: "var(--status-rejected-bg)",
        text: "var(--status-rejected-text)",
        label: "✕ منتهي",
      };
    return {
      bg: "var(--status-pending-bg)",
      text: "var(--status-pending-text)",
      label: status || "غير محدد",
    };
  };

  const statusStyle = getStatusColor(project.status);

  return (
    <div className="project-details-container" dir="rtl">
      {/* Header Section */}
      <div className="project-details-header">
        <button onClick={() => navigate(-1)} className="back-button">
          <ArrowRight className="w-5 h-5" />
        </button>

        <div className="header-content">
          <div className="header-title-section">
            <h1 className="header-title">
              {project.name || "اسم المشروع غير متوفر"}
            </h1>
            <span
              className="status-badge"
              style={{
                backgroundColor: statusStyle.bg,
                color: statusStyle.text,
              }}
            >
              {statusStyle.label}
            </span>
          </div>
          <p className="header-description">
            {project.description || "لا يوجد وصف متاح لهذا المشروع"}
          </p>
        </div>
      </div>

      <div className="project-details-content">
        {/* Quick Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon supervisor-icon">
              <UserCheck className="w-6 h-6" />
            </div>
            <div className="stat-info">
              <p className="stat-label">المشرف</p>
              <p className="stat-value">
                {project.supervisorInfo.name || "غير محدد"}
              </p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon date-icon">
              <Calendar className="w-6 h-6" />
            </div>
            <div className="stat-info">
              <p className="stat-label">تاريخ البدء</p>
              <p className="stat-value">
                {project.createdDate
                  ? new Date(project.createdDate).toLocaleDateString("ar-EG")
                  : "غير محدد"}
              </p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon members-icon">
              <Users className="w-6 h-6" />
            </div>
            <div className="stat-info">
              <p className="stat-label">عدد الأعضاء</p>
              <p className="stat-value">{project.numberOfUsers || 0}</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon status-icon">
              <Settings className="w-6 h-6" />
            </div>
            <div className="stat-info">
              <p className="stat-label">حالة المشروع</p>
              <p className="stat-value">{statusStyle.label}</p>
            </div>
          </div>
        </div>

        {/* Technologies and Links Section */}
        <div className="tech-links-grid">
          {/* Technologies Card */}
          <div className="detail-card tech-card">
            <div className="card-header">
              <div className="card-icon-wrapper">
                <Code className="w-5 h-5" />
              </div>
              <h3 className="card-title">التقنيات المستخدمة</h3>
            </div>
            <div className="tech-tags">
              {project.technologies && project.technologies.length > 0 ? (
                project.technologies.map((tech, index) => (
                  <span key={index} className="tech-tag">
                    {tech}
                  </span>
                ))
              ) : (
                <p className="no-data">لم يتم تحديد تقنيات</p>
              )}
            </div>
          </div>

          {/* Links Card */}
        </div>

        {/* Supervisor Details Card */}
        {project.supervisorInfo.name && (
          <div className="detail-card supervisor-card">
            <div className="card-header">
              <div className="card-icon-wrapper">
                <UserCheck className="w-5 h-5" />
              </div>
              <h3 className="card-title">معلومات المشرف</h3>
            </div>
            <div className="supervisor-info-wrapper">
              <div className="supervisor-avatar">
                {project.supervisorInfo.name.charAt(0)}
              </div>
              <div className="supervisor-details">
                <h4 className="supervisor-name">
                  {project.supervisorInfo.name}
                </h4>
                <div className="supervisor-contact">
                  <div className="contact-item">
                    <Mail className="w-4 h-4" />
                    <span>{project.supervisorInfo.email}</span>
                  </div>
                  <div className="contact-item">
                    <Phone className="w-4 h-4" />
                    <span>{project.supervisorInfo.phone}</span>
                  </div>
                  <div className="contact-item">
                    <Building2 className="w-4 h-4" />
                    <span>{project.supervisorInfo.department}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Team Members Card */}
        {project.teamMembers && project.teamMembers.length > 0 && (
          <div className="detail-card team-card">
            <div className="card-header">
              <div className="card-icon-wrapper">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="card-title">أعضاء الفريق</h3>
              <span className="members-count">
                {project.teamMembers.length}
              </span>
            </div>
            <div className="team-members-grid">
              {project.teamMembers.map((member) => (
                <div key={member.id} className="team-member-card">
                  <div className="member-avatar-wrapper">
                    <div className="member-avatar">
                      {member.firstName || member.lastName
                        ? (member.firstName || member.lastName).charAt(0)
                        : "?"}
                    </div>
                    {member.isManager && (
                      <div className="manager-badge">
                        <Crown className="w-3 h-3" />
                      </div>
                    )}
                  </div>
                  <div className="member-info">
                    <p className="member-name">
                      {member.firstName || member.lastName
                        ? `${member.firstName} ${member.lastName}`
                        : "اسم غير متوفر"}
                    </p>
                    <p className="member-email">{member.email}</p>
                    <span className="member-role">{member.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShowDetailsProject;
