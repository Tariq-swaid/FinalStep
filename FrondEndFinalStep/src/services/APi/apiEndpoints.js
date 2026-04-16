import { Update } from "@mui/icons-material";
import { Delete } from "lucide-react";

const apiEndpoint = {
  Auth: {
    Login: `/Account/Login`,
    ForgotPassword: `/Account/ForgotPassword/forgot-password`,
    ResetPassword: (email) => `/Account/ResetPassword?email=${email}`,
    StudentRegestartion: `/Student/AddNewStudent`,
    SuperVisorRegestartion: `/Supervisor/AddNewSupervisor`,
    Logout: (refreshToken) => `/Account/Logout?refreshToken=${refreshToken}`,
    RefreshToken: `/Account/RefreshToken`,
    GetCurrentUserInfo: `/Account/GetUserBaseInfo`,
    UpdateAccountPicture: `/Account/UpdateAccountPicture`,
    ChangePassword: `/Account/ChangePassword`,
    UpdateAccountBio: `/Account/UpdateAccountBio`,
    UpdateAccountBase: "/Account/UpdateAccountBase",
    UpdateStudentSkills: `/Account/UpdateStudentSkills`,
    UpdateSupervisorAcademicInfo: `/Account/UpdateSupervisorAcademicInfo`,
    ActivateUser: `/Account/ActivateUser`,
    UpdateGraduationDate: `/Account/UpdateGraduationDate`,
    EditStudentLinks: `/Account/EditStudentLinks`,
    EditSupervisorLinks: `/Account/EditSupervisorLinks`,
    SetLanguage: `/Account/SetLanguage`,
  },
  Project: {
    CreateProject: `/Project/AddNewProject`,
    GetProjectById: (ProjectId) => `/Project/GetProjectById/${ProjectId}`,
    GetAllProjects: `/Project/GetAllProjects`,
    UpdateProject: (ProjectId) => `/Project/UpdateProject/${ProjectId}`,
    DeleteProject: (ProjectId) => `/Project/DeleteProject/${ProjectId}`,
    RequestSupervisor: `/SupervisionRequest/Submit`,
    RemoveMember: `/Project/RemoveMember`,
    LeaveTeam: `/Project/LeaveStudentProject`,
    GetMyProject: `/Project/GetMyProjectStudent`,
    GetMyProjectSupervisor: `/Project/GetMyProjectSupervisor`,
    GetAllProjectsBySupervisorId: (supervisorId) =>
      `/Project/GetAllProjectsBySupervisorId/${supervisorId}`,
    GetProjectByStudentId: `/Project/GetProjectByStudentId`,
    ChangeProjectManager: `/Project/ChangeProjectManager`,
    LeaveSupervisor: (projectId) =>
      `/Project/LeaveSupervisorProject/${projectId}`,
  },
  Technology: {
    AddTechnology: `/Technology/AddTechnology`,
    GetTechnology: `/Technology/GetAllTechnologies`,
    GetTechnologyById: (id) => `/Technology/GetTechnologyById/${id}`,
    UpdateTechnology: (id) => `/Technology/UpdateTechnology/${id}`,
    DeleteTechnology: (id) => `/Technology/DeleteTechnology/${id}`,
  },
  Student: {
    ActivatSearshTeam: `/Student/GetAvailableStudents`,
    GetMyProfile: `/Student/GetMyProfile`,
    GetStudantProfile: (id) => `/Student/GetStudentProfile/${id}`,
    DeleteStudentAccount: `/Student/DeleteStudentAccount`,
  },
  Supervisor: {
    getAllSupervisors: `/Supervisor/GetSupervisors`,
    getAvailableSupervisors: `/Supervisor/GetAvailableSupervisors`,
    Register: `/Supervisor/AddNewSupervisor`,
    GetMyProfile: `/Supervisor/GetMyProfile`,
    GetSupervisorProfile: (id) => `/Supervisor/GetSupervisorProfile/${id}`,
    DeleteSupervisorAccount: `/Supervisor/DeleteSupervisorAccount`,
  },
  Chatbot: {
    Ask: `/Chatbot/Ask`,
    GetConversations: `/Chatbot/GetConversations`,
    GetConversationHistory: (conversationId) =>
      `/Chatbot/GetConversationHistory/${conversationId}`,
    CreateConversation: `/Chatbot/CreateConversation`,
    DeleteConversation: (conversationId) =>
      `/Chatbot/DeleteConversation/${conversationId}`,
  },
  Search: {
    GetProjectsByProjectType: `/Search/GetProjectsByProjectType`,
    SimpleSearch: `/Search/SimpleSearch`,
    FilteringWithSearch: `/Search/FilteringWithSearch`,
  },

  // need to be sure is it the same as backend
  signalR: {
    notificationHub: `/notificationHub`,
  },
  notifications: {
    getNotifications: `/Notification/GetMyNotifications`,
    getUnreadCount: `/Notification/GetUnreadCount`,
    markAsRead: (id) => `/Notification/MarkAsRead/${id}`,
    CreateAnnouncemment: `/Notification/AdminBroadcast`,
  },
  Admin: {
    GetAdminUsers: `/Admin/Users`,
    GetAdmainUserById: (userId) => `/Admin/GetUserById/${userId}`,
    RestrictUser: (userId) => `/Admin/RestrictUser/${userId}/Restrict`,
    GetProjectByAdmain: `/Admin/Projects`,
    GetProjectByID: (projectId) => `/Admin/GetProjectById/${projectId}`,
    DeleteProjectByAdmain: (projectId) => `/Admin/DeleteProject/${projectId}`,
    GetComplaints: `/Admin/Complaints`,
    GetComplaintsById: (complaintId) => `/Admin/GetProjectById/${complaintId}`,
    GetAdaminStatistics: `/Admin/Statistics`,
    GetAnnouncements: `/Admin/Announcements`,
    ActiveUser: (userId) => `/Admin/ActiveUser/${userId}/Active`,
    UpdateComplaintStatus: (complaintId) =>
      `/Admin/UpdateComplaintStatus/${complaintId}/Status`,
    DeleteComplaint: (complaintId) => `/Admin/DeleteComplaint/${complaintId}`,
  },
  Complaint: {
    CreatComplaints: `/Complaint/Create`,
    MyComplaints: `/Complaint/MyComplaints`,
    GetComplaintsById: (complaintId) =>
      `/Complaint/GetComplaintById/${complaintId}`,
    getNotifications: `/Notification/GetMyNotifications`,
    DeleteComplaint: (complaintId) => `/Complaint/Delete/${complaintId}`,
    getUnreadCount: `/Notification/GetUnreadCount`,
    markAsRead: (id) => `/Notification/MarkAsRead/${id}`,
    markAllAsRead: (id) => `/Notification/MarkAsRead/${id}`,
    UpdateComplaint: (complaintId) => `/Complaint/Update/${complaintId}`,
  },

  UserInvitation: {
    SendInvitation: `/UserInvitation/SendInvitation`, // to student or supervisor the main Function is To send invitation to Join in your project Depenfding on the  the Taget type

    GetMyStudentInvitations: `/UserInvitation/GetMyStudentInvitations`, // to show ho invaitations sent to me as a student

    GetMySupervisorInvitations: `/UserInvitation/GetMySupervisorInvitations`, // to show ho invaitations sent to me as a supervisor

    ResponseToInvitation: `/UserInvitation/RespondToInvitation`, // to accept or reject the invitation
    CancelInvitation: (invitationId) =>
      `/UserInvitation/CancelInvitation/${invitationId}`, // to cancel the invitation sent by me
    GetMySendInvitations: `/UserInvitation/GetMySentInvitations`, // to show the invitations sent by me
  },

  Rating: {
    SendRating: () => `/Rating/SendRating`,
    GetAllRatingsForSupervisor: (pageNumber = 1, pageSize = 15) =>
      `/Rating/GetAllRatingForSupervisor?pageNumber=${pageNumber}&pageSize=${pageSize}`,
    GetAverageRatingForSupervisor: () =>
      `/Rating/GetAverageRatingForSupervisor`,
    DeleteRating: (ratingId) => `/Rating/DeleteRating/${ratingId}`,
    UpdateRating: (ratingId) => `/Rating/UpdateRating/${ratingId}`,
    GetAllRatingsForStudent: (pageNumber = 1, pageSize = 15) =>
      `/Rating/GetAllRatingForStudent?pageNumber=${pageNumber}&pageSize=${pageSize}`,
  },

  Evaluation: {
    GetProjectEvaluation: (projectId) =>
      `/Evaluation/GetProjectEvaluation/${projectId}`,
    GetSupervisorEvaluations: (pageNumber = 1, pageSize = 15) =>
      `/Evaluation/GetSupervisorEvaluations?pageNumber=${pageNumber}&pageSize=${pageSize}`,
    CreateEvaluation: `/Evaluation/CreateEvaluation`,
    UpdateEvaluation: (evaluationId) =>
      `/Evaluation/UpdateEvaluation/${evaluationId}`,
    DeleteEvaluation: (evaluationId) =>
      `/Evaluation/DeleteEvaluation/${evaluationId}`,
  },
  Export: {
    ExportUsersToExcel: `/Export/Users`,
    ExportSystemsToExcel: `/Export/System`,
    ExportProjectsToExcel: `/Export/WorkingProjects`,
  },
};

export default apiEndpoint;
