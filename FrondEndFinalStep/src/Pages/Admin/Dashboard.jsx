import React from "react";
import {
  ContentHeader,
  StatsGrid,
  UsersTable,
  ProjectsTable,
  ComplaintsSection,
  AnnouncementsSection,
} from "../AdminDashboard/components";
import ThemeToggle from "../../components/ThemeToggle"; // Adjust path as needed

const Dashboard = () => {
  console.log("📊 Dashboard component is RENDERING");

  const handleUserAction = (userName) => {
    console.log("User action clicked for:", userName);
  };

  const handleProjectAction = (projectName) => {
    console.log("Project action clicked for:", projectName);
  };

  return (
    <>
      <div className="hidden md:block">
        <ThemeToggle />
      </div>

      {/* Statistics Cards Grid */}
      <StatsGrid />

      {/* Users Management Table */}
      <UsersTable onActionClick={handleUserAction} />

      {/* Projects Management Table */}
      <ProjectsTable onActionClick={handleProjectAction} />
    </>
  );
};

export default Dashboard;
