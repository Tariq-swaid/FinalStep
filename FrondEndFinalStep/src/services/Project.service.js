import apiEndpoint from "./api/apiEndpoints";
import { TokenApi } from "./api/apiClint";
export const ProjectService = {
  CreateProject: async (data) => {
    try {
      const response = await TokenApi.post(
        apiEndpoint.Project.CreateProject,
        data
      );
      return response.data;
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "فشل في إنشاء المشروع";
      throw new Error(errorMessage);
    }
  },

  GetProjectById: async (id) => {
    try {
      const response = await TokenApi.get(
        apiEndpoint.Project.GetProjectById(id)
      );
      return response.data;
    } catch (err) {
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "فشل في جلب بيانات المشروع";
      throw new Error(errorMessage);
    }
  },

  RequestSupervisor: async (ProjectId, supervisorId, Message) => {
    try {
      const response = await TokenApi.post(
        apiEndpoint.Project.RequestSupervisor,
        {
          projectId: ProjectId,
          supervisorId: supervisorId,
          message: Message,
        }
      );
      return response.data;
    } catch (err) {
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "فشل في إرسال طلب الإشراف";
      throw new Error(errorMessage);
    }
  },

  getAllDoctorsProject: async () => {
    try {
      const response = await TokenApi.get(
        apiEndpoint.Search.GetProjectsByProjectType,
        {
          params: {
            projectType: 4,
          },
        }
      );
      return response.data;
    } catch (err) {
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "فشل في جلب مشاريع الأساتذة";
      throw new Error(errorMessage);
    }
  },

  getAllStudentsProjects: async () => {
    try {
      const response = await TokenApi.get(apiEndpoint.Project.GetAllProjects);
      return response.data;
    } catch (err) {
      const errorMessage =
        err.response?.data?.message ||
        err.message ||
        "فشل في جلب مشاريع الطلاب";
      throw new Error(errorMessage);
    }
  },

  UpdateProject: async (id, data) => {
    try {
      const response = await TokenApi.put(
        apiEndpoint.Project.UpdateProject(id),
        data
      );
      return response.data;
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "فشل في تحديث المشروع";
      throw new Error(errorMessage);
    }
  },

  DeleteProject: async (id) => {
    try {
      const response = await TokenApi.delete(
        apiEndpoint.Project.DeleteProject(id)
      );
      return response.data;
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "فشل في حذف المشروع";
      throw new Error(errorMessage);
    }
  },

  LeaveTeam: async (projectId, message) => {
    try {
      const response = await TokenApi.post(apiEndpoint.Project.LeaveTeam, {
        projectId: projectId,
        reason: message,
      });
      return response.data;
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "فشل في مغادرة الفريق";
      throw new Error(errorMessage);
    }
  },

  RemoveMember: async (ProjectId, MemberId, reason) => {
    try {
      const response = await TokenApi.post(apiEndpoint.Project.RemoveMember, {
        ProjectId,
        MemberId,
        Message: reason,
      });
      return response.data;
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "فشل في إزالة العضو";
      throw new Error(errorMessage);
    }
  },

  ChangeProjectManager: async (projectId, newManagerId) => {
    try {
      const response = await TokenApi.put(
        apiEndpoint.Project.ChangeProjectManager,
        {
          projectId: projectId,
          newManagerId: newManagerId,
        }
      );
      return response.data;
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "فشل في تغيير مدير المشروع";
      throw new Error(errorMessage);
    }
  },

  LeaveSupervisor: async (projectId) => {
    try {
      const response = await TokenApi.post(
        apiEndpoint.Project.LeaveSupervisor(projectId)
      );
      return response.data;
    } catch (err) {
      const errorMessage =
        err.response?.data?.message || err.message || "فشل في مغادرة المشروع";
      throw new Error(errorMessage);
    }
  },

  GetMyProject: async () => {
    try {
      const response = await TokenApi.get(apiEndpoint.Project.GetMyProject);
      return response.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },
  GetMyProjectSupervisor: async () => {
    try {
      const response = await TokenApi.get(
        apiEndpoint.Project.GetMyProjectSupervisor
      );
      return response.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },
  GetAllProjectsBySupervisorId: async (supervisorId, IsCompleted = false) => {
    try {
      const response = await TokenApi.get(
        apiEndpoint.Project.GetAllProjectsBySupervisorId(supervisorId), {
        params: { IsCompleted: IsCompleted }
      }
      );
      return response.data;
    } catch (err) {
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },
  GetProjectByStudentId: async (studentId) => {
    console.log("🚀 Calling API with ID:", studentId);

    try {
      // FIX: Write the URL string directly here for testing
      const response = await TokenApi.get("/Project/GetProjectByStudentId", {
        params: { StudentId: studentId }, // Note the Capital 'S' to match your Swagger
      });
      return response.data;
    } catch (err) {
      console.error("❌ API Error:", err);
      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },

  GetMyProjectStudent: async () => {
    try {
      console.log("🔍 Fetching my project as student");
      const url = apiEndpoint.Project.GetMyProject;
      console.log("📍 Request URL:", url);

      const response = await TokenApi.get(url);
      console.log("✅ My project response:", response.data);
      return response.data;
    } catch (err) {
      console.error("❌ GetMyProjectStudent error:", {
        status: err.response?.status,
        statusText: err.response?.statusText,
        data: err.response?.data,
        message: err.message,
      });

      if (err.response?.status === 404) {
        console.warn("⚠️ No active project found (404)");
        return null;
      }

      if (err.response) throw err.response.data;
      else throw err.message;
    }
  },
};

export default ProjectService;
