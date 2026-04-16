import React, { useState } from "react";
import { createPortal } from "react-dom";
import useLanguage from "../../../hooks/useLanguage";
import { UserCheck } from "lucide-react";
import ChangeManagerModal from "../../Models/ChangeManagerModal";

export default function ChangeManagerButton({ projectId, teamMembers, currentManagerId }) {
    const { t } = useLanguage();
    const [showModal, setShowModal] = useState(false);

    const handleToggleModal = () => {
        setShowModal(!showModal);
    };

    const handleModalClose = () => {
        setShowModal(false);
    };

    return (
        <>
            <button
                onClick={handleToggleModal}
                className="bg-[var(--primary-color)] text-white px-4 py-2 flex items-center gap-2 hover:bg-[var(--primary-color-hover)] rounded-[var(--btn-border-radius)] transition-var(--btn-transition) font-[var(--btn-font-family)] shadow-[var(--btn-shadow)] hover:shadow-[var(--btn-hover-shadow)] cursor-pointer"
            >
                <UserCheck className="w-4 h-4" />
                {t('buttons.changeManager')}
            </button>
            {showModal && createPortal(
                <ChangeManagerModal
                    projectId={projectId}
                    teamMembers={teamMembers}
                    currentManagerId={currentManagerId}
                    onClose={handleModalClose}
                />,
                document.body
            )}
        </>
    );
}
