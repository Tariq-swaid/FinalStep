import React from "react";
import { useSelector } from "react-redux";
import DoctorProfilePage from "../../Pages/Doctors/DoctorProfilepage";
import StudentProfilepage from "../../Pages/Students/StudentProfilepage";
function ProfileWrapper() {
  const role = useSelector((state) => state?.auth?.role);
  const authState = useSelector((state) => state?.auth);

  // Debug logging
  console.log("🔍 ProfileWrapper - Full Auth State:", authState);
  console.log("🔍 ProfileWrapper - Role:", role);
  console.log("🔍 ProfileWrapper - Token exists:", !!authState?.token);

  // If no role but has token, try to decode it
  if (!role && authState?.token) {
    console.warn(
      "⚠️ Role is missing but token exists - might be a Redux hydration issue"
    );
  }

  switch (role) {
    case "Supervisor":
      console.log("✅ Rendering DoctorProfilePage");
      return <DoctorProfilePage />;
    case "Student":
      console.log("✅ Rendering StudentProfilepage");
      return <StudentProfilepage />;
    default:
      console.error("❌ Unknown or missing role:", role);
      console.error("❌ Available roles should be: 'Supervisor' or 'Student'");
      return <div>Unauthorized Access - Role: {role || "NOT SET"}</div>;
  }
}

export default ProfileWrapper;
