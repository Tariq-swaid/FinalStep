import { useState } from "react";
import {
    Dialog,
    DialogBackdrop,
    DialogPanel,
    DialogTitle,
} from "@headlessui/react";
import { UserCheck } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ProjectService } from "../../services";
import { toast } from "react-toastify";
import useLanguage from "../../hooks/useLanguage";

export function ChangeManagerModal({
    projectId,
    teamMembers,
    currentManagerId,
    onClose,
}) {
    const [open, setOpen] = useState(true);
    const [selectedNewManagerId, setSelectedNewManagerId] = useState("");
    const { t } = useLanguage();
    const queryClient = useQueryClient();

    // Filter out current manager from available options
    const availableMembers = teamMembers?.filter(
        (member) => member.studentId !== currentManagerId
    ) || [];

    const changeManagerMutation = useMutation({
        mutationFn: async () => {
            if (!selectedNewManagerId) {
                throw new Error(t('messages.selectNewManager') || 'Please select a new manager');
            }
            await ProjectService.ChangeProjectManager(projectId, selectedNewManagerId);
        },
        onSuccess: () => {
            toast.success(t('messages.managerChangedSuccessfully') || 'Manager changed successfully!');
            queryClient.invalidateQueries({ queryKey: ["Project", projectId] });
            setOpen(false);
            if (onClose) onClose();
        },
        onError: (error) => {
            toast.error(
                t('messages.errorChangingManager') + `: ${error.message}`
            );
        },
    });

    const handleClose = () => {
        setOpen(false);
        if (onClose) onClose();
    };

    const handleChangeManager = () => {
        try {
            changeManagerMutation.mutate();
        } catch (error) {
            console.error("Error in handleChangeManager:", error);
            toast.error(t('messages.unexpectedError'));
        }
    };

    return (
        <div className="ChangeManagerModal" style={{ zIndex: 1000 }}>
            <Dialog open={open} onClose={handleClose} className="relative z-10">
                <DialogBackdrop
                    transition
                    className="fixed inset-0 bg-gray-900/75 backdrop-blur-sm transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
                />

                <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
                    <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
                        <DialogPanel
                            transition
                            className="relative transform overflow-hidden rounded-2xl bg-[var(--modal-bg)] text-left shadow-2xl transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-lg data-closed:sm:translate-y-0 data-closed:sm:scale-95"
                        >
                            {/* Header Section */}
                            <div className="bg-[var(--modal-bg)] px-6 pt-6 pb-4 sm:p-8 sm:pb-6">
                                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                                    {/* Icon */}
                                    <div className="mx-auto sm:mx-0 flex size-12 shrink-0 items-center justify-center rounded-2xl bg-blue-100 border border-blue-200">
                                        <UserCheck className="size-6 text-blue-600" />
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 text-center sm:text-right">
                                        <DialogTitle
                                            as="h3"
                                            className="text-xl font-bold text-[var(--text-color)] mb-2"
                                        >
                                            {t('modals.changeProjectManager')}
                                        </DialogTitle>

                                        <div className="mt-3">
                                            <p className="text-sm text-[var(--text-color-secondary)] leading-relaxed">
                                                {t('modals.changeManagerDescription')}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Select Section */}
                            <div className="bg-[var(--modal-bg)] px-6 py-4 sm:px-8 sm:py-6 border-t border-[var(--border-color)]">
                                <label className="block text-sm font-semibold text-[var(--text-color)] mb-3">
                                    {t('modals.selectNewManager')}
                                </label>
                                <select
                                    value={selectedNewManagerId}
                                    onChange={(e) => setSelectedNewManagerId(e.target.value)}
                                    disabled={changeManagerMutation.isPending || availableMembers.length === 0}
                                    className="w-full px-4 py-3 rounded-lg border border-[var(--border-color)] bg-[var(--bg-color)] text-[var(--text-color)] focus:outline-none focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed transition-all"
                                    style={{
                                        colorScheme: 'light dark',
                                        backgroundColor: 'var(--bg-color)',
                                        color: 'var(--text-color)',
                                    }}
                                >
                                    <option value="" style={{ backgroundColor: 'var(--bg-color)', color: 'var(--text-color)' }}>
                                        {availableMembers.length === 0
                                            ? t('messages.noMembersAvailable')
                                            : t('messages.selectMember')}
                                    </option>
                                    {availableMembers.map((member) => (
                                        <option
                                            key={member.studentId}
                                            value={member.studentId}
                                            style={{ backgroundColor: 'var(--bg-color)', color: 'var(--text-color)' }}
                                        >
                                            {member.fullName}
                                        </option>
                                    ))}
                                </select>
                                {availableMembers.length === 0 && (
                                    <p className="text-sm text-red-600 mt-2">
                                        {t('messages.onlyOneManager')}
                                    </p>
                                )}
                            </div>

                            {/* Action Buttons */}
                            <div className="bg-[var(--modal-bg)] px-6 py-4 sm:flex sm:flex-row-reverse sm:px-8 gap-3 rounded-b-2xl border-t border-[var(--border-color)]">
                                <button
                                    type="button"
                                    onClick={handleChangeManager}
                                    disabled={changeManagerMutation.isPending || !selectedNewManagerId || availableMembers.length === 0}
                                    className="inline-flex w-full justify-center items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-base font-semibold text-white shadow-xs hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-all duration-200 transform hover:scale-105 disabled:scale-100 sm:ml-3 sm:w-auto cursor-pointer border border-blue-700"
                                >
                                    {changeManagerMutation.isPending ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                            {t('messages.changing')}
                                        </>
                                    ) : (
                                        <>
                                            <UserCheck className="size-5" />
                                            {t('buttons.confirmChange')}
                                        </>
                                    )}
                                </button>

                                <button
                                    type="button"
                                    onClick={handleClose}
                                    disabled={changeManagerMutation.isPending}
                                    className="mt-3 inline-flex w-full justify-center rounded-xl bg-white px-6 py-3 text-base font-semibold text-gray-700 shadow-xs border border-gray-300 hover:bg-gray-50 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed transition-all duration-200 sm:mt-0 sm:w-auto cursor-pointer"
                                >
                                    {t('common.cancel')}
                                </button>
                            </div>
                        </DialogPanel>
                    </div>
                </div>
            </Dialog>
        </div>
    );
}

export default ChangeManagerModal;
