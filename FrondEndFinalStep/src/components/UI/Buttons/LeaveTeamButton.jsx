import { useState } from "react";
import ReasonModel from "./../../Models/ReasonModel";
import useLanguage from "../../../hooks/useLanguage";
import { createPortal } from "react-dom";

export function LeaveTeamButton({ projectId }) {
  const { t } = useLanguage();
  const [showModal, setShowModal] = useState(false);
  const handleConfirm = (reason) => {
    console.log("Reason:", reason);
    setShowModal(false);
  };
  const handledModel = () => {
    setShowModal(!showModal);
  };
  return (
    <>
      <button
        className="bg-[var(--btn-secondary-bg)] text-white px-4 py-2  hover:bg-[var(--btn-secondary-hover)]   rounded-[var(--btn-border-radius)] transition-var(--btn-transition) font-[var(--btn-font-family)] transition-[var(--btn-font-size)]  shadow-[var(--btn-shadow)] hover:shadow-[var(--btn-hover-shadow)] cursor-pointer"
        onClick={handledModel}
      >
        {" "}
        {t('buttons.leaveTeam')}{" "}
      </button>

      {showModal && createPortal(
        <ReasonModel
          isOpen={showModal}
          onClose={handledModel}
          onConfirm={handleConfirm}
          title={t('modals.leaveTeamConfirm')}
          message={t('modals.pleaseProvideReason')}
          type={"LeaveTeam"}
          projectId={projectId}
        />,
        document.body
      )}
    </>
  );
}
export default LeaveTeamButton;
