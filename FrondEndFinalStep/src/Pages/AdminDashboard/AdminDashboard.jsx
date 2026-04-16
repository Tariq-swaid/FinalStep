import React from "react";
import {
  Sidebar,
  MobileHeader,
  ContentHeader,
  StatsGrid,
  UsersTable,
  ProjectsTable,
  ComplaintsSection,
  AnnouncementsSection,
} from "./components";
import { useSidebar } from "./hooks";
import "./Dashboard.css";

const AdminDashboard = () => {
  const { isSidebarOpen, toggleSidebar, closeSidebar } = useSidebar();

  // Handler for user action button clicks
  const handleUserAction = (userName) => {
    console.log("User action clicked for:", userName);
    // Add your action logic here
  };

  // Handler for project action button clicks
  const handleProjectAction = (projectName) => {
    console.log("Project action clicked for:", projectName);
    // Add your action logic here
  };

  return (
    <div className="dashboard-container" dir="rtl">
      <MobileHeader onMenuClick={toggleSidebar} />

      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

      {/* Main Content */}
      <main
        className="main-content"
        // Added styling to ensure content isn't hidden behind fixed headers
        style={{
          position: "relative",
          zIndex: 1,
          paddingTop: "20px", // Add spacing if header is fixed
        }}
      >
        {/* Top Header with User Info and Theme Toggle */}
        <div
          className="header-wrapper"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "1.5rem",
            gap: "1rem",
            flexWrap: "wrap", // Prevents breaking on very small screens
          }}
        >
          {/* User Welcome Message */}

          {/* Theme Toggle Wrapper */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0.5rem 1rem",
              // Use CSS Variables with fallbacks to ensure visibility
              background: "var(--card-bg, #ffffff)",
              color: "var(--text-color, #333333)",
              border: "1px solid var(--border-color, #e5e7eb)",
              borderRadius: "12px",
              boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
              minWidth: "140px", // Ensure button has width even if loading
            }}
          ></div>
        </div>

        {/* Statistics Cards Grid */}
        <StatsGrid />

        {/* Users Management Table */}
        <UsersTable onActionClick={handleUserAction} />

        {/* Projects Management Table */}
        <ProjectsTable onActionClick={handleProjectAction} />

        {/* Bottom Grid - Complaints & Announcements */}
        <div className="bottom-grid">
          <ComplaintsSection />
          <AnnouncementsSection />
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
