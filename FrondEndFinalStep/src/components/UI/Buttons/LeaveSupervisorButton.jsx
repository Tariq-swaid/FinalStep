import { useMutation } from "@tanstack/react-query";
import { LogOut } from "lucide-react";
import { useQueryClient } from "@tanstack/react-query";
import { useLanguage } from "../../../hooks/useLanguage";
import { ProjectService } from "../../../services";
import { toast } from "react-toastify";

const LeaveSupervisorButton = ({ projectId, onSuccess }) => {
    const { t } = useLanguage();
    const queryClient = useQueryClient();

    const LeaveSupervisor = useMutation({
        mutationFn: () => ProjectService.LeaveSupervisor(projectId),
        onSuccess: () => {
            toast.success(t("pages.projectDetailsPage.leftProjectSuccessfully"));
            queryClient.invalidateQueries({ queryKey: ["Project", projectId] });
            onSuccess?.();
        },
        onError: (error) => {
            toast.error(
                error.message || t("pages.projectDetailsPage.errorLeavingProject")
            );
        },
    });

    return (
        <button
            onClick={() => LeaveSupervisor.mutate()}
            disabled={LeaveSupervisor.isPending}
            className="bg-[var(--btn-secondary-bg)] text-white px-4 py-2  hover:bg-[var(--btn-secondary-hover)]   rounded-[var(--btn-border-radius)] transition-var(--btn-transition) font-[var(--btn-font-family)] transition-[var(--btn-font-size)]  shadow-[var(--btn-shadow)] hover:shadow-[var(--btn-hover-shadow)] cursor-pointer"
        >
            <LogOut className="w-4 h-4" />
            {LeaveSupervisor.isPending ? t("common.sending") : t("buttons.leaveSupervisor")}
        </button>
    );
};

export default LeaveSupervisorButton;
