import React, { useState } from "react";
import SectionCard from "../../shared/SectionCard";
import {
  Person,
  Group,
  Check,
  Close,
  Schedule,
  Delete,
} from "@mui/icons-material";
import useLanguage from "../../../../hooks/useLanguage";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { UserInvitationService } from "../../../../services";
import { useSelector } from "react-redux";
import { toast } from "react-toastify";

const MyRequestsSection = () => {
  const [activeTab, setActiveTab] = useState("receivedInvitations");
  const { t } = useLanguage();
  const queryClient = useQueryClient();

  const userId = useSelector((state) => state?.auth?.userId);
  const authToken = localStorage.getItem("authToken");

  // --- 1. GET RECEIVED INVITATIONS (Supervisor receiving invitations) ---
  const { data: receivedInvitations = [], isLoading: isLoadingReceived } =
    useQuery({
      queryKey: ["supervisorInvitations", userId],
      queryFn: async () => {
        try {
          const response =
            await UserInvitationService.GetMySupervisorInvitations();
          if (response?.data && Array.isArray(response.data))
            return response.data;
          if (Array.isArray(response)) return response;
          return [];
        } catch (e) {
          console.error("Error fetching supervisor invitations:", e);
          return [];
        }
      },
      enabled: !!userId && !!authToken,
    });

  // --- 2. GET SENT INVITATIONS (Supervisor sending invitations) ---
  const { data: sentInvitations = [], isLoading: isLoadingSent } = useQuery({
    queryKey: ["mySendInvitations", userId],
    queryFn: async () => {
      try {
        const response = await UserInvitationService.GetMySendInvitations();
        if (Array.isArray(response)) return response;
        if (response?.data && Array.isArray(response.data))
          return response.data;
        return [];
      } catch (e) {
        console.error("Error fetching sent invitations:", e);
        return [];
      }
    },
    enabled: !!userId && !!authToken,
  });

  // --- 3. MUTATION: RESPOND TO INVITATION ---
  const respondMutation = useMutation({
    mutationFn: async ({ invitationId, isAccepted }) => {
      const payload = {
        invitationId: invitationId,
        isAccepted: isAccepted,
      };
      return await UserInvitationService.ResponseToInvitation(payload);
    },
    onSuccess: (data, variables) => {
      const action = variables.isAccepted ? "Accepted" : "Rejected";
      toast.success(`Invitation ${action} successfully`);
      queryClient.invalidateQueries(["supervisorInvitations", userId]);
    },
    onError: (error) => {
      console.error("Error responding:", error);
      toast.error("Failed to update invitation status");
    },
  });

  // --- 4. MUTATION: CANCEL SENT INVITATION ---
  const cancelInvitationMutation = useMutation({
    mutationFn: async (invitationId) => {
      return await UserInvitationService.CancelInvitation(invitationId);
    },
    onSuccess: () => {
      toast.success("Invitation cancelled successfully");
      queryClient.invalidateQueries(["mySendInvitations", userId]);
    },
    onError: (error) => {
      console.error("Error cancelling invitation:", error);
      toast.error("Failed to cancel invitation");
    },
  });

  // Helper: Format Date
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      return new Date(dateString).toLocaleDateString("ar-EG", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch {
      return dateString;
    }
  };

  // Helper: Get Status Badge
  const getStatusBadge = (statusText) => {
    let statusType = "pending";
    const s = statusText?.toLowerCase() || "";

    if (s.includes("accepted") || s.includes("مقبول")) statusType = "accepted";
    if (s.includes("rejected") || s.includes("مرفوض")) statusType = "rejected";

    const config = {
      pending: {
        bg: "var(--status-pending-bg)",
        text: "var(--status-pending-text)",
        border: "var(--status-pending-border)",
        icon: <Schedule className="ml-1 text-[16px]" />,
      },
      accepted: {
        bg: "var(--status-accepted-bg)",
        text: "var(--status-accepted-text)",
        border: "var(--status-accepted-border)",
        icon: <Check className="ml-1 text-[16px]" />,
      },
      rejected: {
        bg: "var(--status-rejected-bg)",
        text: "var(--status-rejected-text)",
        border: "var(--status-rejected-border)",
        icon: <Close className="ml-1 text-[16px]" />,
      },
    };

    const currentStyle = config[statusType];
    return (
      <span
        className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border"
        style={{
          backgroundColor: currentStyle.bg,
          color: currentStyle.text,
          borderColor: currentStyle.border,
        }}
      >
        {currentStyle.icon} {statusText || "Pending"}
      </span>
    );
  };

  return (
    <SectionCard title={t("myRequests.manageRequests")} icon={<Group />}>
      {/* TABS */}
      <div className="flex border-b border-[var(--border-color)] mb-6">
        <button
          className={`flex-1 py-3 px-4 text-center font-medium cursor-pointer transition-all ${
            activeTab === "receivedInvitations"
              ? "border-b-2 border-[var(--primary-color)] text-[var(--primary-color)]"
              : "text-[var(--text-color-secondary)] hover:text-[var(--primary-color)]"
          }`}
          onClick={() => setActiveTab("receivedInvitations")}
        >
          <Person className="ml-2" />
          دعوات واردة
          {receivedInvitations.length > 0 && (
            <span className="mr-2 px-2 py-0.5 text-xs rounded-full bg-red-100 text-red-800">
              {receivedInvitations.length}
            </span>
          )}
        </button>

        <button
          className={`flex-1 py-3 px-4 text-center font-medium cursor-pointer transition-all ${
            activeTab === "sentInvitations"
              ? "border-b-2 border-[var(--primary-color)] text-[var(--primary-color)]"
              : "text-[var(--text-color-secondary)] hover:text-[var(--primary-color)]"
          }`}
          onClick={() => setActiveTab("sentInvitations")}
        >
          <Group className="ml-2" />
          دعوات صادرة (طلباتي)
        </button>
      </div>

      <div className="min-h-[200px]">
        {/* --- TAB 1: RECEIVED INVITATIONS --- */}
        {activeTab === "receivedInvitations" && (
          <div className="space-y-4">
            {isLoadingReceived && (
              <p className="text-center">جاري التحميل...</p>
            )}
            {!isLoadingReceived && receivedInvitations.length === 0 && (
              <div className="text-center py-10 opacity-50">
                لا توجد طلبات واردة
              </div>
            )}

            {receivedInvitations.map((req) => (
              <div
                key={req.id}
                className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg p-4 relative hover:shadow-md transition-shadow"
              >
                {/* Header */}
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold text-lg text-[var(--text-color)]">
                      {req.projectTitle || "مشروع بدون عنوان"}
                    </h4>
                    <span className="text-xs text-[var(--text-color-secondary)] block mt-1">
                      {formatDate(req.createdAt)}
                    </span>
                  </div>
                  {getStatusBadge(req.statusText)}
                </div>

                {/* Body */}
                <div className="bg-[var(--bg-light)] p-3 rounded text-sm text-[var(--text-color)] mb-3">
                  <div className="mb-2 flex items-center">
                    <Person className="text-[var(--primary-color)] text-[18px] ml-2" />
                    <span className="font-bold ml-1">الدعوة من قبل: </span>
                    <span className="text-[var(--primary-color)] font-medium">
                      {req.invitedByName || "مستخدم غير معروف"}
                    </span>
                  </div>
                  <div className="text-[var(--text-color-secondary)] italic border-r-2 border-[var(--primary-color)] pr-3 mr-1">
                    "{req.message}"
                  </div>
                </div>

                {/* --- ACTION BUTTONS (Only if pending) --- */}
                {(req.statusText === "قيد الانتظار" ||
                  req.statusText === "Pending") && (
                  <div className="flex justify-end gap-3 mt-4 pt-3 border-t border-[var(--border-color)]">
                    {/* REJECT BUTTON */}
                    <button
                      onClick={() =>
                        respondMutation.mutate({
                          invitationId: req.id,
                          isAccepted: false,
                        })
                      }
                      disabled={respondMutation.isPending}
                      className="flex items-center px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-md transition-colors disabled:opacity-50"
                    >
                      <Close className="ml-1 text-[18px]" />
                      رفض
                    </button>

                    {/* ACCEPT BUTTON */}
                    <button
                      onClick={() =>
                        respondMutation.mutate({
                          invitationId: req.id,
                          isAccepted: true,
                        })
                      }
                      disabled={respondMutation.isPending}
                      className="flex items-center px-4 py-2 text-sm font-medium text-white bg-[var(--primary-color)] hover:opacity-90 rounded-md transition-colors disabled:opacity-50"
                    >
                      <Check className="ml-1 text-[18px]" />
                      قبول
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* --- TAB 2: SENT INVITATIONS --- */}
        {activeTab === "sentInvitations" && (
          <div className="space-y-4">
            {isLoadingSent && <p className="text-center">جاري التحميل...</p>}
            {!isLoadingSent && sentInvitations.length === 0 && (
              <div className="text-center py-10 opacity-50">
                لا توجد دعوات صادرة
              </div>
            )}

            {sentInvitations.map((request) => (
              <div
                key={request.id}
                className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg p-4 mb-4 relative hover:shadow-md"
              >
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-bold text-lg text-[var(--text-color)]">
                      {request.projectTitle || "No Title"}
                    </h4>
                    <span className="text-xs text-[var(--text-color-secondary)] block mt-1">
                      {formatDate(request.createdAt)}
                    </span>
                  </div>
                  {getStatusBadge(request.statusText)}
                </div>
                <div className="bg-[var(--bg-light)] p-3 rounded text-sm text-[var(--text-color)] mb-3">
                  <div className="mb-1">
                    <span className="font-bold">إلى الطالب: </span>
                    {request.invitedStudentName}
                  </div>
                  <div className="text-[var(--text-color-secondary)] italic">
                    "{request.message}"
                  </div>
                </div>

                {/* --- CANCEL BUTTON (Only if pending) --- */}
                {(request.statusText === "قيد الانتظار" ||
                  request.statusText === "Pending") && (
                  <div className="flex justify-end gap-3 mt-4 pt-3 border-t border-[var(--border-color)]">
                    <button
                      onClick={() =>
                        cancelInvitationMutation.mutate(request.id)
                      }
                      disabled={cancelInvitationMutation.isPending}
                      className="flex items-center px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-md transition-colors disabled:opacity-50"
                    >
                      <Delete className="ml-1 text-[18px]" />
                      {cancelInvitationMutation.isPending
                        ? "جاري الإلغاء..."
                        : "إلغاء الدعوة"}
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </SectionCard>
  );
};

export default MyRequestsSection;
