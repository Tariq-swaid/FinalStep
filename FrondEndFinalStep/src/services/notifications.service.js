import { TokenApi } from "./api/apiClint";
import apiEndpoint from "./api/apiEndpoints";

export const notificationsService = {
  // Get notifications
  getNotifications: async (data = { PageNumber: 1, PageSize: 10 }) => {
    try {
      const response = await TokenApi.get(
        apiEndpoint.notifications.getNotifications,
        { params: { PageSize: data.PageSize, PageNumber: data.PageNumber } }
      );
      return response.data;
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "فشل في إنشاء المشروع";
      throw new Error(errorMessage);
    }
  },

  // Get unread count
  getUnreadCount: async () => {
    try {
      const response = await TokenApi.get(
        apiEndpoint.notifications.getUnreadCount
      );
      return response.data.unreadCount;
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "فشل في إنشاء المشروع";
      throw new Error(errorMessage);
    }
  },

  // Mark notification as read
  markAsRead: async (id) => {
    try {
      const response = await TokenApi.post(
        apiEndpoint.notifications.markAsRead(id)
      );
      return response.data;
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "فشل في إنشاء المشروع";
      throw new Error(errorMessage);
    }
  },
  markAllAsRead: async () => {
    try {
      const response = TokenApi.post(apiEndpoint.notifications.markAllAsRead);
      return response.data;
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "فشلت العملية ";
      throw new Error(errorMessage);
    }
  },
  CreateAnnouncemment: async (announcementData) => {
    try {
      console.log(
        "رابط الإعلان هو:",
        apiEndpoint.notifications.CreateAnnouncemment
      );
      const response = await TokenApi.post(
        apiEndpoint.notifications.CreateAnnouncemment,
        announcementData
      );
      return response.data;
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "فشل في إنشاء الإعلان";
      throw new Error(errorMessage);
    }
  },
};
