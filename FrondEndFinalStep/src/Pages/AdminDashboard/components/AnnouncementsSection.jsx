import { FaBullhorn } from "react-icons/fa";
import AnnouncementListItem from "./AnnouncementListItem";
import "../../../../src/assets/styles/Components/AnnouncementListItem.css";
import { useQuery } from "@tanstack/react-query";
import { AdminService } from "../../../services";
import { useSelector } from "react-redux";
import { useLanguage } from "../../../hooks/useLanguage";
import { useMemo } from "react";

const AnnouncementsSection = () => {
  const { token } = useSelector((state) => state.auth);
  const { language } = useLanguage();
  const isArabic = language === "ar";

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["admin-announcements"],
    queryFn: async () => {
      try {
        const result = await AdminService.GetAnnouncements();
        console.log("✅ Announcements API Response:", result);
        return result;
      } catch (err) {
        console.error("❌ Announcements API Error:", err);
        console.error("Error Response:", err.response);
        throw err;
      }
    },
    enabled: !!token,
  });

  // Use the same robust data extraction pattern as TechnologiesPage
  const announcements = useMemo(() => {
    if (!data) return [];

    // If data is directly an array
    if (Array.isArray(data)) return data;

    // If data is an object, try various common response structures
    if (typeof data === "object") {
      // Check for nested data.data.items (your API structure)
      if (data.data && Array.isArray(data.data.items)) return data.data.items;

      // Check other common patterns
      if (Array.isArray(data.data)) return data.data;
      if (Array.isArray(data.result)) return data.result;
      if (Array.isArray(data.items)) return data.items;
      if (Array.isArray(data.value)) return data.value;

      // Fallback: search for any array in the object values
      const values = Object.values(data);
      const foundArray = values.find((val) => Array.isArray(val));
      if (foundArray) return foundArray;
    }

    return [];
  }, [data]);

  // Filter announcements based on language content availability
  const filteredAnnouncements = useMemo(() => {
    if (!announcements || announcements.length === 0) return [];

    return announcements.filter((announcement) => {
      // Check if announcement has content in the selected language
      if (isArabic) {
        return announcement.titleAr && announcement.titleAr.trim() !== "";
      } else {
        return announcement.titleEn && announcement.titleEn.trim() !== "";
      }
    });
  }, [announcements, isArabic]);

  console.log("Raw data:", data);
  console.log("Extracted Announcements:", announcements);
  console.log("Filtered Announcements:", filteredAnnouncements);

  return (
    <div className="content-section animate-slide-up">
      <div className="section-header">
        <h3>{isArabic ? "الإعلانات" : "Announcements"}</h3>
        <a href="/admin/announcements" className="link-text">
          {isArabic ? "عرض الكل" : "View All"}
        </a>
      </div>

      <div className="list-container">
        {isLoading && (
          <div className="announcements-loading">
            {isArabic ? "جاري التحميل..." : "Loading..."}
          </div>
        )}

        {isError && (
          <div className="announcements-error">
            {isArabic
              ? `خطأ في تحميل الإعلانات: ${error?.message || "حاول مرة أخرى"}`
              : `Error loading announcements: ${error?.message || "Try again"}`}
          </div>
        )}

        {!isLoading && !isError && filteredAnnouncements.length === 0 && (
          <div className="announcements-empty">
            <FaBullhorn className="announcements-empty-icon" />
            <p className="announcements-empty-text">
              {isArabic
                ? "لا توجد إعلانات حالياً"
                : "No announcements available"}
            </p>
          </div>
        )}

        {!isLoading &&
          !isError &&
          filteredAnnouncements.length > 0 &&
          filteredAnnouncements.map((announcement) => (
            <AnnouncementListItem key={announcement.id} {...announcement} />
          ))}
        <div />
      </div>
    </div>
  );
};

export default AnnouncementsSection;
