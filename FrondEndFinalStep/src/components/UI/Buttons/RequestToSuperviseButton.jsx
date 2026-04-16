import React from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { UserInvitationService } from "../../../services";
import { toast } from "react-toastify";
import { useLanguage } from "../../../hooks/useLanguage";
import { BookOpen, Loader } from "lucide-react";

const RequestToSuperviseButton = ({ projectId, onSuccess }) => {
    const { t } = useLanguage();
    const queryClient = useQueryClient();
    const userId = useSelector((state) => state?.auth?.userId);

    const RequestToSupervise = useMutation({
        mutationFn: () =>
            UserInvitationService.SendInvitation({
                projectId: projectId,
                invitedIds: [userId],
                targetType: 3
            }),
        onSuccess: () => {
            toast.success(t("buttons.requestToSuperviseSuccessMessage") || "Request to supervise sent successfully!");
            queryClient.invalidateQueries({ queryKey: ["Project", projectId] });
            onSuccess?.();
        },
        onError: (error) => {
            toast.error(
                error?.message ||
                t("buttons.requestToSuperviseErrorMessage") ||
                "Failed to send supervision request. Please try again."
            );
        },
    });

    return (
        <button
            onClick={() => RequestToSupervise.mutate()}
            disabled={RequestToSupervise.isPending}
            className="px-6 py-3 bg-gradient-to-r from-[var(--primary-color)] to-[var(--primary-color-hover)] text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
            {RequestToSupervise.isPending ? (
                <>
                    <Loader className="w-5 h-5 animate-spin" />
                    <span>{t("common.sending") || "Sending..."}</span>
                </>
            ) : (
                <>
                    <BookOpen className="w-5 h-5" />
                    <span>{t("buttons.requestToSupervise") || "Request to Supervise"}</span>
                </>
            )}
        </button>
    );
};

export default RequestToSuperviseButton;
