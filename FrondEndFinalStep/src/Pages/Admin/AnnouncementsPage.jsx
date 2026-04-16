import React, { useState } from "react";
import { FaCalendarCheck, FaTools } from "react-icons/fa";
import {
  ContentHeader,
  AnnouncementsSection,
} from "../AdminDashboard/components";
import AnnouncemntsModel from "../AdminDashboard/components/Models/AnnouncemntsModel";
// Assuming you export the service object as 'notificationService' from your services file
import { notificationsService } from "../../services";
import { toast } from "react-toastify";
import { useQueryClient } from "@tanstack/react-query";
const AnnouncementsPage = () => {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const queryClient = useQueryClient();

  // This function now handles the API call
  const handleAddAnnouncement = async (data) => {
    setLoading(true);
    try {
      console.log("Sending data:", data);

      // Call the service
      await notificationsService.CreateAnnouncemment(data);

      // Success feedback
      // alert("تم إنشاء الإعلان بنجاح"); // Use toast if available
      queryClient.invalidateQueries({ queryKey: ["admin-announcements"] });
      toast.success("تم نشر الإعلان بنجاح");

      setShowModal(false);

    } catch (error) {
      console.error(error);
      toast.error(error.message || "حدث خطأ أثناء إنشاء الإعلان");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="content-section animate-slide-up">
        <div className="section-header">
          <h2>إدارة الإعلانات</h2>
          <button
            className="btn-primary-custom"
            onClick={() => setShowModal(true)}
          >
            إضافة إعلان جديد
          </button>
        </div>

        <AnnouncementsSection />

        <div style={{ marginTop: "20px" }}>
          <p className="text-secondary">
            إدارة جميع الإعلانات والتنبيهات للمستخدمين
          </p>
        </div>
      </div>

      {showModal && (
        <AnnouncemntsModel
          handleClose={() => setShowModal(false)}
          onSubmit={handleAddAnnouncement}
          isLoading={loading}
        />
      )}
    </>
  );
};

export default AnnouncementsPage;
