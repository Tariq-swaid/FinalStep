import React, { useState, useEffect, useMemo } from "react";
import {
  Close,
  CloudUpload,
  Delete,
  Save,
  LinkedIn,
  GitHub,
} from "@mui/icons-material";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AuthService, TechnologyService } from "../../../../services";
import { toast } from "react-toastify";
import { useLanguage } from "../../../../hooks/useLanguage";

// --- SkillTag Component ---
const SkillTag = ({ skill, onRemove, t }) => (
  <div className="flex items-center px-3 py-2 rounded-full text-sm border border-blue-200 bg-blue-50 text-blue-700">
    {skill}
    <button
      onClick={() => onRemove(skill)}
      className="mr-1 text-red-500 hover:text-red-700 cursor-pointer transition-colors duration-200 p-1 rounded-full hover:bg-red-100"
      title={t("common.delete")}
    >
      <Close fontSize="small" />
    </button>
  </div>
);

const EditProfileModal = ({ isOpen, onClose, profileData }) => {
  const queryClient = useQueryClient();
  const { t } = useLanguage();

  // --- 1. React Query Fetch ---
  const { data: Technologies } = useQuery({
    queryKey: ["Technology"],
    queryFn: () => TechnologyService.GetTechnology(),
  });

  // --- 2. OPTIMIZATION: useMemo for Data Extraction ---
  // This prevents the heavy array searching logic from running on every single render/keystroke
  const availableSkills = useMemo(() => {
    if (!Technologies) return [];

    if (Array.isArray(Technologies)) return Technologies;
    if (typeof Technologies === "object") {
      if (Array.isArray(Technologies.data)) return Technologies.data;
      if (Array.isArray(Technologies.result)) return Technologies.result;
      if (Array.isArray(Technologies.items)) return Technologies.items;
      if (Array.isArray(Technologies.value)) return Technologies.value;

      const values = Object.values(Technologies);
      const foundArray = values.find((val) => Array.isArray(val));
      if (foundArray) return foundArray;
    }
    return [];
  }, [Technologies]);

  // --- Form State ---
  // We initialize with empty values. The useEffect below will fill them.
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    selectMajor: "",
    gender: "",
    bio: "",
    linkedInURL: "",
    gitHubURL: "",
    techSkills: [],
    currentStatus: { isAvailable: "true" },
    graduationYear: "",
    graduationSemester: "",
    pictureUrl: "",
    userID: profileData.studentId,
  });

  const [UpdateBioData, setBioData] = useState("");
  const [pictureFile, setPictureFile] = useState(null);
  const [phoneError, setPhoneError] = useState("");

  // --- 3. IMPROVEMENT: useEffect for State Synchronization ---
  // This ensures that whenever the modal opens or profileData updates,
  // the form is reset to the correct backend values.
  useEffect(() => {
    if (isOpen && profileData) {
      console.log(profileData)
      let graduationYear = "";
      let graduationSemester = "";
      if (profileData.gradutionSemester) {
        const gradDate = new Date(profileData.gradutionSemester);
        graduationYear = gradDate.getFullYear().toString();
        const month = gradDate.getMonth();
        graduationSemester = month === 0 ? "1" : "2";
      }

      setFormData({
        firstName: profileData.firstName || "",
        lastName: profileData.lastName || "",
        phoneNumber: profileData.phoneNumber || "",
        selectMajor: profileData.selectMajor || "",
        gender: profileData.gender || "",
        bio: profileData.bio || "",
        links: {
          linkedInURL: profileData.linkedInURL || "",
          gitHubURL: profileData.githubURL || "",
        },
        techSkills: profileData.skills || [],
        currentStatus: { isAvailable: profileData.isAvailable },
        graduationYear: graduationYear,
        graduationSemester: graduationSemester,
        pictureUrl: profileData.pictureUrl || "",
        userID: profileData.studentId,
      });

      setBioData(profileData.bio || "");
      setPictureFile(null); // Reset any pending file uploads
      setPhoneError(""); // Reset errors
    }
  }, [isOpen, profileData]);



  // --- Mutations ---
  const { mutate: UpdateSkills, isPending: isSkillsLoading } = useMutation({
    mutationKey: ["UpdateStudentSkills"],
    mutationFn: (data) => AuthService.UpdateStudentSkills(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["studentProfile", formData.userID],
      });
      toast.success(t("common.success"));
    },
    onError: () => toast.error(t("validation.updateSkillsError")),
  });

  const { mutate: updateLinks, isPending: isLinksLoading } = useMutation({
    mutationKey: ["EditStudentLinks"],
    mutationFn: (data) => AuthService.EditStudentLinks(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["EditStudentLinks", formData.linkedInURL, formData.gitHubURL],
      });
      toast.success(t("common.success"));
    },
    onError: () => toast.error(t("validation.updateLinksError")),
  });

  const { mutate: UpdateGradutationDate, isPending: isGraduationLoading } = useMutation({
    mutationKey: ["UpdateGraduationDate"],
    mutationFn: (data) => AuthService.UpdateGraduationDate(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["studentProfile", formData.userID],
      });
      toast.success(t("common.success"));
    },
    onError: () => toast.error(t("validation.updateGraduationError")),
  });

  const { mutate: ActivateUser, isPending: isActivateUserLoading } = useMutation({
    mutationKey: ["ActivateUser"],
    mutationFn: (data) => AuthService.ActivateUser(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["studentProfile", formData.userID],
      });
      toast.success(t("common.success"));
    },
    onError: () => toast.error(t("editProfile.errorActivateUser")),
  });

  const { mutate: UpdateAccountBase, isPending: isBasicLoading } = useMutation({
    mutationKey: ["UpdateAccountBase"],
    mutationFn: (data) => AuthService.UpdateAccountBase(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["studentProfile", formData.userID],
      });
      toast.success(t("common.success"));
    },
    onError: () => toast.error(t("validation.updateProfileError")),
  });

  const { mutate: updateProfilePicture, isPending: isPhotoLoading } = useMutation({
    mutationKey: ["updateProfilePicture"],
    mutationFn: ({ file, url }) => AuthService.UpdateAccountPicture(file, url),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["studentProfile", formData.userID],
      });
      toast.success(t("common.success"));
    },
    onError: () => toast.error(t("validation.updatePhotoError")),
  });

  const { mutate: updateBioDataFn, isPending: isBioLoading } = useMutation({
    mutationKey: ["updateBioData"],
    mutationFn: (data) => AuthService.UpdateAccountBio(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["studentProfile", formData.userID],
      });
      toast.success(t("common.success"));
    },
    onError: () => toast.error(t("validation.updateBioError")),
  });

  if (!isOpen) return null;

  // --- Handlers ---
  const validateJordanianPhone = (phone) => {
    if (!phone) return true;
    const cleanPhone = phone.replace(/[\s\-()]/g, "");
    const patterns = [
      /^\+9627[5-9]\d{7}$/,
      /^9627[5-9]\d{7}$/,
      /^07[5-9]\d{7}$/,
    ];
    return patterns.some((pattern) => pattern.test(cleanPhone));
  };

  const handleInputChange = (field, value) => {
    if (field === "phoneNumber") {
      setPhoneError(
        value && !validateJordanianPhone(value)
          ? t("validation.invalidPhoneNumber")
          : ""
      );
    }
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleStatusChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      currentStatus: { ...prev.currentStatus, [field]: value },
    }));
  };

  const removeSkill = (skillToRemove) => {
    setFormData((prev) => ({
      ...prev,
      techSkills: prev.techSkills.filter((skill) => skill !== skillToRemove),
    }));
  };

  const handleSkillSelect = (skillName) => {
    if (!formData.techSkills.includes(skillName)) {
      setFormData((prev) => ({
        ...prev,
        techSkills: [...prev.techSkills, skillName],
      }));
    }
  };

  const updateLink = (platform, url) => {
    setFormData((prev) => {
      const updatedLinks = {
        linkedInURL: prev.linkedInURL,
        gitHubURL: prev.gitHubURL,
      };
      if (platform === "github") updatedLinks.gitHubURL = url;
      else if (platform === "linkedin") updatedLinks.linkedInURL = url;
      return { ...prev, ...updatedLinks };
    });
  };

  const removeLink = (platform) => {
    setFormData((prev) => {
      const updatedLinks = { ...prev.linkedInURL, ...prev.gitHubURL };
      if (platform === "github") updatedLinks.gitHubURL = "";
      else if (platform === "linkedin") updatedLinks.linkedInURL = "";
      return { ...prev, ...updatedLinks };
    });
  };

  const handlePhotoUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setPictureFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setFormData((prev) => ({ ...prev, pictureUrl: e.target.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  // --- Individual Save Handlers ---
  const handleSavePhoto = () => {
    if (pictureFile) {
      updateProfilePicture({ file: pictureFile, url: formData.pictureUrl });
    }
  };

  const handleSaveBasicInfo = () => {
    UpdateAccountBase({
      firstName: formData.firstName,
      lastName: formData.lastName,
      phoneNumber: formData.phoneNumber,
      selectMajor: formData.selectMajor,
      gender: formData.gender,
    });
  };

  const handleSaveBio = () => {
    if (UpdateBioData !== profileData.bio) {
      updateBioDataFn({ bio: UpdateBioData });
    }
  };

  const handleSaveAcademicInfo = () => {
    if (formData.graduationYear && formData.graduationSemester) {
      const month = formData.graduationSemester === "1" ? 0 : 5;
      const graduationDateISO = new Date(
        parseInt(formData.graduationYear),
        month,
        1
      ).toISOString();
      UpdateGradutationDate({ graduationDate: graduationDateISO });
    }
    if (formData.currentStatus.isAvailable.toString() !== profileData.isAvailable.toString()) {
      ActivateUser(formData.currentStatus.isAvailable.toString());
    }
  };

  const handleSaveSkills = () => {
    if (formData.techSkills.length >= 0) {
      const skillIds = formData.techSkills
        .map((skillName) => {
          const skill = availableSkills.find(
            (tech) =>
              (tech.technologyName || tech.TechnologyName || tech.name) ===
              skillName
          );
          return skill ? skill.id : null;
        })
        .filter((id) => id !== null);

      UpdateSkills({ skillIds });
    }
  };

  const handleSaveLinks = () => {
    updateLinks({
      linkedInURL: formData.linkedInURL,
      gitHubURL: formData.gitHubURL,
    });
  };

  // UI Helpers
  const getInitials = () => {
    const first = formData.firstName?.[0] || "";
    const last = formData.lastName?.[0] || "";
    return (first + last).toUpperCase() || "UN";
  };

  const getLinkUrl = (platform) => {
    if (platform === "github") return formData?.links?.gitHubURL || "";
    else if (platform === "linkedin") return formData?.links?.linkedInURL || "";
    return "";
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md z-[5000] animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative rounded-3xl shadow-2xl w-full max-w-5xl max-h-[92vh] overflow-hidden bg-gradient-to-br from-[var(--modal-bg)] to-[var(--card-bg)] border-2 border-[var(--border-color)]/50 animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-[var(--primary-color)]/5 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -z-10"></div>

        <div className="overflow-y-auto max-h-[92vh] custom-scrollbar">
          <div className="p-8">
            {/* Header */}
            <div className="flex justify-between items-start mb-8 pb-6 border-b-2 border-[var(--border-color)]/30">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[var(--primary-color)] to-blue-600 flex items-center justify-center shadow-lg transform hover:scale-110 transition-transform">
                  <span className="text-white text-2xl">✏️</span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-[var(--text-color)] mb-1">
                    {t("studentProfile.editProfile")}
                  </h2>
                  <p className="text-sm text-[var(--text-muted)] flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    {t("studentProfile.updateProfileInfo")}
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="text-[var(--text-muted)] hover:text-red-500 transition-all duration-300 p-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 hover:rotate-90 transform"
              >
                <Close fontSize="medium" />
              </button>
            </div>

            <div className="space-y-8 mt-6">
              {/* 1. Photo Section */}
              <div className="text-center bg-gradient-to-br from-[var(--card-bg)] to-[var(--bg-light)] p-8 rounded-2xl border-2 border-[var(--border-color)]/50 shadow-lg hover:shadow-xl transition-shadow mb-6">
                <div className="relative inline-block group">
                  {formData.pictureUrl ? (
                    <div className="relative">
                      <img
                        src={formData.pictureUrl}
                        alt="Profile"
                        className="w-32 h-32 rounded-full border-4 border-[var(--primary-color)] object-cover shadow-2xl ring-4 ring-[var(--primary-color)]/20 group-hover:scale-105 transition-transform"
                      />
                    </div>
                  ) : (
                    <div className="w-32 h-32 rounded-full border-4 border-[var(--primary-color)] bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center text-3xl font-bold text-gray-600 dark:text-gray-300 shadow-2xl ring-4 ring-[var(--primary-color)]/20">
                      {getInitials()}
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                    id="photo-upload"
                  />
                  <label
                    htmlFor="photo-upload"
                    className="absolute bottom-0 right-0 bg-gradient-to-r from-[var(--primary-color)] to-blue-600 text-white p-3 rounded-full cursor-pointer hover:scale-110 shadow-xl transition-all hover:shadow-2xl"
                  >
                    <CloudUpload fontSize="small" />
                  </label>
                </div>
                <p className="mt-6 text-sm text-[var(--text-muted)]">
                  {t("studentProfile.changePhoto")}
                </p>
                {pictureFile && (
                  <button
                    onClick={handleSavePhoto}
                    disabled={isPhotoLoading}
                    className="mt-4 px-4 py-2 rounded-lg bg-gradient-to-r from-[var(--primary-color)] to-blue-600 text-white hover:from-[var(--primary-color-hover)] hover:to-blue-700 transition-all font-semibold flex items-center gap-2 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed mx-auto"
                  >
                    <Save fontSize="small" /> {isPhotoLoading ? t("common.loading") : t("common.save")}
                  </button>
                )}
              </div>

              {/* 2. Basic Info Section */}
              <div className="bg-gradient-to-br from-[var(--card-bg)] to-[var(--bg-light)] p-7 rounded-2xl border-2 border-[var(--border-color)]/50 shadow-lg hover:shadow-xl transition-all mb-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                    <span className="text-xl">👤</span>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--text-color)]">
                    {t("studentProfile.basicInfo")}
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-3 text-[var(--text-color)]">
                      {t("auth.firstName")}
                    </label>
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) =>
                        handleInputChange("firstName", e.target.value)
                      }
                      className="w-full p-3 rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-color)] text-[var(--text-color)] focus:ring-2 focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-[var(--text-color)]">
                      {t("auth.lastName")}
                    </label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) =>
                        handleInputChange("lastName", e.target.value)
                      }
                      className="w-full p-3 border border-[var(--border-color)] rounded-xl bg-[var(--bg-color)] text-[var(--text-color)] focus:border-[var(--primary-color)]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-[var(--text-color)]">
                      {t("studentProfile.phoneNumber")}
                    </label>
                    <input
                      type="tel"
                      value={formData.phoneNumber}
                      onChange={(e) =>
                        handleInputChange("phoneNumber", e.target.value)
                      }
                      className={`w-full p-3 border ${phoneError
                        ? "border-red-500"
                        : "border-[var(--border-color)]"
                        } rounded-xl bg-[var(--bg-color)] text-[var(--text-color)]`}
                      placeholder="0791234567"
                    />
                    {phoneError && (
                      <p className="text-red-500 text-sm mt-1">{phoneError}</p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-[var(--text-color)]">
                      {t("common.selectMajor")}
                    </label>
                    <select
                      value={formData.selectMajor}
                      onChange={(e) =>
                        handleInputChange("selectMajor", e.target.value)
                      }
                      className="w-full p-3 border border-[var(--border-color)] rounded-xl bg-[var(--bg-color)] text-[var(--text-color)]"
                    >
                      <option value="">{t("common.selectMajor")}</option>
                      <option value="علم الحاسوب">{t("common.computerScience")} </option>
                      <option value="هندسة البرمجيات">{t("common.softwareEngineering")}</option>
                      <option value="نظم المعلومات">{t("common.informationSystems")}</option>
                      <option value="الذكاء الاصطناعي">{t("common.artificialIntelligence")}</option>
                      <option value="الشبكات وأمن المعلومات">{t("common.networksAndSecurity")}</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-[var(--text-color)]">
                      {t("studentProfile.gender")}
                    </label>
                    <select
                      value={formData.gender}
                      onChange={(e) =>
                        handleInputChange("gender", e.target.value)
                      }
                      className="w-full p-3 border border-[var(--border-color)] rounded-xl bg-[var(--bg-color)] text-[var(--text-color)]"
                    >
                      <option value="">{t("common.select")}</option>
                      <option value="Male">{t("common.male")}</option>
                      <option value="Female">{t("common.female")}</option>
                    </select>
                  </div>
                </div>
                <div className="mt-6 flex justify-end">
                  <button
                    onClick={handleSaveBasicInfo}
                    disabled={isBasicLoading}
                    className="px-6 py-2 rounded-lg bg-gradient-to-r from-[var(--primary-color)] to-blue-600 text-white hover:from-[var(--primary-color-hover)] hover:to-blue-700 transition-all font-semibold flex items-center gap-2 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Save fontSize="small" /> {isBasicLoading ? t("common.loading") : t("common.save")}
                  </button>
                </div>
              </div>

              {/* 3. Bio Section */}
              <div className="bg-gradient-to-br from-[var(--card-bg)] to-[var(--bg-light)] p-7 rounded-2xl border-2 border-[var(--border-color)]/50 shadow-lg hover:shadow-xl transition-all mb-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
                    <span className="text-xl">📝</span>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--text-color)]">
                    {t("studentProfile.bio")}
                  </h3>
                </div>
                <textarea
                  value={UpdateBioData}
                  onChange={(e) => setBioData(e.target.value)}
                  rows="5"
                  className="w-full p-4 rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-color)] text-[var(--text-color)] focus:ring-2 focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] outline-none resize-none custom-scrollbar"
                  placeholder={t("studentProfile.bioPlaceholder")}

                />
                <div className="mt-6 flex justify-end">
                  <button
                    onClick={handleSaveBio}
                    disabled={isBioLoading}
                    className="px-6 py-2 rounded-lg bg-gradient-to-r from-[var(--primary-color)] to-blue-600 text-white hover:from-[var(--primary-color-hover)] hover:to-blue-700 transition-all font-semibold flex items-center gap-2 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Save fontSize="small" /> {isBioLoading ? t("common.loading") : t("common.save")}
                  </button>
                </div>
              </div>

              {/* 4. Status & Date */}
              <div className="bg-gradient-to-br from-[var(--card-bg)] to-[var(--bg-light)] p-7 rounded-2xl border-2 border-[var(--border-color)]/50 shadow-lg hover:shadow-xl transition-all mb-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
                    <span className="text-xl">⚡</span>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--text-color)]">
                    {t("studentProfile.academicInfo")}
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2 text-[var(--text-color)]">
                      {t("studentProfile.availability")}
                    </label>
                    <select
                      value={formData.currentStatus.isAvailable}
                      onChange={(e) =>
                        handleStatusChange(
                          "isAvailable",
                          e.target.value
                        )
                      }
                      className="w-full p-3 border border-[var(--border-color)] rounded-xl bg-[var(--bg-color)] text-[var(--text-color)]"
                    >
                      <option value="true">{t("studentProfile.availableForSearch")}</option>
                      <option value="false">{t("studentProfile.notAvailable")}</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-[var(--text-color)]">
                      {t("auth.graduationYear")}
                    </label>
                    <input
                      type="number"
                      name="graduationYear"
                      min="2025"
                      max="2100"
                      value={formData.graduationYear || ""}
                      onChange={(e) =>
                        handleInputChange("graduationYear", e.target.value)
                      }
                      className="w-full p-3 border border-[var(--border-color)] rounded-xl bg-[var(--bg-color)] text-[var(--text-color)]"
                      placeholder={t("auth.graduationYearExample")}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2 text-[var(--text-color)]">
                      {t("auth.graduationSemester")}
                    </label>
                    <select
                      name="graduationSemester"
                      value={formData.graduationSemester || ""}
                      onChange={(e) =>
                        handleInputChange("graduationSemester", e.target.value)
                      }
                      className="w-full p-3 border border-[var(--border-color)] rounded-xl bg-[var(--bg-color)] text-[var(--text-color)]"
                    >
                      <option value="">{t("auth.selectSemester")}</option>
                      <option value="1">{t("auth.firstSemester")}</option>
                      <option value="2">{t("auth.secondSemester")}</option>
                    </select>
                  </div>
                </div>
                <div className="mt-6 flex justify-end">
                  <button
                    onClick={handleSaveAcademicInfo}
                    disabled={isGraduationLoading || isActivateUserLoading}
                    className="px-6 py-2 rounded-lg bg-gradient-to-r from-[var(--primary-color)] to-blue-600 text-white hover:from-[var(--primary-color-hover)] hover:to-blue-700 transition-all font-semibold flex items-center gap-2 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Save fontSize="small" /> {(isGraduationLoading || isActivateUserLoading) ? t("common.loading") : t("common.save")}
                  </button>
                </div>
              </div>

              {/* 5. SKILLS MANAGEMENT */}
              <div className="bg-gradient-to-br from-[var(--card-bg)] to-[var(--bg-light)] p-7 rounded-2xl border-2 border-[var(--border-color)]/50 shadow-lg hover:shadow-xl transition-all mb-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                    <span className="text-xl">💻</span>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--text-color)]">
                    {t("studentProfile.technicalSkills")}
                  </h3>
                </div>

                {/* Selected Skills */}
                <div className="flex flex-wrap gap-2 mb-4 p-3 rounded-lg bg-[var(--bg-light)] min-h-[60px] border border-dashed border-[var(--border-color)]">
                  {formData.techSkills.map((skill, index) => (
                    <SkillTag
                      key={index}
                      skill={skill}
                      onRemove={removeSkill}
                      t={t}
                    />
                  ))}
                  {formData.techSkills.length === 0 && (
                    <p className="text-gray-500 text-sm italic">
                      {t("studentProfile.noSkillsAdded")}
                    </p>
                  )}
                </div>

                {/* Available Skills */}
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2 text-[var(--text-color)]">
                    {t("studentProfile.selectAvailableSkills")}
                  </label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2 max-h-40 overflow-y-auto p-2 border border-[var(--border-color)] rounded-xl">
                    {availableSkills.length > 0 ? (
                      availableSkills.map((tech, index) => {
                        const name =
                          tech.technologyName ||
                          tech.TechnologyName ||
                          tech.name ||
                          "Unknown";
                        return (
                          <button
                            key={tech.id || index}
                            type="button"
                            onClick={() => handleSkillSelect(name)}
                            disabled={formData.techSkills.includes(name)}
                            className={`p-2 text-sm rounded-lg border transition-all duration-200 ${formData.techSkills.includes(name)
                              ? "bg-[var(--primary-color)] text-white border-[var(--primary-color)] opacity-50 cursor-not-allowed"
                              : "bg-[var(--bg-color)] text-[var(--text-color)] border-[var(--border-color)] hover:bg-[var(--primary-color-hover)] hover:text-white cursor-pointer"
                              }`}
                          >
                            {name}
                          </button>
                        );
                      })
                    ) : (
                      <p className="text-gray-500 text-sm italic col-span-full text-center">
                        {t("common.noData")}
                      </p>
                    )}
                  </div>
                </div>
                <div className="mt-6 flex justify-end">
                  <button
                    onClick={handleSaveSkills}
                    disabled={isSkillsLoading}
                    className="px-6 py-2 rounded-lg bg-gradient-to-r from-[var(--primary-color)] to-blue-600 text-white hover:from-[var(--primary-color-hover)] hover:to-blue-700 transition-all font-semibold flex items-center gap-2 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Save fontSize="small" /> {isSkillsLoading ? t("common.loading") : t("common.save")}
                  </button>
                </div>
              </div>

              {/* 6. Links */}
              <div className="bg-gradient-to-br from-[var(--card-bg)] to-[var(--bg-light)] p-7 rounded-2xl border-2 border-[var(--border-color)]/50 shadow-lg hover:shadow-xl transition-all mb-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                    <span className="text-xl">🔗</span>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--text-color)]">
                    {t("studentProfile.externalLinks")}
                  </h3>
                </div>
                <div className="space-y-5">
                  <div className="group relative">
                    <div className="flex items-center gap-3 p-1 rounded-xl bg-[var(--bg-color)]/50 border-2 border-[var(--border-color)] hover:border-gray-600/50 transition-all">
                      <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-800">
                        <GitHub className="text-gray-800 dark:text-gray-200" />
                      </div>
                      <input
                        type="url"
                        value={getLinkUrl("github")}
                        onChange={(e) => updateLink("github", e.target.value)}
                        placeholder="GitHub URL"
                        className="flex-1 p-3 bg-transparent text-[var(--text-color)] outline-none placeholder:text-[var(--text-muted)]"
                      />
                      {getLinkUrl("github") && (
                        <button
                          onClick={() => removeLink("github")}
                          className="mr-2 p-2 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 transition-all opacity-0 group-hover:opacity-100"
                          title={t("common.delete")}
                        >
                          <Delete fontSize="small" />
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="group relative">
                    <div className="flex items-center gap-3 p-1 rounded-xl bg-[var(--bg-color)]/50 border-2 border-[var(--border-color)] hover:border-blue-700/50 transition-all">
                      <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                        <LinkedIn className="text-blue-700 dark:text-blue-300" />
                      </div>
                      <input
                        type="url"
                        value={getLinkUrl("linkedin")}
                        onChange={(e) => updateLink("linkedin", e.target.value)}
                        placeholder="LinkedIn URL"
                        className="flex-1 p-3 bg-transparent text-[var(--text-color)] outline-none placeholder:text-[var(--text-muted)]"
                      />
                      {getLinkUrl("linkedin") && (
                        <button
                          onClick={() => removeLink("linkedin")}
                          className="mr-2 p-2 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 transition-all opacity-0 group-hover:opacity-100"
                          title={t("common.delete")}
                        >
                          <Delete fontSize="small" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
                <div className="mt-6 flex justify-end">
                  <button
                    onClick={handleSaveLinks}
                    disabled={isLinksLoading}
                    className="px-6 py-2 rounded-lg bg-gradient-to-r from-[var(--primary-color)] to-blue-600 text-white hover:from-[var(--primary-color-hover)] hover:to-blue-700 transition-all font-semibold flex items-center gap-2 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Save fontSize="small" /> {isLinksLoading ? t("common.loading") : t("common.save")}
                  </button>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="mt-10 pt-8 border-t-2 border-[var(--border-color)]/30 flex justify-end gap-5">
              <button
                onClick={onClose}
                className="px-6 py-3 rounded-xl border-2 border-[var(--border-color)] text-[var(--text-color)] hover:bg-[var(--bg-light)] transition-all font-semibold hover:scale-105 active:scale-95 shadow-sm hover:shadow-md"
              >
                {t("common.cancel")}
              </button>
            </div>
          </div>
        </div>
        {/* Custom Scrollbar Styles (Same as before) */}
        <style jsx>{`
          .custom-scrollbar::-webkit-scrollbar {
            width: 8px;
            height: 8px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
            background: var(--bg-light);
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
            background: var(--primary-color);
            border-radius: 10px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
            background: var(--primary-color-hover);
          }

          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }

          @keyframes slideUp {
            from {
              transform: translateY(20px);
              opacity: 0;
            }
            to {
              transform: translateY(0);
              opacity: 1;
            }
          }

          .animate-fadeIn {
            animation: fadeIn 0.3s ease-out;
          }

          .animate-slideUp {
            animation: slideUp 0.4s ease-out;
          }
        `}</style>
      </div>
    </div>
  );
};

export default EditProfileModal;
