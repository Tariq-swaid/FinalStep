import React from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { UserInvitationService } from "../../../services";
import { toast } from "react-toastify";
import { useLanguage } from "../../../hooks/useLanguage";
import { UserPlus, Loader } from "lucide-react";

const JoinProjectButton = ({ projectId, onSuccess }) => {
    const { t } = useLanguage();
    const queryClient = useQueryClient();
    const userId = useSelector((state) => state?.auth?.userId);
    const token = useSelector((state) => state?.auth?.token);

    const handleLoginRequired = () => {
        toast.warning(
            t("common.loginRequired"));
    };

    const JoinProject = useMutation({
        mutationFn: () =>
            UserInvitationService.SendInvitation({
                projectId: projectId,
                invitedIds: [userId],
                targetType: 4
            }),
        onSuccess: () => {
            toast.success(t("pages.projectDetailsPage.joinSuccessMessage") || "Request to join project sent successfully!");
            queryClient.invalidateQueries({ queryKey: ["Project", projectId] });
            onSuccess?.();
        },
        onError: (error) => {
            toast.error(
                error?.message ||
                t("pages.projectDetailsPage.joinErrorMessage") ||
                "Failed to join project. Please try again."
            );
        },
    });

    return (
        <>
            {token && userId ? (
                <button
                    onClick={() => JoinProject.mutate()}
                    disabled={JoinProject.isPending}
                    className="px-6 py-3 bg-gradient-to-r from-[var(--primary-color)] to-[var(--primary-color-hover)] text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {JoinProject.isPending ? (
                        <>
                            <Loader className="w-5 h-5 animate-spin" />
                            <span>{t("common.sending") || "Joining..."}</span>
                        </>
                    ) : (
                        <>
                            <UserPlus className="w-5 h-5" />
                            <span>{t("pages.projectDetailsPage.join") || "Join Project"}</span>
                        </>
                    )}
                </button>
            ) : (
                <button
                    onClick={handleLoginRequired}
                    className="px-6 py-3 bg-gray-400 text-white rounded-lg font-semibold cursor-not-allowed opacity-60 flex items-center gap-2"
                    title={t("common.loginRequired") || "Login required to join project"}
                >
                    <UserPlus className="w-5 h-5" />
                    <span>{t("common.loginToJoin") || "Login to Join"}</span>
                </button>
            )}
        </>
    );
};

export default JoinProjectButton;
