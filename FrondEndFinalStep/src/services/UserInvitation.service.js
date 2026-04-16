import apiEndpoint from "./api/apiEndpoints";
import { TokenApi } from "./api/apiClint";

export const UserInvitationService = {
  SendInvitation: async (data) => {
    try {
      const response = await TokenApi.post(
        apiEndpoint.UserInvitation.SendInvitation,
        data
      );
      return response.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },

  GetMyStudentInvitations: async () => {
    try {
      const response = await TokenApi.get(
        apiEndpoint.UserInvitation.GetMyStudentInvitations
      );
      return response.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },

  GetMySupervisorInvitations: async () => {
    try {
      const response = await TokenApi.get(
        apiEndpoint.UserInvitation.GetMySupervisorInvitations
      );
      return response.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },
  ResponseToInvitation: async (data) => {
    try {
      const response = await TokenApi.post(
        apiEndpoint.UserInvitation.ResponseToInvitation,
        data
      );
      return response.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },
  CancelInvitation: async (invitationId) => {
    try {
      const response = await TokenApi.delete(
        apiEndpoint.UserInvitation.CancelInvitation(invitationId)
      );
      return response.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },
  GetMySendInvitations: async () => {
    try {
      const response = await TokenApi.get(
        apiEndpoint.UserInvitation.GetMySendInvitations
      );
      return response.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },
};
