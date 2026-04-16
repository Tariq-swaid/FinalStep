import ReasonModel from "./../../Models/ReasonModel";
import { useState } from "react";
import useLanguage from "../../../hooks/useLanguage";
import { createPortal } from "react-dom";

export function RemoveMemberButton({ projectId, studentId }) {
  const { t } = useLanguage();
  const [showModal, setShowModal] = useState(false);

  const handleConfirm = (reason) => {
    console.log("Reason:", reason);
    setShowModal(false);
  };
  const handledModel = () => {
    console.log(projectId, studentId);
    setShowModal(!showModal);
  };
  return (
    <>
      <button
        className="z-50 bg-[var(--btn-secondary-bg)] text-white px-4 py-2  hover:bg-[var(--btn-secondary-hover)]   rounded-[var(--btn-border-radius)] transition-var(--btn-transition) font-[var(--btn-font-family)] transition-[var(--btn-font-size)]  shadow-[var(--btn-shadow)] hover:shadow-[var(--btn-hover-shadow)] cursor-pointer"
        onClick={handledModel}
      >
        {" "}
        {t('buttons.removeMember')}{" "}
      </button>

      {showModal && createPortal(
        <ReasonModel
          isOpen={showModal}
          onClose={handledModel}
          onConfirm={handleConfirm}
          title={t('modals.removeMemberConfirm')}
          message={t('modals.pleaseProvideReason')}
          type={"RemoveMember"}
          projectId={projectId}
          studentId={studentId}
        />,
        document.body
      )}
    </>
  );
}

export default RemoveMemberButton;
