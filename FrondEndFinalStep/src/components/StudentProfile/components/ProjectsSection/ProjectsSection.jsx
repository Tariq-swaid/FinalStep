import React from "react";
import SectionCard from "../../shared/SectionCard";
import ActiveProject from "./ActiveProject";
import TerminalIcon from "@mui/icons-material/Terminal";
import CreatProjectBottun from "../../../UI/Buttons/CreateProjectButton";
import useLanguage from "../../../../hooks/useLanguage";

const ProjectsSection = ({ activeProject }) => {
  const { t } = useLanguage();

  return (
    <SectionCard title={t("studentProfile.myProjects")} icon={<TerminalIcon />}>
      <CreatProjectBottun />
      <div className="mt-4">
        <ActiveProject activeProject={activeProject} />
      </div>
    </SectionCard>
  );
};

export default ProjectsSection;
