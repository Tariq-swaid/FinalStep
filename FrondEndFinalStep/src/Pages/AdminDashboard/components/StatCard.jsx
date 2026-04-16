import React from "react";

const StatCard = ({ number, label, icon, color, delay = 0 }) => {
  const bgMap = {
    danger: "var(--status-rejected-bg)",
    warning: "var(--status-pending-bg)",
    success: "var(--status-accepted-bg)",
    primary: "var(--status-pending-bg-hover)",
  };

  const textMap = {
    danger: "var(--status-rejected-text)",
    warning: "var(--status-pending-text)",
    success: "var(--status-accepted-text)",
    primary: "var(--primary-color)",
  };

  return (
    <div
      className="stat-card animate-bounce-in"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="stat-info">
        <h2>{number}</h2>
        <p className="text-secondary">{label}</p>
      </div>

      <div
        className="stat-icon"
        style={{
          backgroundColor: bgMap[color] || bgMap.primary,
          color: textMap[color] || textMap.primary,
        }}
      >
        {icon}
      </div>
    </div>
  );
};

export default StatCard;
