import apiEndpoint from "./api/apiEndpoints";
import { TokenApi } from "./api/apiClint";

export const ComplaintService = {
  // Create a new complaint
  CreateComplaint: async (complaintData) => {
    try {
      const response = await TokenApi.post(
        apiEndpoint.Complaint.CreatComplaints,
        complaintData
      );
      return response.data;
    } catch (err) {
      console.error("API Error in CreateComplaint:", err);
      const errorMessage = err.response?.data?.message || err.message;
      throw new Error(errorMessage);
    }
  },

  // Get all complaints for current user
  GetMyComplaints: async () => {
    try {
      const response = await TokenApi.get(apiEndpoint.Complaint.MyComplaints);
      return response.data;
    } catch (err) {
      console.error("API Error in GetMyComplaints:", err);
      const errorMessage = err.response?.data?.message || err.message;
      throw new Error(errorMessage);
    }
  },

  // Get complaint by ID
  GetComplaintById: async (complaintId) => {
    try {
      const response = await TokenApi.get(
        apiEndpoint.Complaint.GetComplaintsById(complaintId)
      );
      return response.data;
    } catch (err) {
      console.error("API Error in GetComplaintById:", err);
      const errorMessage = err.response?.data?.message || err.message;
      throw new Error(errorMessage);
    }
  },
  UpdateComplaint: async (complaintId, updateData) => {
    try {
      const response = await TokenApi.put(
        apiEndpoint.Complaint.UpdateComplaint(complaintId),
        updateData
      );
      return response.data;
    } catch (err) {
      console.error("API Error in UpdateComplaint:", err);
      const errorMessage = err.response?.data?.message || err.message;
      throw new Error(errorMessage);
    }
  },
  DeleteComplaint: async (complaintId) => {
    try {
      const response = await TokenApi.delete(
        apiEndpoint.Complaint.DeleteComplaint(complaintId)
      );
      return response.data;
    } catch (err) {
      console.error("API Error in DeleteComplaint:", err);
      const errorMessage = err.response?.data?.message || err.message;
      throw new Error(errorMessage);
    }
  },
};
