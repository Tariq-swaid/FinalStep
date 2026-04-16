import React from "react";

const NavItem = ({ icon, label, active, onClick }) => (
  <a
    href="#"
    className={`nav-link ${active ? "active" : ""}`}
    onClick={(e) => {
      e.preventDefault();
      onClick?.();
    }}
    role="button"
    tabIndex={0}
  >
    <span className="nav-icon">{icon}</span>
    <span className="nav-text">{label}</span>
  </a>
);

export default NavItem;
