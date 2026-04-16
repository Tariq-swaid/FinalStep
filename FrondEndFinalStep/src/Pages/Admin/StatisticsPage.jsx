import React from "react";
import { useSelector } from "react-redux";
import { useQuery } from "@tanstack/react-query";
// Removed: import * as XLSX from "xlsx"; (No longer needed)
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import {
  Download,
  Users,
  Briefcase,
  AlertCircle,
  Activity,
  UserCheck,
  UserCog,
  GraduationCap,
  Clock,
} from "lucide-react";
import { toast } from "react-toastify";

// Ensure ExportService is imported
import { AdminService } from "../../services";
import ExportService from "../../services/Export.service";
const StatisticsPage = () => {
  const { token } = useSelector((state) => state.auth);

  const {
    data: apiResponse,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["GetAdaminStatistics"],
    queryFn: () => AdminService.GetAdaminStatistics(),
    enabled: !!token,
  });

  const stats = apiResponse?.data;

  // --- NEW: Export via API (Replaces manual XLSX generation) ---
  const exportToExcel = async () => {
    try {
      toast.info("جاري تحضير تقرير النظام الشامل...");

      // 1. Call the API
      const response = await ExportService.ExportSystemsToExcel();

      // 2. Handle the Blob download
      const url = window.URL.createObjectURL(new Blob([response]));
      const link = document.createElement("a");
      link.href = url;

      const timestamp = new Date().toISOString().split("T")[0];
      link.setAttribute("download", `System_Full_Report_${timestamp}.xlsx`);

      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);

      toast.success("تم تحميل التقرير بنجاح");
    } catch (err) {
      console.error("Export failed:", err);
      toast.error("فشل تصدير التقرير");
    }
  };

  // ... (Rest of your component UI logic stays exactly the same) ...

  // --- Data Preparation for Charts ---
  // (We check stats exist first to avoid crash on loading)
  const projectStatusData = stats
    ? [
        {
          name: "مكتمل",
          value: stats.projectsByStatus?.completed || 0,
          color: "#10b981",
        },
        {
          name: "قيد العمل",
          value: stats.projectsByStatus?.working || 0,
          color: "#3b82f6",
        },
        {
          name: "معلق",
          value: stats.projectsByStatus?.pending || 0,
          color: "#f59e0b",
        },
        {
          name: "منتهي",
          value: stats.projectsByStatus?.ended || 0,
          color: "#ef4444",
        },
      ].filter((item) => item.value > 0)
    : [];

  const userDistributionData = stats
    ? [
        { name: "الطلاب", count: stats.totalStudents },
        { name: "الدكاترة", count: stats.totalSupervisors },
        { name: "المسؤولين", count: stats.totalAdmins },
      ]
    : [];

  if (isLoading) {
    return (
      <div
        className="flex flex-col items-center justify-center h-screen"
        style={{ background: "var(--bg-light)" }}
        dir="rtl"
      >
        <div className="relative">
          <div
            className="animate-spin rounded-full h-16 w-16 border-4"
            style={{ borderColor: "var(--border-color)" }}
          ></div>
          <div
            className="animate-spin rounded-full h-16 w-16 border-t-4 absolute top-0 left-0"
            style={{ borderColor: "var(--primary-color)" }}
          ></div>
        </div>
        <div className="mt-6 text-center">
          <p
            className="text-xl font-bold mb-2"
            style={{ color: "var(--text-color)" }}
          >
            جاري تحميل الإحصائيات
          </p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div
        className="flex flex-col items-center justify-center h-screen"
        style={{ background: "var(--bg-light)" }}
        dir="rtl"
      >
        <div
          className="rounded-2xl shadow-2xl p-8 max-w-md text-center"
          style={{ background: "var(bg-color)" }}
        >
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
            style={{ background: "var(--status-rejected-bg)" }}
          >
            <AlertCircle
              className="w-8 h-8"
              style={{ color: "var(--danger-color)" }}
            />
          </div>
          <h2
            className="text-2xl font-bold mb-2"
            style={{ color: "var(--text-color)" }}
          >
            حدث خطأ
          </h2>
          <p className="mb-4" style={{ color: "var(--text-color-secondary)" }}>
            {error?.message || "تعذر تحميل البيانات"}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="px-6 py-2.5 rounded-lg font-medium transition-colors"
            style={{
              background: "var(--primary-color)",
              color: "var(--text-light)",
            }}
          >
            إعادة المحاولة
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen p-6 md:p-8 font-sans"
      style={{ background: "var(--bg-light)" }}
      dir="rtl"
    >
      {/* Header & Export Button */}
      <div
        className="rounded-2xl shadow-lg p-6 mb-8"
        style={{
          background: "var(--bg-color)",
          border: "1px solid var(--border-color)",
        }}
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1
              className="text-3xl md:text-4xl font-extrabold"
              style={{ color: "var(--primary-color)" }}
            >
              لوحة تحكم المسؤول
            </h1>
            <div className="flex items-center gap-2 mt-2">
              <Clock
                size={14}
                style={{ color: "var(--text-color-secondary)" }}
              />
              <p
                className="text-sm"
                style={{ color: "var(--text-color-secondary)" }}
              >
                آخر تحديث:{" "}
                {new Date(stats.lastStatisticsUpdate).toLocaleString("ar-EG")}
              </p>
            </div>
          </div>

          <button
            onClick={exportToExcel}
            className="flex items-center gap-2 px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 font-bold transform hover:scale-105"
            style={{
              background: "var(--success-color)",
              color: "var(--text-light)",
            }}
          >
            <Download size={20} />
            تصدير تقرير شامل
          </button>
        </div>
      </div>

      {/* Overview Divider */}
      <div className="flex items-center gap-4 mb-8">
        <div
          className="flex-1 h-px"
          style={{ background: "var(--border-color)" }}
        ></div>
        <span
          className="text-sm font-semibold"
          style={{ color: "var(--text-color-secondary)" }}
        >
          نظرة عامة
        </span>
        <div
          className="flex-1 h-px"
          style={{ background: "var(--border-color)" }}
        ></div>
      </div>

      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="حالة النظام"
          value={
            stats.systemHealthStatus === "operational"
              ? "يعمل بكفاءة"
              : stats.systemHealthStatus
          }
          icon={<Activity size={24} className="text-green-500" />}
          trend="مستقر"
          trendColor="text-green-600"
        />
        <StatCard
          title="إجمالي المستخدمين"
          value={stats.totalUsers}
          icon={<Users size={24} className="text-blue-500" />}
          trend={`+${stats.newUsersThisMonth} مستخدم جديد`}
          trendColor="text-blue-600"
        />
        <StatCard
          title="متوسط مدة المشروع"
          value={stats.averageProjectDuration}
          icon={<Clock size={24} className="text-purple-500" />}
          trend="وقت الإنجاز"
          trendColor="text-gray-500"
        />
        <StatCard
          title="نشاط المستخدمين"
          value={stats.userActivityThisMonth}
          icon={<Activity size={24} className="text-orange-500" />}
          trend="تفاعل هذا الشهر"
          trendColor="text-gray-500"
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Right Column: Charts (2/3 width) */}
        <div className="lg:col-span-2 space-y-8">
          {/* Projects Stats & Pie Chart */}
          <div
            className="rounded-2xl shadow-xl p-6"
            style={{
              background: "var(--bg-color)",
              border: "1px solid var(--border-color)",
            }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2
                className="text-2xl font-extrabold flex items-center gap-3"
                style={{ color: "var(--text-color)" }}
              >
                <div
                  className="p-2 rounded-lg"
                  style={{ background: "var(--primary-color--overlay)" }}
                >
                  <Briefcase
                    size={22}
                    style={{ color: "var(--primary-color)" }}
                  />
                </div>
                إحصائيات المشاريع
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
              <div
                className="h-64 w-full relative"
                style={{ direction: "ltr" }}
              >
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={projectStatusData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {projectStatusData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend verticalAlign="bottom" height={36} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Text Details for Projects */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-blue-50 p-5 rounded-xl text-center border-2 border-blue-200">
                  <p className="text-sm text-blue-600 font-bold mb-1">
                    قيد العمل
                  </p>
                  <p className="text-3xl font-extrabold text-blue-700">
                    {stats.projectsByStatus?.working || 0}
                  </p>
                </div>
                <div className="bg-green-50 p-5 rounded-xl text-center border-2 border-green-200">
                  <p className="text-sm text-green-600 font-bold mb-1">
                    مكتملة
                  </p>
                  <p className="text-3xl font-extrabold text-green-700">
                    {stats.projectsByStatus?.completed || 0}
                  </p>
                </div>
                <div className="bg-yellow-50 p-5 rounded-xl text-center border-2 border-yellow-200">
                  <p className="text-sm text-yellow-600 font-bold mb-1">
                    جديدة
                  </p>
                  <p className="text-3xl font-extrabold text-yellow-700">
                    {stats.newProjects || 0}
                  </p>
                </div>
                <div className="bg-purple-50 p-5 rounded-xl text-center border-2 border-purple-200">
                  <p className="text-sm text-purple-600 font-bold mb-1">
                    انتهت هذا الشهر
                  </p>
                  <p className="text-3xl font-extrabold text-purple-700">
                    {stats.projectsCompletedThisMonth || 0}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* User Distribution Bar Chart */}
          <div
            className="rounded-2xl shadow-xl p-6"
            style={{
              background: "var(--bg-color)",
              border: "1px solid var(--border-color)",
            }}
          >
            <h2
              className="text-2xl font-extrabold mb-6 flex items-center gap-3"
              style={{ color: "var(--text-color)" }}
            >
              <div
                className="p-2 rounded-lg"
                style={{ background: "var(--primary-color--overlay)" }}
              >
                <Users size={22} style={{ color: "var(--primary-color)" }} />
              </div>
              توزيع المستخدمين
            </h2>
            <div className="h-64 w-full" style={{ direction: "ltr" }}>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={userDistributionData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    orientation="right"
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "var(--bg-color)",
                      color: "var(--text-color)",
                      borderRadius: "8px",
                      textAlign: "right",
                    }}
                  />
                  <Bar
                    dataKey="count"
                    fill="var(--primary-color)"
                    radius={[4, 4, 0, 0]}
                    barSize={50}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Left Column: Summaries & Lists (1/3 width) */}
        <div className="space-y-8">
          {/* User Categories */}
          <div
            className="rounded-2xl shadow-xl p-6"
            style={{
              background: "var(--bg-color)",
              border: "1px solid var(--border-color)",
            }}
          >
            <h3
              className="text-xl font-extrabold flex items-center gap-2 mb-3"
              style={{ color: "var(--text-color)" }}
            >
              <UserCheck size={20} style={{ color: "var(--primary-color)" }} />
              فئات المستخدمين
            </h3>
            <div
              className="h-px mb-6"
              style={{ background: "var(--border-color)" }}
            ></div>
            <div className="space-y-4">
              <UserRow
                label="الطلاب"
                count={stats.totalStudents}
                icon={<GraduationCap size={18} />}
                color="text-blue-600"
                bg="bg-blue-100"
              />
              <UserRow
                label="الدكاترة"
                count={stats.totalSupervisors}
                icon={<UserCog size={18} />}
                color="text-purple-600"
                bg="bg-purple-100"
              />
              <UserRow
                label="المسؤولين"
                count={stats.totalAdmins}
                icon={<AlertCircle size={18} />}
                color="text-red-600"
                bg="bg-red-100"
              />
            </div>
          </div>

          {/* Complaints Section */}
          <div
            className="rounded-2xl shadow-xl p-6"
            style={{
              background: "var(--bg-color)",
              border: "1px solid var(--border-color)",
            }}
          >
            <h3
              className="text-xl font-extrabold flex items-center gap-2 mb-3"
              style={{ color: "var(--text-color)" }}
            >
              <div
                className="p-2 rounded-lg"
                style={{ background: "var(--status-rejected-bg)" }}
              >
                <AlertCircle
                  size={20}
                  style={{ color: "var(--danger-color)" }}
                />
              </div>
              الشكاوى والبلاغات
            </h3>
            <div
              className="h-px mb-5"
              style={{ background: "var(--border-color)" }}
            ></div>
            <div className="flex items-center justify-between mb-2">
              <span style={{ color: "var(--text-color-secondary)" }}>
                الإجمالي
              </span>
              <span
                className="font-bold"
                style={{ color: "var(--text-color)" }}
              >
                {stats.totalComplaints}
              </span>
            </div>
            {/* Progress Bar */}
            <div
              className="w-full rounded-full h-2.5 mb-4"
              style={{ background: "var(--border-color)" }}
            >
              <div
                className="h-2.5 rounded-full"
                style={{
                  width: `${
                    (stats.pendingComplaints / (stats.totalComplaints || 1)) *
                    100
                  }%`,
                  background: "var(--danger-color)",
                }}
              ></div>
            </div>
            <div className="flex justify-between text-sm">
              <div
                className="flex items-center gap-1 font-medium"
                style={{ color: "var(--danger-color)" }}
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: "var(--danger-color)" }}
                ></div>
                قيد الانتظار: {stats.pendingComplaints}
              </div>
              <div
                className="flex items-center gap-1 font-medium"
                style={{ color: "var(--success-color)" }}
              >
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ background: "var(--success-color)" }}
                ></div>
                تم الحل: {stats.resolvedComplaints}
              </div>
            </div>
          </div>

          {/* Announcements Summary */}
          <div
            className="rounded-2xl shadow-2xl p-6 hover:shadow-3xl transition-all duration-300 transform hover:scale-105"
            style={{
              background: "var(--primary-color)",
              color: "var(--text-light)",
            }}
          >
            <h3 className="text-xl font-extrabold flex items-center gap-2 mb-3">
              <Activity size={20} />
              الإعلانات
            </h3>
            <div
              className="h-px mb-5"
              style={{ background: "rgba(255, 255, 255, 0.3)" }}
            ></div>
            <div className="flex justify-between items-end">
              <div>
                <p
                  className="text-sm mb-2 font-medium"
                  style={{ opacity: 0.9 }}
                >
                  النشطة حالياً
                </p>
                <p className="text-5xl font-extrabold drop-shadow-lg">
                  {stats.activeAnnouncements}
                </p>
              </div>
              <div
                className="text-left pl-2 rounded-xl p-3 backdrop-blur-sm"
                style={{ background: "rgba(255, 255, 255, 0.2)" }}
              >
                <p className="text-xs mb-1" style={{ opacity: 0.9 }}>
                  الإجمالي الكلي
                </p>
                <p className="text-2xl font-bold">{stats.totalAnnouncements}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Sub-components ---

