import React from "react";
import { Outlet } from "react-router-dom";
import { Sidebar, MobileHeader } from "../Pages/AdminDashboard/components";
import { useSidebar } from "../Pages/AdminDashboard/hooks";
import "../Pages/AdminDashboard/Dashboard.css";
import { useSelector } from "react-redux";
import ContentHeader from "../Pages/AdminDashboard/components/ContentHeader";
const AdminLayout = () => {
  const { isSidebarOpen, toggleSidebar, closeSidebar } = useSidebar();
  const { userName } = useSelector((state) => state.auth.user);
  return (
    <div className="dashboard-container" dir="rtl">
      <MobileHeader onMenuClick={toggleSidebar} />

      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

      {/* Main Content Area - Routes will render here */}
      <main className="main-content">
        <ContentHeader userName={userName || "User"} />
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
