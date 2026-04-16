import React from "react";
import {
  FaCheck,
  FaSpinner,
  FaPlus,
  FaUsers,
  FaUserGraduate,
  FaChalkboardTeacher,
  FaUserTie,
  FaUserShield,
  FaExclamationCircle,
  FaBullhorn,
} from "react-icons/fa";
import { useQuery } from "@tanstack/react-query";
import AdminService from "../../../services/Admin.service";
import StatCard from "./StatCard";
import { useSelector } from "react-redux";
import "./StatsGrid.css";

const StatsGrid = () => {
  const { token } = useSelector((state) => state.auth);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["GetAdaminStatistics"],
    queryFn: () => AdminService.GetAdaminStatistics(),
    enabled: !!token,
  });

  if (isLoading) {
    return (
      <div className="stats-loading animate-fade-in-up">
        <div className="stats-loading-spinner"></div>
        <p>جاري تحميل الإحصائيات...</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="stats-error animate-fade-in-up">
        <p>⚠️ خطأ في تحميل الإحصائيات</p>
        <p style={{ fontSize: "0.875rem", marginTop: "0.5rem" }}>
          {error?.message}
        </p>
      </div>
    );
  }

  const stats = data?.data;

  if (!stats) {
    return null;
  }

  // Main project statistics
  const mainStats = [
    {
      number: stats.completedProjects.toString(),
      label: "مشاريع منجزة",
      icon: <FaCheck />,
      color: "success",
      delay: 0,
    },
    {
      number: stats.inProgressProjects.toString(),
      label: "قيد التنفيذ",
      icon: <FaSpinner />,
      color: "warning",
      delay: 100,
    },
    {
      number: stats.newProjects.toString(),
      label: "مشروع جديد",
      icon: <FaPlus />,
      color: "info",
      delay: 200,
    },
    {
      number: stats.totalUsers.toString(),
      label: "إجمالي المستخدمين",
      icon: <FaUsers />,
      color: "primary",
      delay: 300,
    },
  ];

  // User breakdown statistics
  const userStats = [
    {
      number: stats.totalStudents.toString(),
      label: "الطلاب",
      icon: <FaUserGraduate />,
      color: "info",
      delay: 400,
    },
    {
      number: stats.totalSupervisors.toString(),
      label: "المشرفين",
      icon: <FaChalkboardTeacher />,
      color: "success",
      delay: 500,
    },

    {
      number: stats.totalAdmins.toString(),
      label: "المسؤولين",
      icon: <FaUserShield />,
      color: "danger",
      delay: 700,
    },
  ];

  // Complaints & Announcements
  const complaintsStats = [
    {
      number: stats.totalComplaints.toString(),
      label: "إجمالي الشكاوى",
      icon: <FaExclamationCircle />,
      color: "warning",
      delay: 800,
    },
    {
      number: stats.pendingComplaints.toString(),
      label: "شكاوى معلقة",
      icon: <FaExclamationCircle />,
      color: "danger",
      delay: 900,
    },
    {
      number: stats.resolvedComplaints.toString(),
      label: "شكاوى محلولة",
      icon: <FaCheck />,
      color: "success",
      delay: 1000,
    },
    {
      number: stats.totalAnnouncements.toString(),
      label: "إجمالي الإعلانات",
      icon: <FaBullhorn />,
      color: "info",
      delay: 1100,
    },
  ];

  return (
    <>
      {/* Main Statistics */}
      <div className="stats-section">
        <h3 className="stats-section-title">📊 الإحصائيات الرئيسية</h3>
        <div className="stats-grid">
          {mainStats.map((stat, index) => (
            <StatCard key={`main-${index}`} {...stat} />
          ))}
        </div>
      </div>

      {/* User Breakdown */}
      <div className="stats-section">
        <h3 className="stats-section-title">👥 إحصائيات المستخدمين</h3>
        <div className="stats-grid">
          {userStats.map((stat, index) => (
            <StatCard key={`user-${index}`} {...stat} />
          ))}
        </div>
      </div>

      {/* Complaints & Announcements */}
      <div className="stats-section">
        <h3 className="stats-section-title">📢 الشكاوى والإعلانات</h3>
        <div className="stats-grid">
          {complaintsStats.map((stat, index) => (
            <StatCard key={`complaint-${index}`} {...stat} />
          ))}
        </div>
      </div>

      {/* Additional Info */}
      <div className="stats-section">
        <h3 className="stats-section-title">📈 معلومات إضافية</h3>

        <div className="additional-info-card">
          <div className="info-grid">
            <div className="info-item animate-fade-in-up animation-delay-300">
              <strong>نشاط المستخدمين هذا الشهر</strong>
              <div className="info-item-value">
                {stats.userActivityThisMonth}
              </div>
            </div>

            <div className="info-item animate-fade-in-up animation-delay-300">
              <strong>مستخدمون جدد هذا الشهر</strong>
              <div className="info-item-value">{stats.newUsersThisMonth}</div>
            </div>

            <div className="info-item animate-fade-in-up animation-delay-600">
              <strong>مشاريع مكتملة هذا الشهر</strong>
              <div className="info-item-value">
                {stats.projectsCompletedThisMonth}
              </div>
            </div>

            <div className="info-item animate-fade-in-up animation-delay-600">
              <strong>متوسط مدة المشروع</strong>
              <div className="info-item-value">
                {stats.averageProjectDuration}
              </div>
            </div>

            <div className="info-item animate-fade-in-up animation-delay-900">
              <strong>حالة النظام</strong>
              <div className="info-item-value">
                <span
                  className={
                    stats.systemHealthStatus === "operational"
                      ? "status-badge status-operational"
                      : "status-badge status-error"
                  }
                >
                  {stats.systemHealthStatus === "operational"
                    ? "✅ تشغيلي"
                    : stats.systemHealthStatus}
                </span>
              </div>
            </div>

            <div className="info-item animate-fade-in-up animation-delay-900">
              <strong>آخر تحديث</strong>
              <div className="info-item-value" style={{ fontSize: "0.875rem" }}>
                {new Date(stats.lastStatisticsUpdate).toLocaleString("ar-SA")}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Projects by Status */}
      <div className="stats-section">
        <h3 className="stats-section-title">📁 المشاريع حسب الحالة</h3>
        <div className="projects-status-grid">
          <div className="project-status-item animate-bounce-in animation-delay-300">
            <span className="project-status-label">مكتملة</span>
            <div className="project-status-value">
              {stats.projectsByStatus.completed}
            </div>
          </div>

          <div className="project-status-item animate-bounce-in animation-delay-600">
            <span className="project-status-label">قيد العمل</span>
            <div className="project-status-value">
              {stats.projectsByStatus.working}
            </div>
          </div>

          <div className="project-status-item animate-bounce-in animation-delay-900">
            <span className="project-status-label">معلقة</span>
            <div className="project-status-value">
              {stats.projectsByStatus.pending}
            </div>
          </div>

          <div className="project-status-item animate-bounce-in">
            <span className="project-status-label">منتهية</span>
            <div className="project-status-value">
              {stats.projectsByStatus.ended}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default StatsGrid;
