import React from "react";
import "./ProfileLoader.css";

const ProfileLoader = () => {
  return (
    <div className="profile-loader-container">
      <div className="profile-loader-content">
        {/* Avatar Skeleton */}
        <div className="loader-avatar">
          <div className="avatar-pulse"></div>
        </div>

        {/* Name Skeleton */}
        <div className="loader-text-lines">
          <div className="loader-line loader-line-name"></div>
          <div className="loader-line loader-line-subtitle"></div>
        </div>

        {/* Info Cards Skeleton */}
        <div className="loader-cards">
          <div className="loader-card">
            <div className="card-shimmer"></div>
          </div>
          <div className="loader-card">
            <div className="card-shimmer"></div>
          </div>
          <div className="loader-card">
            <div className="card-shimmer"></div>
          </div>
        </div>

        {/* Loading Spinner */}
        <div className="loader-spinner">
          <div className="spinner-ring"></div>
          <div className="spinner-ring"></div>
          <div className="spinner-ring"></div>
        </div>

        <p className="loader-text">Loading Profile...</p>
      </div>
    </div>
  );
};

export default ProfileLoader;
