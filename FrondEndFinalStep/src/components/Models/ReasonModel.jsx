import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { ProjectService } from "./../../services";
import { StudentService } from "./../../services";
import { SupervisorService } from "./../../services";
import { toast } from "react-toastify";
import useLanguage from "../../hooks/useLanguage";

export function ReasonModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  type,
  projectId,
  studentId,
  isProjectManager = false, // Flag to indicate if student is a project manager
}) {
  const [reason, setReason] = useState("");
  const [password, setPassword] = useState("");
  const [confirmDeletion, setConfirmDeletion] = useState(false);
  const [newManagerId, setNewManagerId] = useState("");
  const { t } = useLanguage();
  const navigate = useNavigate();

  // 1. Leave Team Mutation
  const leaveTeamMutation = useMutation({
    mutationFn: async () => {
      await ProjectService.LeaveTeam(projectId, reason);
    },
    onSuccess: () => {
      toast.success(t("messages.leftTeamSuccessfully"));
      setReason("");
      onClose();
      if (onConfirm) onConfirm(reason);
      navigate("/");
    },
    onError: (error) => {
      toast.error(t("messages.errorLeavingTeam") + `: ${error.message}`);
      console.log("تم تأكيد المغادرة بسبب:", reason);
      console.log("معرف المشروع:", projectId);
    },
  });

  // 2. Remove Member Mutation
  const removeMemberMutation = useMutation({
    mutationFn: async () => {
      await ProjectService.RemoveMember(projectId, studentId, reason);
    },
    onSuccess: () => {
      toast.success(t("messages.memberRemovedSuccessfully"));
      setReason("");
      onClose();
      if (onConfirm) onConfirm(reason);
    },
    onError: (error) => {
      toast.error(t("messages.errorRemovingMember") + `: ${error.message}`);
      console.log("تم تأكيد الإزالة بسبب:", reason);
      console.log("معرف المشروع:", projectId);
      console.log("معرف الطالب:", studentId);
    },
  });

  // 3. Delete Student Account Mutation
  const deleteStudentAccountMutation = useMutation({
    mutationFn: async () => {
      const payload = {
        confirmDeletion,
        password,
        reason,
      };

      // Add newManagerId only if student is a project manager
      if (isProjectManager) {
        payload.newManagerId = newManagerId;
      }

      await StudentService.DeleteStudentAccount(payload);
    },
    onSuccess: () => {
      toast.success("تم حذف الحساب بنجاح");
      setReason("");
      setPassword("");
      setConfirmDeletion(false);
      setNewManagerId("");
      onClose();
      if (onConfirm) onConfirm();
    },
    onError: (error) => {
      toast.error("حدث خطأ أثناء حذف الحساب: " + `: ${error.message}`);
      console.error("Error deleting student account:", error);
    },
  });

  // 4. Delete Supervisor Account Mutation
  const deleteSupervisorAccountMutation = useMutation({
    mutationFn: async () => {
      const payload = {
        confirmDeletion,
        password,
        reason,
      };

      await SupervisorService.DeleteSupervisorAccount(payload);
    },
    onSuccess: () => {
      toast.success(t("messages.accountDeletedSuccessfully"));
      setReason("");
      setPassword("");
      setConfirmDeletion(false);
      onClose();
      if (onConfirm) onConfirm();
    },
    onError: (error) => {
      toast.error(t("messages.errorDeletingAccount") + `: ${error.message}`);
      console.error("Error deleting supervisor account:", error);
    },
  });

  if (!isOpen) return null;

  // تحديد الطفرة المناسبة بناءً على نوع الإجراء (تم التحديث)
  const getCurrentMutation = () => {
    switch (type) {
      case "LeaveTeam":
        return leaveTeamMutation;
      case "RemoveMember":
        return removeMemberMutation;
      case "DeleteStudentAccount":
        return deleteStudentAccountMutation;
      case "DeleteSupervisorAccount":
        return deleteSupervisorAccountMutation;
      default:
        return null;
    }
  };

  const currentMutation = getCurrentMutation();
  const isPending = currentMutation?.isPending || false;

  // دالة التأكيد (تم التحديث)
  const handleConfirm = () => {
    if (!reason.trim()) {
      toast.error(t("messages.pleaseWriteReason"));
      return;
    }

    // Validate password for delete account actions
    if (
      (type === "DeleteStudentAccount" || type === "DeleteSupervisorAccount") &&
      !password.trim()
    ) {
      toast.error(t("messages.pleaseEnterPassword"));
      return;
    }

    // Validate confirmation checkbox for delete account actions
    if (
      (type === "DeleteStudentAccount" || type === "DeleteSupervisorAccount") &&
      !confirmDeletion
    ) {
      toast.error(t("messages.pleaseConfirmDeletion"));
      return;
    }

    // Validate new manager ID if student is a project manager
    if (
      type === "DeleteStudentAccount" &&
      isProjectManager &&
      !newManagerId.trim()
    ) {
      toast.error(t("messages.pleaseSelectNewManager"));
      return;
    }

    switch (type) {
      case "LeaveTeam":
        leaveTeamMutation.mutate();
        break;
      case "RemoveMember":
        removeMemberMutation.mutate();
        break;
      case "DeleteStudentAccount":
        deleteStudentAccountMutation.mutate();
        break;
      case "DeleteSupervisorAccount":
        deleteSupervisorAccountMutation.mutate();
        break;
      default:
        onConfirm(reason);
        setReason("");
        break;
    }
  };

  const handleClose = () => {
    setReason("");
    setPassword("");
    setConfirmDeletion(false);
    setNewManagerId("");
    onClose();
  };

  // تحديد نص زر التأكيد (تم التحديث)
  const getConfirmButtonText = () => {
    if (isPending) return t("messages.processing");

    switch (type) {
      case "LeaveTeam":
        return t("buttons.confirmLeave");
      case "RemoveMember":
        return t("buttons.confirmRemove");
      case "DeleteStudentAccount":
      case "DeleteSupervisorAccount":
        return t("buttons.permanentlyDeleteAccount");
      default:
        return t("common.confirm");
    }
  };

  // تحديد محتوى النافذة (تم التحديث)
  const getModalContent = () => {
    const defaultTitle =
      type === "LeaveTeam"
        ? t("modals.leaveTeam")
        : type === "DeleteStudentAccount" || type === "DeleteSupervisorAccount"
          ? t("modals.permanentlyDeleteAccount")
          : t("modals.confirmAction");

    const defaultMessage =
      type === "LeaveTeam"
        ? t("modals.leaveTeamConfirmation")
        : type === "DeleteStudentAccount" || type === "DeleteSupervisorAccount"
          ? t("modals.deleteAccountWarning")
          : t("modals.pleaseWriteReason");

    return {
      title: title || defaultTitle,
      message: message || defaultMessage,
    };
  };

  const { title: modalTitle, message: modalMessage } = getModalContent();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50  backdrop-blur-sm">
      <div className="relative rounded-2xl shadow-2xl w-full max-w-md transform transition-all duration-300 scale-100 opacity-100 border border-gray-200">
        <div className="p-6  bg-[var(--modal-bg)] rounded-2xl">
          <div className="flex justify-center mb-4">
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center ${
                type === "LeaveTeam" ||
                type === "DeleteStudentAccount" ||
                type === "DeleteSupervisorAccount"
                  ? "bg-red-100"
                  : "bg-orange-100"
              }`}
            >
              <span
                className={`text-lg ${
                  type === "LeaveTeam" ||
                  type === "DeleteStudentAccount" ||
                  type === "DeleteSupervisorAccount"
                    ? "text-red-600"
                    : "text-orange-600"
                }`}
              >
                {type === "LeaveTeam"
                  ? "🚪"
                  : type === "DeleteStudentAccount" ||
                      type === "DeleteSupervisorAccount"
                    ? "🗑️"
                    : "👤"}
              </span>
            </div>
          </div>

          <h2 className="text-xl font-bold text-center mb-3 text-[var(--text-color)]">
            {modalTitle}
          </h2>

          <p className="text-center text-[var(--text-color)] mb-6 leading-relaxed">
            {modalMessage}
          </p>

          {/* Password field for delete account */}
          {(type === "DeleteStudentAccount" ||
            type === "DeleteSupervisorAccount") && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-[var(--text-color)] mb-2">
                {t("auth.password")} <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-xl transition-all duration-200 focus:border-blue-500 focus:ring-3 focus:ring-blue-200 outline-none"
                placeholder={t("auth.enterPassword")}
                disabled={isPending}
              />
            </div>
          )}

          {/* New Manager Selection - only for students who are project managers */}
          {type === "DeleteStudentAccount" && isProjectManager && (
            <div className="mb-4">
              <label className="block text-sm font-medium text-[var(--text-color)] mb-2">
                {t("modals.newManager")} <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={newManagerId}
                onChange={(e) => setNewManagerId(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-xl transition-all duration-200 focus:border-blue-500 focus:ring-3 focus:ring-blue-200 outline-none"
                placeholder={t("modals.enterNewManagerId")}
                disabled={isPending}
              />
              <p className="text-xs text-gray-500 mt-1">
                {t("modals.newManagerHelp")}
              </p>
            </div>
          )}

          <div className="mb-6">
            <label className="block text-sm font-medium text-[var(--text-color)] mb-2">
              {t("modals.reason")} <span className="text-red-500">*</span>
            </label>

            <textarea
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full h-32 p-4 border border-gray-300 rounded-xl transition-all duration-200 focus:border-blue-500 focus:ring-3 focus:ring-blue-200 outline-none resize-none"
              placeholder={t("modals.writeReasonHere")}
              disabled={isPending}
              maxLength={500}
            />

            <div className="flex justify-between items-center mt-2">
              <span className="text-xs text-var(--text-color-secondary)">
                {reason.length}/500 {t("common.characters")}
              </span>
              {!reason.trim() && (
                <span className="text-xs text-red-500">
                  {t("common.required")}
                </span>
              )}
            </div>
          </div>

          {/* Confirmation checkbox for delete account */}
          {(type === "DeleteStudentAccount" ||
            type === "DeleteSupervisorAccount") && (
            <div className="mb-6">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={confirmDeletion}
                  onChange={(e) => setConfirmDeletion(e.target.checked)}
                  className="mt-1 w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                  disabled={isPending}
                />
                <span className="text-sm text-[var(--text-color)]">
                  {t("modals.confirmDeletionText")}{" "}
                  <span className="text-red-500">*</span>
                </span>
              </label>
            </div>
          )}

          <div className="flex justify-end gap-3">
            <button
              className="px-6 py-2.5 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed border border-gray-300"
              onClick={handleClose}
              disabled={isPending}
            >
              {t("common.cancel")}
            </button>

            <button
              className={`px-6 py-2.5 text-white rounded-xl transition-all duration-200 font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center min-w-24 ${
                type === "LeaveTeam" ||
                type === "DeleteStudentAccount" ||
                type === "DeleteSupervisorAccount"
                  ? "bg-red-600 hover:bg-red-700"
                  : "bg-orange-600 hover:bg-orange-700"
              }`}
              onClick={handleConfirm}
              disabled={isPending || !reason.trim()}
            >
              {isPending ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>{t("messages.processing")}</span>
                </div>
              ) : (
                getConfirmButtonText()
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ReasonModal;