const StatCard = ({ title, value, icon, trend, trendColor }) => (
  <div
    className="rounded-2xl p-6 shadow-lg flex flex-col justify-between h-full hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group"
    style={{
      background: "var(--bg-color)",
      border: "1px solid var(--border-color)",
    }}
  >
    <div className="flex justify-between items-start mb-4">
      <div>
        <p
          className="text-sm font-semibold mb-2"
          style={{ color: "var(--text-color-secondary)" }}
        >
          {title}
        </p>
        <h3
          className="text-3xl font-extrabold group-hover:scale-105 transition-transform"
          style={{ color: "var(--text-color)" }}
        >
          {value}
        </h3>
      </div>
      <div
        className="p-3 rounded-xl group-hover:scale-110 transition-transform"
        style={{ background: "var(--bg-color)" }}
      >
        {icon}
      </div>
    </div>
    <div
      className={`text-xs font-bold ${trendColor} flex items-center gap-1 mt-2`}
    >
      <div className="w-2 h-2 rounded-full bg-current animate-pulse"></div>
      {trend}
    </div>
  </div>
);

const UserRow = ({ label, count, icon, color, bg }) => (
  <div
    className="flex items-center justify-between p-4 rounded-xl transition-all duration-200 group cursor-pointer border-2"
    style={{
      borderColor: "transparent",
      background: "transparent",
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.background = "var(--bg-color)";
      e.currentTarget.style.borderColor = "var(--border-color)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.background = "transparent";
      e.currentTarget.style.borderColor = "transparent";
    }}
  >
    <div className="flex items-center gap-3">
      <div
        className={`p-2.5 rounded-xl ${bg} ${color} group-hover:scale-110 transition-transform`}
      >
        {icon}
      </div>
      <span
        className="font-semibold group-hover:scale-105 transition-transform"
        style={{ color: "var(--text-color)" }}
      >
        {label}
      </span>
    </div>
    <span
      className="font-extrabold text-lg group-hover:scale-110 transition-transform"
      style={{ color: "var(--text-color)" }}
    >
      {count}
    </span>
  </div>
);

export default StatisticsPage;
