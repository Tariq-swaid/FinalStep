import React from "react";
import SectionCard from "../../shared/SectionCard";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import useLanguage from "../../../../hooks/useLanguage";

const AvailabilityStatus = ({ currentStatus, semester }) => {
  const { t } = useLanguage();

  return (
    <SectionCard
      title={t("studentProfile.availability")}
      icon={<AccessTimeIcon sx={{ color: "var(--primary-color)" }} />}
    >
      <p
        className="font-semibold text-lg mb-2"
        style={{ color: "var(--text-dark)" }}
      >
        {t("studentProfile.availability")}:{" "}
        <span className="text-green-600 mr-2">
          {currentStatus
            ? t("studentProfile.availableForSearch")
            : t("studentProfile.notAvailable")}
        </span>
      </p>
      <p className="text-gray-600">
        <strong>{t("studentProfile.semester")}</strong> {semester}
      </p>

    </SectionCard>
  );
};

export default AvailabilityStatus;
