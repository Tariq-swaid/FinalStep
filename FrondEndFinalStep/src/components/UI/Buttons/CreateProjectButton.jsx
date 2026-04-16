import React, { useState } from "react";
import { useSelector } from "react-redux";
import { createPortal } from "react-dom";
import CreateProject from "./../../Models/CreateProject";
import useLanguage from "../../../hooks/useLanguage";

import Button from "@mui/material/Button";

function CreateProjectButton() {
  const { t } = useLanguage();
  const token = useSelector((state) => state?.auth?.token);
  const [showProject, setShowProject] = useState(false);
  const isInProject = useSelector((state) => state?.auth?.user?.isInProject);
  const handledModel = () => {
    setShowProject(!showProject);
  };
  return (
    <>
      {token && !isInProject && <Button variant="contained" sx={{ mt: 2, backgroundColor: "var(--primary-color)", color: "var(--text-color)" }} onClick={handledModel}>
        {t('buttons.createProject')}
      </Button>}
      {showProject && createPortal(
        <CreateProject handleClose={handledModel} />,
        document.body
      )}
    </>
  )
}

export default CreateProjectButton;
