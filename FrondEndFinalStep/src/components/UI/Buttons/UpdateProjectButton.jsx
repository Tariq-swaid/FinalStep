import React, { useState } from "react";
// import { useSelector } from "react-redux";
import UpdateProject from "./../../Models/UpadeProject";
import useLanguage from "../../../hooks/useLanguage";
import { createPortal } from "react-dom";


function UpdateProjectButton({ projectId }) {
  const { t } = useLanguage();
  //   const token = useSelector((state) => state?.auth?.token);
  const [showProject, setShowProject] = useState(false);

  const handledModel = () => {
    setShowProject(!showProject);
  };
  return (
    <>
      <button
        onClick={handledModel}
        className="bg-[var(--primary-color)] text-white px-4 py-2  hover:bg-[var(--primary-color-hover)]   rounded-[var(--btn-border-radius)] transition-var(--btn-transition) font-[var(--btn-font-family)] transition-[var(--btn-font-size)]  shadow-[var(--btn-shadow)] hover:shadow-[var(--btn-hover-shadow)] cursor-pointer"
      >
        {t('buttons.updateProject')}
      </button>
      {showProject && createPortal(
        <UpdateProject projectId={projectId} handleClose={handledModel} />,
        document.body
      )}
    </>
  );
}

export default UpdateProjectButton;
