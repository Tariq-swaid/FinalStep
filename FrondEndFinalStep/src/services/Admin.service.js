import { Update } from "@mui/icons-material";
import { TokenApi } from "./api/apiClint"; // تأكد أن الاسم apiClint صحيح أو عدله لـ apiClient
import apiEndpoint from "./api/apiEndpoints";

console.log("📂 AdminService File is Loading...");
console.log("🔥 DEBUG apiEndpoint:", apiEndpoint);
const AdminService = {
  GetAdaminStatistics: async () => {
    try {
      const response = await TokenApi.get(
        apiEndpoint.Admin.GetAdaminStatistics
      );
      return response.data;
    } catch (err) {
      console.error("API Error in GetAdaminStatistics:", err);
      const errorMessage = err.response?.data?.message || err.message;
      throw new Error(errorMessage);
    }
  },

  GetAdminUsers: async (page = 1, pageSize = 5, role = "") => {
    try {
      let query = `?page=${page}&pageSize=${pageSize}`;

      if (role) {
        query += `&role=${role}`;
      }
      const response = await TokenApi.get(
        apiEndpoint.Admin.GetAdminUsers + query
      );
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      throw new Error(errorMessage);
    }
  },
  GetAdmainUserById: async (userId) => {
    try {
      const response = await TokenApi.get(
        apiEndpoint.Admin.GetAdmainUserById(userId)
      );
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      throw new Error(errorMessage);
    }
  },
  RestrictUser: async (userId, data = {}) => {
    try {
      const response = await TokenApi.patch(
        apiEndpoint.Admin.RestrictUser(userId),
        data
      );
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      throw new Error(errorMessage);
    }
  },
  ActiveUser: async (userId) => {
    try {
      const response = await TokenApi.patch(
        apiEndpoint.Admin.ActiveUser(userId)
      );
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      throw new Error(errorMessage);
    }
  },
  GetProjectByAdmain: async (page = 1, pageSize = 5, status = "") => {
    try {
      let query = `?page=${page}&pageSize=${pageSize}`;
      if (status && status !== "all") {
        query += `&status=${status}`;
      }
      const response = await TokenApi.get(
        apiEndpoint.Admin.GetProjectByAdmain + query
      );
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      throw new Error(errorMessage);
    }
  },
  GetProjectByID: async (projectId) => {
    try {
      const response = await TokenApi.get(
        apiEndpoint.Admin.GetProjectByID(projectId)
      );
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      throw new Error(errorMessage);
    }
  },
  DeleteProjectByAdmain: async (projectId) => {
    try {
      const response = await TokenApi.delete(
        apiEndpoint.Admin.DeleteProjectByAdmain(projectId)
      );
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      throw new Error(errorMessage);
    }
  },
  GetComplaints: async () => {
    try {
      const response = await TokenApi.get(apiEndpoint.Admin.GetComplaints);
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      throw new Error(errorMessage);
    }
  },
  GetComplaintsById: async (complaintId) => {
    try {
      const response = await TokenApi.get(
        apiEndpoint.Admin.GetComplaintsById(complaintId)
      );
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      throw new Error(errorMessage);
    }
  },

  GetAnnouncements: async () => {
    try {
      const response = await TokenApi.get(apiEndpoint.Admin.GetAnnouncements);
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      throw new Error(errorMessage);
    }
  },
  UpdateComplaintStatus: async (complaintId, payload) => {
    try {
      const response = await TokenApi.put(
        apiEndpoint.Admin.UpdateComplaintStatus(complaintId),
        payload
      );
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      throw new Error(errorMessage);
    }
  },
  DeleteComplaint: async (complaintId) => {
    try {
      const response = await TokenApi.delete(
        apiEndpoint.Admin.DeleteComplaint(complaintId)
      );
      return response.data;
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message;
      throw new Error(errorMessage);
    }
  },
};

export default AdminService;
