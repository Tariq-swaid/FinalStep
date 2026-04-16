import React from "react";
import ManIcon from "@mui/icons-material/Man";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import PersonIcon from "@mui/icons-material/Person";
import LinkIcon from "@mui/icons-material/Link";
import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import OpenInNewIcon from "@mui/icons-material/OpenInNew";
import EmailIcon from "@mui/icons-material/Email";
import SchoolIcon from "@mui/icons-material/School";
import WorkIcon from "@mui/icons-material/Work";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import ScheduleIcon from "@mui/icons-material/Schedule";
import StarIcon from "@mui/icons-material/Star";
import StarBorderIcon from "@mui/icons-material/StarBorder";
import StarHalfIcon from "@mui/icons-material/StarHalf";
import useLanguage from "../../../../hooks/useLanguage";

const ProfileHeader = ({
  firstName,
  lastName,
  supervisorId,
  gender,
  phoneNumber,
  email,
  bio,
  academicDegree,
  specialization,
  officeLocation,
  officeHours,
  rating = { averageRating: 0, totalRatings: 0 },
  githubUrl,
  linkedinUrl,
  scholarUrl,
  researchGateUrl,
  imgUrl,
  role = "student",
}) => {
  const { t } = useLanguage();

  `${firstName || ""} ${lastName || ""}`.trim() || t("profile.anonymous");

  // NEW LINE (Paste this):
  const defaultAvatar = `https://ui-avatars.com/api/?name=${encodeURIComponent(
    name
  )}&background=3B82F6&color=fff&size=150&bold=true`;

  const isDoctor = role === "doctor";

  // Reusable Info Item Component
  const InfoItem = ({ icon: Icon, label, value }) => {
    if (!value) return null;
    return (
      <div
        className="flex items-start gap-3"
        style={{ color: "var(--text-color)" }}
      >
        <Icon
          sx={{ color: "var(--primary-color)", fontSize: 20, marginTop: "2px" }}
        />
        <div className="flex-1 text-right">
          <strong className="font-semibold hidden md:inline">{label}:</strong>{" "}
          <span className="text-sm">{value}</span>
        </div>
      </div>
    );
  };

  // Render Stars Logic
  const renderStars = (ratingVal) => {
    const stars = [];
    const fullStars = Math.floor(ratingVal);
    const hasHalfStar = ratingVal % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      let Icon = StarBorderIcon;
      if (i <= fullStars) Icon = StarIcon;
      else if (i === fullStars + 1 && hasHalfStar) Icon = StarHalfIcon;

      stars.push(<Icon key={i} sx={{ color: "#FFD700", fontSize: 20 }} />);
    }
    return stars;
  };

  const socialLinks = [
    { url: scholarUrl, icon: SchoolIcon, label: "Google Scholar" },
    { url: researchGateUrl, icon: WorkIcon, label: "ResearchGate" },
    { url: linkedinUrl, icon: LinkedInIcon, label: "LinkedIn" },
    { url: githubUrl, icon: GitHubIcon, label: "GitHub" },
  ].filter((link) => link.url);

  return (
    <div className="bg-[var(--bg-color)] p-6 rounded-xl shadow-xl animate-fade-in-up">
      {/* --- Avatar & Name --- */}
      <div className="text-center mb-6">
        <div className="relative inline-block">
          <img
            src={imgUrl || defaultAvatar}
            alt={name}
            className="w-32 h-32 rounded-full mx-auto border-4 object-cover shadow-lg"
            style={{ borderColor: "var(--primary-color)" }}
            onError={(e) => (e.target.src = defaultAvatar)}
          />
          {isDoctor && academicDegree && (
            <div
              className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 px-4 py-1.5 rounded-full text-xs font-bold text-white shadow-md whitespace-nowrap"
              style={{ backgroundColor: "var(--primary-color)" }}
            >
              {academicDegree}
            </div>
          )}
        </div>

        <h2
          className="text-2xl font-extrabold mt-4 mb-2"
          style={{ color: "var(--text-color)" }}
        >
          {`${firstName || ""} ${lastName || ""}`.trim() ||
            t("profile.anonymous")}
        </h2>

        <div className="space-y-1 mb-4">
          {specialization && (
            <p
              className="text-sm font-medium"
              style={{ color: "var(--primary-color)" }}
            >
              {specialization}
            </p>
          )}
          {supervisorId && (
            <p className="text-xs" style={{ color: "var(--text-muted)" }}>
              {t("profile.id")}: {supervisorId}
            </p>
          )}
        </div>

        {isDoctor && rating?.averageRating > 0 && (
          <div className="mb-4 pb-4 border-b border-[var(--border-color)]">
            <div className="flex items-center justify-center gap-2 mb-1">
              {renderStars(rating.averageRating)}
              <span
                className="text-lg font-bold ml-1"
                style={{ color: "var(--text-color)" }}
              >
                {rating.averageRating.toFixed(1)}
              </span>
            </div>
            <span className="text-sm" style={{ color: "var(--text-muted)" }}>
              ({rating.totalRatings} {t("profile.reviews")})
            </span>
          </div>
        )}
      </div>

      {/* --- Personal Info --- */}
      <div className="space-y-3 text-right mb-6">
        <InfoItem icon={ManIcon} label={t("profile.gender")} value={gender} />
        <InfoItem
          icon={LocalPhoneIcon}
          label={t("profile.phone")}
          value={phoneNumber}
        />
        <InfoItem icon={EmailIcon} label={t("common.email")} value={email} />
        <InfoItem
          icon={LocationOnIcon}
          label={t("profile.officeLocation")}
          value={officeLocation}
        />
        <InfoItem
          icon={ScheduleIcon}
          label={t("profile.officeHours")}
          value={officeHours}
        />

        {bio && (
          <div className="pt-3">
            <div
              className="flex items-start gap-3 mb-2"
              style={{ color: "var(--text-color)" }}
            >
              <PersonIcon
                sx={{
                  color: "var(--primary-color)",
                  fontSize: 20,
                  marginTop: "2px",
                }}
              />
              <strong className="font-semibold hidden md:inline">
                {t("profile.bio")}:
              </strong>
            </div>
            <p
              className="text-sm leading-relaxed text-justify pr-8"
              style={{ color: "var(--text-color)" }}
            >
              {bio}
            </p>
          </div>
        )}
      </div>

      {/* --- Social Links --- */}
      {socialLinks.length > 0 ? (
        <div className="pt-4 border-t border-[var(--border-color)]">
          <div className="flex items-center gap-2 mb-4">
            <LinkIcon sx={{ color: "var(--primary-color)", fontSize: 20 }} />
            <strong
              className="hidden md:inline"
              style={{ color: "var(--text-color)" }}
            >
              {t("profile.academicLinks")}
            </strong>
          </div>
          <div className="flex flex-col gap-2">
            {socialLinks.map(({ url, icon: Icon, label }, index) => (
              <a
                key={index}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between p-3 rounded-lg border transition-all duration-200 hover:shadow-md group"
                style={{
                  backgroundColor: "var(--bg-light)",
                  borderColor: "var(--border-color)",
                }}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    sx={{ color: "var(--primary-color)", fontSize: 22 }}
                    className="group-hover:scale-110 transition-transform"
                  />
                  <span
                    className="font-medium text-sm hidden md:inline"
                    style={{ color: "var(--text-color)" }}
                  >
                    {label}
                  </span>
                </div>
                <OpenInNewIcon
                  sx={{
                    fontSize: 16,
                    color: "var(--primary-color)",
                    opacity: 0.7,
                  }}
                  className="group-hover:opacity-100"
                />
              </a>
            ))}
          </div>
        </div>
      ) : (
        <div className="pt-4 border-t border-[var(--border-color)] text-center">
          <p className="text-sm py-3" style={{ color: "var(--text-muted)" }}>
            {t("profile.noLinks")}
          </p>
        </div>
      )}
    </div>
  );
};

export default ProfileHeader;
