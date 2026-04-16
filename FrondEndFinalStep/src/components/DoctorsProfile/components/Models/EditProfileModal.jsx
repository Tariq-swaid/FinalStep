import React, { useState, useEffect } from "react";
import {
  Close,
  CloudUpload,
  Save,
  LinkedIn,
  GitHub,
  School,
  Work,
  Delete,
  Link as LinkIcon,
} from "@mui/icons-material";
import useLanguage from "../../../../hooks/useLanguage";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AuthService } from "../../../../services";
import { toast } from "react-toastify";

const EditProfileModal = ({ isOpen, onClose, profileData }) => {
  const { t } = useLanguage();
  const queryClient = useQueryClient();

  // --- 1. Form State Initialization ---
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    gender: "", // Added Gender
    phoneNumber: "",
    email: "",
    bio: "",
    academicDegree: "",
    selectMajor: "",
    addressOffice: "",
    timeWork: "",
    pictureUrl: "",

    // Links
    googleScolerURL: "",
    linkedInURL: "",
    researchGateURL: "",
    githubURL: "",

    // Status
    currentStatus: {
      isAvailable: true
    },
  });

  const [updateBioData, setBioData] = useState("");
  const [pictureFile, setPictureFile] = useState(null);
  const [phoneError, setPhoneError] = useState("");

  // --- 2. useEffect to Sync Data ---
  useEffect(() => {
    if (profileData && isOpen) {
      setFormData({
        firstName: profileData.firstName || "",
        lastName: profileData.lastName || "",
        gender: profileData.gender || "", // Sync Gender from API
        phoneNumber: profileData.phoneNumber || "",
        email: profileData.email || "",
        bio: profileData.bio || "",
        academicDegree: profileData.academicDegree || "",
        selectMajor: profileData.selectMajor || "",
        addressOffice: profileData.addressOffice || "",
        timeWork: profileData.timeWork || "",
        pictureUrl: profileData.pictureUrl || "",

        googleScolerURL: profileData.googleScolerURL || "",
        linkedInURL: profileData.linkedInURL || "",
        researchGateURL: profileData.researchGateURL || "",
        githubURL: profileData.githubURL || "",

        currentStatus: {
          isAvailable: profileData?.isAvailable
        },
      });
      setBioData(profileData.bio || "");
      setPhoneError("");
      setPictureFile(null);
    }
  }, [profileData, isOpen]);

  // --- 3. React Query Mutations ---
  const refreshProfileData = () => {
    console.log("🔄 Refreshing supervisor profile data...");
    console.log("profileData?.supervisorId:", profileData?.supervisorId);
    queryClient.invalidateQueries({ queryKey: ["supervisorProfile", profileData?.supervisorId] });
  };

  const { mutate: updateProfilePicture, isPending: isPhotoLoading } = useMutation({
    mutationKey: ["updateProfilePicture"],
    mutationFn: ({ file, url }) => AuthService.UpdateAccountPicture(file, url),
    onSuccess: () => {
      refreshProfileData();
      toast.success(t("common.success"));
    },
    onError: () => toast.error(t("editProfile.errorPicture")),
  });

  const { mutate: updateBioMutation, isPending: isBioLoading } = useMutation({
    mutationKey: ["updateBioData"],
    mutationFn: (data) => AuthService.UpdateAccountBio(data),
    onSuccess: () => {
      refreshProfileData();
      toast.success(t("common.success"));
    },
  });

  const { mutate: UpdateAccountBase, isPending: isBasicLoading } = useMutation({
    mutationKey: ["UpdateAccountBase"],
    mutationFn: (data) => AuthService.UpdateAccountBase(data),
    onSuccess: () => {
      refreshProfileData();
      toast.success(t("common.success"));
    },
  });

  const { mutate: updateLinks, isPending: isLinksLoading } = useMutation({
    mutationKey: ["EditDoctorLinks"],
    mutationFn: (data) => AuthService.EditSupervisorLinks(data),
    onSuccess: () => {
      refreshProfileData();
      toast.success(t("common.success"));
    },
  });
  const { mutate: updateAcademicInfo, isPending: isAcademicLoading } = useMutation({
    mutationKey: ["UpdateSupervisorAcademicInfo"],
    mutationFn: (data) => AuthService.UpdateSupervisorAcademicInfo(data),
    onSuccess: () => {
      refreshProfileData();
      toast.success(t("common.success"));
    },
    onError: () => toast.error(t("editProfile.errorAcademicInfo")),
  });

  const { mutate: ActivateUser, isPending: isActivateLoading } = useMutation({
    mutationKey: ["ActivateUser"],
    mutationFn: (data) => AuthService.ActivateUser(data),
    onSuccess: () => {
      refreshProfileData();
      toast.success(t("common.success"));
    },
    onError: () => toast.error(t("editProfile.errorActivateUser")),
  });

  // --- 4. Validation & Handlers ---
  const validateJordanianPhone = (phone) => {
    if (!phone) return true;
    const cleanPhone = phone.replace(/[\s\-()]/g, "");
    const patterns = [/^(?:\+962|00962|0)7[789]\d{7}$/];
    return patterns.some((pattern) => pattern.test(cleanPhone));
  };

  const handleInputChange = (field, value) => {
    if (field === "phoneNumber") {
      setPhoneError(
        value && !validateJordanianPhone(value)
          ? t("editProfile.invalidPhone")
          : ""
      );
    }
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleStatusChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      currentStatus: {
        ...prev.currentStatus,
        [field]: value,
      },
    }));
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

  // Function to remove a specific link
  const handleRemoveLink = (linkField) => {
    setFormData((prev) => ({
      ...prev,
      [linkField]: "",
    }));
  };

  // --- Individual Save Handlers ---
  const handleSavePhoto = () => {
    if (pictureFile) {
      updateProfilePicture({ file: pictureFile, url: formData.pictureUrl });
    }
  };

  const handleSaveBasicInfo = () => {
    if (formData.phoneNumber && !validateJordanianPhone(formData.phoneNumber)) {
      toast.error(t("editProfile.invalidPhone"));
      return;
    }
    UpdateAccountBase({
      firstName: formData.firstName,
      lastName: formData.lastName,
      phoneNumber: formData.phoneNumber,
      selectMajor: formData.selectMajor,
      gender: formData.gender,
    });
  };

  const handleSaveBio = () => {
    if (updateBioData !== profileData.bio) {
      updateBioMutation({ bio: updateBioData });
    }
  };

  const handleSaveLinks = () => {
    updateLinks({
      googleScolerURL: formData.googleScolerURL,
      linkedInURL: formData.linkedInURL,
      researchGateURL: formData.researchGateURL,
      githubURL: formData.githubURL,
    });
  };

  const handleSaveAcademicInfo = () => {
    updateAcademicInfo({
      academicDegree: formData.academicDegree,
      addressOffice: formData.addressOffice,
      timeWork: formData.timeWork,
    });
  };

  const handleSaveStatus = () => {
    ActivateUser(formData.currentStatus.isAvailable);
  };

  const getInitials = (fName, lName) => {
    return `${fName?.charAt(0) || ""}${lName?.charAt(0) || ""}`.toUpperCase();
  };

  const academicRanks = [
    { value: "", label: t("editProfile.selectRank") },
    { value: "Professor", label: "Professor" },
    { value: "Associate Professor", label: "Associate Professor" },
    { value: "Assistant Professor", label: "Assistant Professor" },
    { value: "Lecturer", label: "Lecturer" },
  ];

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md z-[5000] animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative rounded-3xl shadow-2xl w-full max-w-5xl max-h-[92vh] overflow-hidden bg-gradient-to-br from-[var(--modal-bg)] to-[var(--card-bg)] border-2 border-[var(--border-color)]/50 animate-slideUp"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-[var(--primary-color)]/5 rounded-full blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl -z-10"></div>

        {/* Scrollable Content */}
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
                    {t("editProfile.editProfileDoctor")}
                  </h2>
                  <p className="text-sm text-[var(--text-muted)] flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                    {t("editProfile.updateAcademicInfo")}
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
              {/* Photo Section */}
              <div className="text-center bg-gradient-to-br from-[var(--card-bg)] to-[var(--bg-light)] p-8 rounded-2xl border-2 border-[var(--border-color)]/50 shadow-lg hover:shadow-xl transition-shadow mb-6">
                <div className="relative inline-block group">
                  {formData.pictureUrl ? (
                    <div className="relative">
                      <img
                        src={formData.pictureUrl}
                        alt="Profile"
                        className="w-32 h-32 rounded-full border-4 border-[var(--primary-color)] object-cover shadow-2xl ring-4 ring-[var(--primary-color)]/20 group-hover:scale-105 transition-transform"
                      />
                      <div className="absolute inset-0 rounded-full bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                    </div>
                  ) : (
                    <div className="w-32 h-32 rounded-full border-4 border-[var(--primary-color)] bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center text-3xl font-bold text-gray-600 dark:text-gray-300 shadow-2xl ring-4 ring-[var(--primary-color)]/20">
                      {getInitials(formData.firstName, formData.lastName)}
                    </div>
                  )}
                  <label className="absolute bottom-0 right-0 bg-gradient-to-r from-[var(--primary-color)] to-blue-600 text-white p-3 rounded-full cursor-pointer hover:scale-110 shadow-xl transition-all hover:shadow-2xl">
                    <CloudUpload fontSize="small" />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                <p className="mt-6 text-sm text-[var(--text-muted)]">
                  {t("editProfile.uploadPhoto") ||
                    "Click the icon to upload a new photo"}
                </p>
                <button
                  onClick={handleSavePhoto}
                  disabled={isPhotoLoading}
                  className="mt-6 px-4 py-2 rounded-lg bg-gradient-to-r from-[var(--primary-color)] to-blue-600 text-white hover:from-[var(--primary-color-hover)] hover:to-blue-700 transition-all font-semibold flex items-center gap-2 shadow-lg hover:shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed mx-auto"
                >
                  <Save fontSize="small" />
                  {t("common.save")}
                </button>
              </div>

              {/* Basic Info Grid */}
              <div className="bg-gradient-to-br from-[var(--card-bg)] to-[var(--bg-light)] p-7 rounded-2xl border-2 border-[var(--border-color)]/50 shadow-lg hover:shadow-xl transition-all mb-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center">
                    <span className="text-xl">👤</span>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--text-color)]">
                    {t("editProfile.basicInfo")}
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block text-sm font-semibold mb-3 text-[var(--text-color)] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary-color)]"></span>
                      {t("editProfile.firstName")}
                    </label>
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) =>
                        handleInputChange("firstName", e.target.value)
                      }
                      className="w-full p-3 rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-color)] text-[var(--text-color)] focus:ring-2 focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] outline-none transition-all hover:border-[var(--primary-color)]/50"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-semibold mb-2 text-[var(--text-color)] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary-color)]"></span>
                      {t("editProfile.lastName")}
                    </label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) =>
                        handleInputChange("lastName", e.target.value)
                      }
                      className="w-full p-3 rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-color)] text-[var(--text-color)] focus:ring-2 focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] outline-none transition-all hover:border-[var(--primary-color)]/50"
                    />
                  </div>

                  {/* --- NEW GENDER FIELD (Read Only) --- */}
                  <div className="group">
                    <label className="block text-sm font-semibold mb-2 text-[var(--text-color)] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                      {t("profile.gender") || "Gender"}
                    </label>
                    <input
                      type="text"
                      value={formData.gender}
                      disabled
                      className="w-full p-3 rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-muted)] text-[var(--text-muted)] cursor-not-allowed opacity-60"
                    />
                  </div>
                  {/* ------------------------------------ */}

                  <div className="group">
                    <label className="block text-sm font-semibold mb-2 text-[var(--text-color)] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary-color)]"></span>
                      {t("editProfile.phoneNumber")}
                    </label>
                    <input
                      type="tel"
                      value={formData.phoneNumber}
                      onChange={(e) =>
                        handleInputChange("phoneNumber", e.target.value)
                      }
                      className={`w-full p-3 rounded-xl border-2 ${phoneError
                        ? "border-red-500 ring-2 ring-red-200"
                        : "border-[var(--border-color)]"
                        } bg-[var(--bg-color)] text-[var(--text-color)] focus:ring-2 focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] outline-none transition-all hover:border-[var(--primary-color)]/50`}
                    />
                    {phoneError && (
                      <span className="text-xs text-red-500 mt-1.5 flex items-center gap-1">
                        <span className="w-1 h-1 rounded-full bg-red-500"></span>
                        {phoneError}
                      </span>
                    )}
                  </div>
                  <div className="group">
                    <label className="block text-sm font-semibold mb-2 text-[var(--text-color)] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-gray-400"></span>
                      {t("common.email")}
                    </label>
                    <input
                      type="email"
                      value={formData.email}
                      disabled
                      className="w-full p-3 rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-muted)] text-[var(--text-muted)] cursor-not-allowed opacity-60"
                    />
                  </div>
                </div>                <button
                  onClick={handleSaveBasicInfo}
                  disabled={isBasicLoading}
                  className="mt-6 px-4 py-2 rounded-lg bg-gradient-to-r from-[var(--primary-color)] to-blue-600 text-white hover:from-[var(--primary-color-hover)] hover:to-blue-700 transition-all font-semibold flex items-center gap-2 shadow-lg hover:shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save fontSize="small" />
                  {t("common.save")}
                </button>              </div>

              {/* Academic Info */}
              <div className="bg-gradient-to-br from-[var(--card-bg)] to-[var(--bg-light)] p-7 rounded-2xl border-2 border-[var(--border-color)]/50 shadow-lg hover:shadow-xl transition-all mb-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 flex items-center justify-center">
                    <span className="text-xl">🎓</span>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--text-color)]">
                    {t("editProfile.academicInfo")}
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block text-sm font-semibold mb-3 text-[var(--text-color)] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary-color)]"></span>
                      {t("editProfile.academicRank")}
                    </label>
                    <select
                      value={formData.academicDegree}
                      onChange={(e) =>
                        handleInputChange("academicDegree", e.target.value)
                      }
                      className="w-full p-3 rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-color)] text-[var(--text-color)] focus:ring-2 focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] outline-none transition-all hover:border-[var(--primary-color)]/50 cursor-pointer"
                    >
                      {academicRanks.map((rank) => (
                        <option key={rank.value} value={rank.value}>
                          {rank.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="group">
                    <label className="block text-sm font-semibold mb-2 text-[var(--text-color)] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary-color)]"></span>
                      {t("editProfile.specialization")}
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
                  <div className="group">
                    <label className="block text-sm font-semibold mb-2 text-[var(--text-color)] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary-color)]"></span>
                      {t("editProfile.officeLocation")}
                    </label>
                    <input
                      type="text"
                      value={formData.addressOffice}
                      onChange={(e) =>
                        handleInputChange("addressOffice", e.target.value)
                      }
                      className="w-full p-3 rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-color)] text-[var(--text-color)] focus:ring-2 focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] outline-none transition-all hover:border-[var(--primary-color)]/50"
                    />
                  </div>
                  <div className="group">
                    <label className="block text-sm font-semibold mb-2 text-[var(--text-color)] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary-color)]"></span>
                      {t("editProfile.officeHours")}
                    </label>
                    <input
                      type="text"
                      value={formData.timeWork}
                      onChange={(e) =>
                        handleInputChange("timeWork", e.target.value)
                      }
                      className="w-full p-3 rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-color)] text-[var(--text-color)] focus:ring-2 focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] outline-none transition-all hover:border-[var(--primary-color)]/50"
                    />
                  </div>
                </div>
                <button
                  onClick={handleSaveAcademicInfo}
                  disabled={isAcademicLoading}
                  className="mt-6 px-4 py-2 rounded-lg bg-gradient-to-r from-[var(--primary-color)] to-blue-600 text-white hover:from-[var(--primary-color-hover)] hover:to-blue-700 transition-all font-semibold flex items-center gap-2 shadow-lg hover:shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save fontSize="small" />
                  {t("common.save")}

                </button>

              </div>

              {/* Bio */}
              <div className="bg-gradient-to-br from-[var(--card-bg)] to-[var(--bg-light)] p-7 rounded-2xl border-2 border-[var(--border-color)]/50 shadow-lg hover:shadow-xl transition-all mb-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center">
                    <span className="text-xl">📝</span>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--text-color)]">
                    {t("editProfile.bio")}
                  </h3>
                </div>
                <textarea
                  value={updateBioData}
                  onChange={(e) => setBioData(e.target.value)}
                  rows="5"
                  className="w-full p-4 rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-color)] text-[var(--text-color)] focus:ring-2 focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] outline-none resize-none transition-all hover:border-[var(--primary-color)]/50 custom-scrollbar"
                  placeholder={t("editProfile.bioPlaceholder")}
                />
                <button
                  onClick={handleSaveBio}
                  disabled={isBioLoading}
                  className="mt-6 px-4 py-2 rounded-lg bg-gradient-to-r from-[var(--primary-color)] to-blue-600 text-white hover:from-[var(--primary-color-hover)] hover:to-blue-700 transition-all font-semibold flex items-center gap-2 shadow-lg hover:shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save fontSize="small" />
                  {t("common.save")}
                </button>
              </div>

              {/* Links */}
              <div className="bg-gradient-to-br from-[var(--card-bg)] to-[var(--bg-light)] p-7 rounded-2xl border-2 border-[var(--border-color)]/50 shadow-lg hover:shadow-xl transition-all mb-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center">
                    <LinkIcon className="text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <h3 className="text-xl font-bold text-[var(--text-color)]">
                    {t("editProfile.researchLinks")}
                  </h3>
                </div>
                <div className="space-y-5">
                  {/* Google Scholar */}
                  <div className="group relative">
                    <div className="flex items-center gap-3 p-1 rounded-xl bg-[var(--bg-color)]/50 border-2 border-[var(--border-color)] hover:border-green-500/50 transition-all">
                      <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-green-50 dark:bg-green-900/20">
                        <School className="text-green-600 dark:text-green-400" />
                      </div>
                      <input
                        type="url"
                        placeholder="Google Scholar URL"
                        value={formData.googleScolerURL}
                        onChange={(e) =>
                          handleInputChange("googleScolerURL", e.target.value)
                        }
                        className="flex-1 p-3 bg-transparent text-[var(--text-color)] outline-none placeholder:text-[var(--text-muted)]"
                      />
                      {formData.googleScolerURL && (
                        <button
                          onClick={() => handleRemoveLink("googleScolerURL")}
                          className="mr-2 p-2 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 transition-all opacity-0 group-hover:opacity-100"
                          title="Remove link"
                        >
                          <Delete fontSize="small" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* ResearchGate */}
                  <div className="group relative">
                    <div className="flex items-center gap-3 p-1 rounded-xl bg-[var(--bg-color)]/50 border-2 border-[var(--border-color)] hover:border-blue-500/50 transition-all">
                      <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-blue-50 dark:bg-blue-900/20">
                        <Work className="text-blue-600 dark:text-blue-400" />
                      </div>
                      <input
                        type="url"
                        placeholder="ResearchGate URL"
                        value={formData.researchGateURL}
                        onChange={(e) =>
                          handleInputChange("researchGateURL", e.target.value)
                        }
                        className="flex-1 p-3 bg-transparent text-[var(--text-color)] outline-none placeholder:text-[var(--text-muted)]"
                      />
                      {formData.researchGateURL && (
                        <button
                          onClick={() => handleRemoveLink("researchGateURL")}
                          className="mr-2 p-2 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 transition-all opacity-0 group-hover:opacity-100"
                          title="Remove link"
                        >
                          <Delete fontSize="small" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* LinkedIn */}
                  <div className="group relative">
                    <div className="flex items-center gap-3 p-1 rounded-xl bg-[var(--bg-color)]/50 border-2 border-[var(--border-color)] hover:border-blue-700/50 transition-all">
                      <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                        <LinkedIn className="text-blue-700 dark:text-blue-300" />
                      </div>
                      <input
                        type="url"
                        placeholder="LinkedIn URL"
                        value={formData.linkedInURL}
                        onChange={(e) =>
                          handleInputChange("linkedInURL", e.target.value)
                        }
                        className="flex-1 p-3 bg-transparent text-[var(--text-color)] outline-none placeholder:text-[var(--text-muted)]"
                      />
                      {formData.linkedInURL && (
                        <button
                          onClick={() => handleRemoveLink("linkedInURL")}
                          className="mr-2 p-2 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 transition-all opacity-0 group-hover:opacity-100"
                          title="Remove link"
                        >
                          <Delete fontSize="small" />
                        </button>
                      )}
                    </div>
                  </div>

                  {/* GitHub */}
                  <div className="group relative">
                    <div className="flex items-center gap-3 p-1 rounded-xl bg-[var(--bg-color)]/50 border-2 border-[var(--border-color)] hover:border-gray-600/50 transition-all">
                      <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gray-100 dark:bg-gray-800">
                        <GitHub className="text-gray-800 dark:text-gray-200" />
                      </div>
                      <input
                        type="url"
                        placeholder="GitHub URL"
                        value={formData.githubURL}
                        onChange={(e) =>
                          handleInputChange("githubURL", e.target.value)
                        }
                        className="flex-1 p-3 bg-transparent text-[var(--text-color)] outline-none placeholder:text-[var(--text-muted)]"
                      />
                      {formData.githubURL && (
                        <button
                          onClick={() => handleRemoveLink("githubURL")}
                          className="mr-2 p-2 rounded-lg bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/40 transition-all opacity-0 group-hover:opacity-100"
                          title="Remove link"
                        >
                          <Delete fontSize="small" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
                <button
                  onClick={handleSaveLinks}
                  disabled={isLinksLoading}
                  className="mt-6 px-4 py-2 rounded-lg bg-gradient-to-r from-[var(--primary-color)] to-blue-600 text-white hover:from-[var(--primary-color-hover)] hover:to-blue-700 transition-all font-semibold flex items-center gap-2 shadow-lg hover:shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save fontSize="small" />
                  {t("common.save")}
                </button>
              </div>

              {/* Status */}
              <div className="bg-gradient-to-br from-[var(--card-bg)] to-[var(--bg-light)] p-7 rounded-2xl border-2 border-[var(--border-color)]/50 shadow-lg hover:shadow-xl transition-all mb-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center">
                    <span className="text-xl">⚡</span>
                  </div>
                  <h3 className="text-xl font-bold text-[var(--text-color)]">
                    {t("editProfile.supervisionStatus")}
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="group">
                    <label className="block text-sm font-semibold mb-3 text-[var(--text-color)] flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--primary-color)]"></span>
                      {t("editProfile.availabilityForSupervision")}
                    </label>
                    <select
                      value={formData.currentStatus.isAvailable}
                      onChange={(e) =>
                        handleStatusChange("isAvailable", e.target.value)
                      }
                      className="w-full p-3 rounded-xl border-2 border-[var(--border-color)] bg-[var(--bg-color)] text-[var(--text-color)] focus:ring-2 focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] outline-none transition-all hover:border-[var(--primary-color)]/50 cursor-pointer"
                    >
                      <option value={true}>
                        {t("editProfile.availableForSupervision")}
                      </option>
                      <option value={false}>
                        {t("editProfile.notAvailableForSupervision")}
                      </option>
                    </select>
                  </div>
                </div>
                <button
                  onClick={handleSaveStatus}
                  disabled={isActivateLoading}
                  className="mt-6 px-4 py-2 rounded-lg bg-gradient-to-r from-[var(--primary-color)] to-blue-600 text-white hover:from-[var(--primary-color-hover)] hover:to-blue-700 transition-all font-semibold flex items-center gap-2 shadow-lg hover:shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Save fontSize="small" />
                  {t("common.save")}
                </button>
              </div>
            </div>

            {/* Footer Actions */}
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

        {/* Custom Scrollbar Styles */}
        <style jsx>
          {`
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
          `}
        </style>
      </div>
    </div>
  );
};

export default EditProfileModal;
