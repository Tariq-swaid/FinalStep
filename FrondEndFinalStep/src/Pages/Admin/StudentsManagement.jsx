import React, { useState } from "react";
import { UsersTable } from "../AdminDashboard/components";
import ExportService from "../../services/Export.service";
import { toast } from "react-toastify";

const StudentsManagement = () => {
  // 1. State to manage selected role
  const [selectedRole, setSelectedRole] = useState("Student");

  const handleExportData = async () => {
    try {
      toast.info(`جاري تحضير ملف الإكسل لـ (${selectedRole})...`);

      // 2. Use the selected role from state
      const response = await ExportService.ExportUsersToExcel(selectedRole);

      // Create download link
      const url = window.URL.createObjectURL(new Blob([response]));
      const link = document.createElement("a");
      link.href = url;

      const timestamp = new Date().toISOString().split("T")[0];
      // Include the role in the filename
      link.setAttribute("download", `${selectedRole}s_List_${timestamp}.xlsx`);

      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);

      toast.success(`تم تصدير بيانات ${selectedRole} بنجاح`);
    } catch (error) {
      console.error("Export failed:", error);
      toast.error("فشل تصدير البيانات");
    }
  };

  return (
    <div className="content-section animate-slide-up">
      <div className="section-header">
        <h2>إدارة المستخدمين</h2>

        {/* 3. Export Controls Group */}
        <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
          {/* Role Selector */}
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            style={{
              padding: "8px 12px",
              borderRadius: "8px",
              border: "1px solid var(--border-color)",
              backgroundColor: "var(--bg-color)",
              color: "var(--text-color)",
              cursor: "pointer",
              outline: "none",
            }}
          >
            <option value="all"> الكل</option>
            <option value="Student">Student (طلاب)</option>
            <option value="Supervisor">Doctor (دكاترة)</option>
            <option value="Admin">Admin (مسؤولين)</option>
          </select>

          {/* Export Button */}
          <button className="btn-primary-custom" onClick={handleExportData}>
            تصدير البيانات
          </button>
        </div>
      </div>

      <UsersTable onActionClick={(name) => console.log(name)} />
    </div>
  );
};

export default StudentsManagement;
