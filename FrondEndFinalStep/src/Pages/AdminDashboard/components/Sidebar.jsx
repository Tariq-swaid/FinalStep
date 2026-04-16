import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import {
  FaTimes,
  FaBullhorn,
  FaCog,
  FaSignOutAlt,
  FaExclamationCircle,
  FaCogs,
  FaChartBar,
} from "react-icons/fa";
import { FiHome, FiUsers, FiBriefcase } from "react-icons/fi";
import NavItem from "./NavItem";
import { logout } from "../../../store/AuthActions";

const Sidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const handleNavigation = (path) => {
    navigate(path);
    onClose();
  };

  const handleLogout = async () => {
    await dispatch(logout());
    navigate("/Auth/Login");
    onClose();
  };

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Sidebar Overlay for Mobile */}
      {isOpen && <div className="sidebar-overlay" onClick={onClose}></div>}

      {/* Sidebar */}
      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <div className="logo">
            <div className="logo-icon">
              <FiHome />
            </div>
            <span>لوحة تحكم الأدمن</span>
          </div>
          <button
            className="close-btn"
            onClick={onClose}
            aria-label="إغلاق القائمة"
          >
            <FaTimes />
          </button>
        </div>

        <nav className="sidebar-nav">
          <NavItem
            icon={<FiHome />}
            label="لوحة التحكم"
            active={isActive("/admin")}
            onClick={() => handleNavigation("/admin")}
          />
          <NavItem
            icon={<FiUsers />}
            label="المستخدمين"
            active={isActive("/admin/students")}
            onClick={() => handleNavigation("/admin/students")}
          />
          <NavItem
            icon={<FiBriefcase />}
            label="المشاريع"
            active={isActive("/admin/projects")}
            onClick={() => handleNavigation("/admin/projects")}
          />
          <NavItem
            icon={<FaExclamationCircle />}
            label="الشكاوي"
            active={isActive("/admin/complaints")}
            onClick={() => handleNavigation("/admin/complaints")}
          />
          <NavItem
            icon={<FaChartBar />}
            label="الإحصائيات"
            active={isActive("/admin/statistics")}
            onClick={() => handleNavigation("/admin/statistics")}
          />
          <NavItem
            icon={<FaBullhorn />}
            label="الإعلانات"
            active={isActive("/admin/announcements")}
            onClick={() => handleNavigation("/admin/announcements")}
          />
          <NavItem
            icon={<FaCogs />}
            label="اضافة التقنيات"
            active={isActive("/admin/technologies")}
            onClick={() => handleNavigation("/admin/technologies")}
          />

          <div className="divider"></div>
          {/* <NavItem
            icon={<FaCog />}
            label="الإعدادات"
            active={isActive("/admin/settings")}
            onClick={() => handleNavigation("/admin/settings")}
          /> */}
          <NavItem
            icon={<FaSignOutAlt />}
            label="تسجيل الخروج"
            onClick={handleLogout}
          />
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
