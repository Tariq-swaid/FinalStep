import React from "react";
import SectionCard from "../../shared/SectionCard";
import SkillTag from "../../shared/SkillTag";
import useLanguage from "../../../../hooks/useLanguage";

const InterestsSection = ({ interests }) => {
  const { t } = useLanguage();
  return (
    <SectionCard title={t("profile.interests")} icon="💡">
      <div className="flex flex-wrap gap-2">
        {interests.map((interest, index) => (
          <SkillTag key={index} text={interest} />
        ))}
      </div>
    </SectionCard>
  );
};

export default InterestsSection;