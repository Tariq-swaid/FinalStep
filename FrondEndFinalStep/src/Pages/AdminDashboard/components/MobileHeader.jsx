import React from "react";
import { FaBars } from "react-icons/fa";

const MobileHeader = ({ onMenuClick }) => {
  return (
    <div className="mobile-header">
      <button
        className="menu-btn"
        onClick={onMenuClick}
        aria-label="فتح القائمة"
      >
        <FaBars />
      </button>
      <span className="logo-text">لوحة التحكم</span>
    </div>
  );
};

export default MobileHeader;
