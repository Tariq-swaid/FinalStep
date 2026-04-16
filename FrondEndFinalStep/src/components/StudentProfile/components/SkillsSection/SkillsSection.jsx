import React from "react";
import SectionCard from "../../shared/SectionCard";
import SkillTag from "../../shared/SkillTag";
import TagIcon from "@mui/icons-material/Tag";
import useLanguage from "../../../../hooks/useLanguage";

const SkillsSection = ({ techSkills }) => {
  const { t } = useLanguage();

  // 1. Check if techSkills exists. If not, default to an empty array []
  // 2. Added 'flex-wrap' and 'gap-2' to prevent tags from going off-screen
  const skillsList = techSkills || [];

  return (
    <div className="w-full">
      <SectionCard
        title={t("studentProfile.technicalSkills")}
        icon={<TagIcon />}
      >
        <div className="flex flex-wrap justify-center gap-2">
          {skillsList.length > 0 ? (
            skillsList.map((teqs, index) => (
              <SkillTag key={index} text={teqs} />
            ))
          ) : (
            <span className="text-gray-500 text-sm">No skills listed</span>
          )}
        </div>
      </SectionCard>
    </div>
  );
};

export default SkillsSection;
