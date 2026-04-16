import React from "react";
import { FaUser, FaClock, FaBullhorn } from "react-icons/fa";
import { useLanguage } from "../../../hooks/useLanguage";

const AnnouncementListItem = ({
  id,
  titleAr,
  titleEn,
  descriptionAr,
  descriptionEn,
  createdAt,
  createdBy,
  createdByName,
  updatedAt,
  updatedBy,
}) => {
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const formatDate = (dateString) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));

    if (diffInHours < 1) return isArabic ? "منذ لحظات" : "Just now";
    if (diffInHours < 24)
      return isArabic ? `منذ ${diffInHours} ساعة` : `${diffInHours}h ago`;
    if (diffInHours < 48) return isArabic ? "منذ يوم" : "1 day ago";

    return date.toLocaleDateString(isArabic ? "ar-EG" : "en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const title = isArabic ? titleAr : titleEn;
  const description = isArabic ? descriptionAr : descriptionEn;

  return (
    <div className="announcement-card animate-fade-in-up">
      <div className="announcement-header">
        <div className="announcement-icon">
          <FaBullhorn />
        </div>
        <div className="announcement-title-section">
          <h4 className="announcement-title">{title}</h4>
          <span className="announcement-id">#{id}</span>
        </div>
      </div>

      <p className="announcement-description">{description}</p>

      <div className="announcement-footer">
        <div className="announcement-meta">
          <span className="meta-item">
            <FaUser className="meta-icon" />
            {createdByName || createdBy}
          </span>
          <span className="meta-item">
            <FaClock className="meta-icon" />
            {formatDate(createdAt)}
          </span>
        </div>
        {updatedAt && (
          <div className="announcement-updated">
            <span className="updated-text">
              {isArabic ? "آخر تحديث:" : "Updated:"} {formatDate(updatedAt)}
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default AnnouncementListItem;
