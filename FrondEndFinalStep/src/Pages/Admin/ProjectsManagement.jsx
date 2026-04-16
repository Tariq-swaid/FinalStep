import React from "react";
import { ProjectsTable } from "../AdminDashboard/components";
import ExportService from "../../services/Export.service";
import { toast } from "react-toastify";

const ProjectsManagement = () => {
  const handleProjectAction = (projectName) => {
    console.log("Project action clicked for:", projectName);
  };

  const handleExportData = async () => {
    try {
      toast.info("جاري تحضير ملف مشاريع...");

      // 1. Call your existing service
      const response = await ExportService.ExportProjectsToExcel();

      // 2. Create the download link from the Blob
      const url = window.URL.createObjectURL(new Blob([response]));
      const link = document.createElement("a");
      link.href = url;

      // 3. Set a dynamic filename
      const timestamp = new Date().toISOString().split("T")[0];
      link.setAttribute("download", `Projects_List_${timestamp}.xlsx`);

      // 4. Trigger download
      document.body.appendChild(link);
      link.click();

      // 5. Cleanup
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);

      toast.success("تم تصدير المشاريع بنجاح");
    } catch (error) {
      console.error("Export failed:", error);
      toast.error("فشل تصدير البيانات");
    }
  };

  return (
    <>
      <div className="content-section animate-slide-up">
        {/* Added Header with Export Button */}
        <div
          className="section-header"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1rem",
          }}
        >
          <h2>إدارة المشاريع</h2>
          <button className="btn-primary-custom" onClick={handleExportData}>
            تصدير المشاريع
          </button>
        </div>

        <ProjectsTable onActionClick={handleProjectAction} />
      </div>
    </>
  );
};

export default ProjectsManagement;
