/**
 * Export data to Excel file
 * @param {Array} data - Array of objects to export
 * @param {string} filename - Name of the file (without extension)
 */
export const exportToExcel = (data, filename = "data") => {
  if (!data || data.length === 0) {
    alert("لا توجد بيانات للتصدير");
    return;
  }

  // Get headers from the first object
  const headers = Object.keys(data[0]);

  // Create CSV content
  let csvContent = "\uFEFF"; // UTF-8 BOM for proper Arabic support

  // Add headers
  csvContent += headers.join(",") + "\n";

  // Add data rows
  data.forEach((item) => {
    const row = headers.map((header) => {
      let value = item[header] || "";
      // Handle values with commas or quotes
      if (
        typeof value === "string" &&
        (value.includes(",") || value.includes('"') || value.includes("\n"))
      ) {
        value = '"' + value.replace(/"/g, '""') + '"';
      }
      return value;
    });
    csvContent += row.join(",") + "\n";
  });

  // Create blob and download
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  const url = URL.createObjectURL(blob);

  link.setAttribute("href", url);
  link.setAttribute("download", `${filename}.csv`);
  link.style.visibility = "hidden";

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

/**
 * Export students data with formatted columns
 * @param {Array} students - Array of student objects
 * @param {string} filename - Name of the file
 */
export const exportStudentsToExcel = (students, filename = "students_data") => {
  if (!students || students.length === 0) {
    alert("لا توجد بيانات طلاب للتصدير");
    return;
  }

  // Format data with Arabic headers
  const formattedData = students.map((student, index) => ({
    الرقم: index + 1,
    الاسم: student.name || "",
    "البريد الإلكتروني": student.email || "",
    الدور: student.role || "",
    المشروع: student.project || "",
    الحالة:
      student.status === "active"
        ? "نشط"
        : student.status === "online"
        ? "متصل"
        : student.status === "busy"
        ? "مشغول"
        : student.status || "",
  }));

  exportToExcel(formattedData, filename);
};

/**
 * Export projects data with formatted columns
 * @param {Array} projects - Array of project objects
 * @param {string} filename - Name of the file
 */
export const exportProjectsToExcel = (projects, filename = "projects_data") => {
  if (!projects || projects.length === 0) {
    alert("لا توجد بيانات مشاريع للتصدير");
    return;
  }

  // Format data with Arabic headers
  const formattedData = projects.map((project, index) => ({
    الرقم: index + 1,
    "اسم المشروع": project.name || "",
    الوصف: project.desc || "",
    الحالة:
      project.status === "completed"
        ? "مكتمل"
        : project.status === "working"
        ? "قيد العمل"
        : project.status === "waiting"
        ? "قيد الانتظار"
        : project.status || "",
    المشرف: project.supervisor || "",
    "عدد المستخدمين": project.numberofusers || "",
    "تاريخ البدء": project.date || "",
  }));

  exportToExcel(formattedData, filename);
};
