import React, { useState, useEffect } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { ProjectService, TechnologyService } from "./../../services";
import useLanguage from "../../hooks/useLanguage";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import Button from "@mui/material/Button";
import TechnologyTags from "./TechnologyTags";

function UpdateProject({ projectId, handleClose }) {
  const { t } = useLanguage();
  const queryClient = useQueryClient();

  // Form state
  const [formData, setFormData] = useState({
    Title: "",
    ShortDescription: "",
    LongDescription: "",
    NumberOfUsers: "",
    TechnologyIds: [],
    graduationYear: "",
    graduationSemester: "",
  });

  const [errors, setErrors] = useState({});

  // Load project data
  const { data: projectData, isLoading } = useQuery({
    queryKey: ["Project", projectId],
    queryFn: () => ProjectService.GetProjectById(projectId),
    enabled: !!projectId,
  });

  // Fetch technologies
  const { data: Technologies = [] } = useQuery({
    queryKey: ["Technology"],
    queryFn: () => TechnologyService.GetTechnology(),
    select: (data) => data.technologies || [],
  });

  // Populate form with existing project data
  useEffect(() => {
    if (projectData) {
      let graduationYear = "";
      let graduationSemester = "";

      const gradDate = projectData.graduationDate || projectData.GraduationDate;
      if (gradDate) {
        const date = new Date(gradDate);
        graduationYear = date.getFullYear().toString();
        const month = date.getMonth();
        graduationSemester = month === 0 ? "1" : "2";
      }

      setFormData({
        Title: projectData.title || projectData.Title || "",
        ShortDescription: projectData.shortDescription || projectData.ShortDescription || "",
        LongDescription: projectData.longDescription || projectData.LongDescription || "",
        NumberOfUsers: projectData.numberOfUsers || projectData.NumberOfUsers || "",
        TechnologyIds: [],
        graduationYear: graduationYear,
        graduationSemester: graduationSemester,
        Picture: null,
      });
    }
  }, [projectData]);

  // Update project mutation
  const updateMutation = useMutation({
    mutationFn: async () => {
      const month = formData.graduationSemester === "1" ? 0 : 5;
      const monthStr = String(month + 1).padStart(2, "0");
      const graduationDateOnly = `${formData.graduationYear}-${monthStr}-01`;

      return ProjectService.UpdateProject(projectId, {
        Title: formData.Title,
        ShortDescription: formData.ShortDescription,
        LongDescription: formData.LongDescription,
        NumberOfUsers: parseInt(formData.NumberOfUsers),
        TechnologyIds: formData.TechnologyIds,
        GraduationDate: graduationDateOnly,
      });
    }, onSuccess: () => {
      // Invalidate project queries
      queryClient.invalidateQueries({ queryKey: ["Project", projectId] });
      queryClient.invalidateQueries({ queryKey: ["projects"] });

      handleClose();
    },
    onError: (error) => {
      toast.error(error?.message || t("messages.errorUpdatingProject") || "Failed to update project");
    },
  });

  // Validation
  const validateForm = () => {
    const newErrors = {};

    if (!formData.Title.trim()) {
      newErrors.Title = t("forms.required") || "Title is required";
    }
    if (!formData.ShortDescription.trim()) {
      newErrors.ShortDescription = t("forms.required") || "Description is required";
    }
    if (!formData.LongDescription.trim()) {
      newErrors.LongDescription = t("forms.required") || "Details are required";
    }
    if (!formData.NumberOfUsers) {
      newErrors.NumberOfUsers = t("forms.required") || "Team size is required";
    }
    if (formData.TechnologyIds?.length === 0) {
      newErrors.TechnologyIds = t("forms.required") || "Select at least one technology";
    }
    if (!formData.graduationYear) {
      newErrors.graduationYear = t("forms.required") || "Graduation year is required";
    }
    if (!formData.graduationSemester) {
      newErrors.graduationSemester = t("forms.required") || "Graduation semester is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Event handlers
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleTechnologyChange = (event) => {
    const selectedIds = Array.isArray(event.target.value)
      ? event.target.value.map(Number)
      : [Number(event.target.value)];

    setFormData((prev) => ({
      ...prev,
      TechnologyIds: selectedIds,
    }));
    if (errors.TechnologyIds) {
      setErrors((prev) => ({ ...prev, TechnologyIds: "" }));
    }
  };

  const handleRemoveTechnology = (id) => {
    const updatedIds = formData.TechnologyIds.filter((techId) => techId !== id);
    setFormData((prev) => ({
      ...prev,
      TechnologyIds: updatedIds,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    if (!validateForm()) return;

    await updateMutation.mutateAsync();
  };

  if (isLoading)
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div
          className="rounded-2xl shadow-2xl w-full max-w-2xl p-6 text-center"
          style={{ backgroundColor: "var(--bg-color)", color: "var(--text-color)" }}
        >
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[var(--primary-color)] mb-4"></div>
          <p>{t('messages.loadingProjectData') || 'Loading project data...'}</p>
        </div>
      </div>
    );

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div
        className="rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        style={{ backgroundColor: "var(--bg-color)", color: "var(--text-color)" }}
      >
        {/* Header */}
        <div
          className="sticky top-0 border-b px-6 py-4 flex items-center justify-between"
          style={{
            backgroundColor: "var(--bg-color)",
            borderColor: "var(--border-color)"
          }}
        >
          <h2 className="text-2xl font-bold">
            {t("projects.updateProject") || "Update Project"}
          </h2>
          <button
            onClick={handleClose}
            className="text-2xl transition-colors hover:opacity-70"
            style={{ color: "var(--text-color-secondary)" }}
            aria-label={t("common.close") || "Close"}
          >
            ×
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Title */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              {t("projects.projectTitle") || "Project Title"}
              <span style={{ color: "var(--danger-color)" }}>*</span>
            </label>
            <input
              type="text"
              name="Title"
              value={formData.Title}
              onChange={handleInputChange}
              placeholder={t("projects.enterProjectTitle") || "Enter project title"}
              maxLength={300}
              className={`w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:ring-2 transition-all ${errors.Title
                ? ""
                : ""
                }`}
              style={{
                backgroundColor: "var(--bg-light)",
                color: "var(--text-color)",
                borderColor: errors.Title ? "var(--danger-color)" : "var(--border-color)",
                "--tw-ring-color": errors.Title ? "rgba(239, 68, 68, 0.2)" : "var(--primary-color--overlay)"
              }}
            />
            {errors.Title && <p style={{ color: "var(--danger-color)" }} className="text-sm mt-1">{errors.Title}</p>}
            <p style={{ color: "var(--text-color-secondary)" }} className="text-xs mt-1">
              {formData.Title.length}/300
            </p>
          </div>

          {/* Short Description */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              {t("projects.shortDescription") || "Short Description"}
              <span style={{ color: "var(--danger-color)" }}>*</span>
            </label>
            <textarea
              name="ShortDescription"
              value={formData.ShortDescription}
              onChange={handleInputChange}
              placeholder={t("projects.enterProjectDescription") || "Brief project overview"}
              maxLength={200}
              rows={3}
              className="w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:ring-2 transition-all resize-none"
              style={{
                backgroundColor: "var(--bg-light)",
                color: "var(--text-color)",
                borderColor: errors.ShortDescription ? "var(--danger-color)" : "var(--border-color)",
                "--tw-ring-color": errors.ShortDescription ? "rgba(239, 68, 68, 0.2)" : "var(--primary-color--overlay)"
              }}
            />
            {errors.ShortDescription && (
              <p style={{ color: "var(--danger-color)" }} className="text-sm mt-1">{errors.ShortDescription}</p>
            )}
            <p style={{ color: "var(--text-color-secondary)" }} className="text-xs mt-1">
              {formData.ShortDescription.length}/200
            </p>
          </div>

          {/* Long Description */}
          <div>
            <label className="block text-sm font-semibold mb-2">
              {t("projects.projectFullDetails") || "Full Project Details"}
              <span style={{ color: "var(--danger-color)" }}>*</span>
            </label>
            <textarea
              name="LongDescription"
              value={formData.LongDescription}
              onChange={handleInputChange}
              placeholder={t("projects.enterProjectDetails") || "Detailed project description"}
              maxLength={500}
              rows={4}
              className="w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:ring-2 transition-all resize-none"
              style={{
                backgroundColor: "var(--bg-light)",
                color: "var(--text-color)",
                borderColor: errors.LongDescription ? "var(--danger-color)" : "var(--border-color)",
                "--tw-ring-color": errors.LongDescription ? "rgba(239, 68, 68, 0.2)" : "var(--primary-color--overlay)"
              }}
            />
            {errors.LongDescription && (
              <p style={{ color: "var(--danger-color)" }} className="text-sm mt-1">{errors.LongDescription}</p>
            )}
            <p style={{ color: "var(--text-color-secondary)" }} className="text-xs mt-1">
              {formData.LongDescription.length}/500
            </p>
          </div>

          {/* Team Size & Technologies */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Team Size */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                {t("projects.requiredTeamSize") || "Team Size"}
                <span style={{ color: "var(--danger-color)" }}>*</span>
              </label>
              <Select
                name="NumberOfUsers"
                value={formData.NumberOfUsers}
                onChange={handleInputChange}
                sx={{
                  width: "100%",
                  borderRadius: "0.5rem",
                  color: "var(--text-color)",
                  backgroundColor: "var(--bg-light)",
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: errors.NumberOfUsers ? "var(--danger-color)" : "var(--border-color)",
                      borderWidth: "2px",
                    },
                    "&:hover fieldset": {
                      borderColor: errors.NumberOfUsers ? "var(--danger-color)" : "var(--primary-color)",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: errors.NumberOfUsers ? "var(--danger-color)" : "var(--primary-color)",
                    },
                  },
                  "& .MuiOutlinedInput-input": {
                    padding: "8px 12px",
                  },
                }}
              >
                <MenuItem value="">
                  {t("projects.selectTeamSize") || "Select team size"}
                </MenuItem>
                <MenuItem value="1">{t("projects.1Person") || "1 Person"}</MenuItem>
                <MenuItem value="2">{t("projects.2People") || "2 People"}</MenuItem>
                <MenuItem value="3">{t("projects.3People") || "3 People"}</MenuItem>
                <MenuItem value="4">{t("projects.4People") || "4 People"}</MenuItem>
                <MenuItem value="5">{t("projects.5People") || "5 People"}</MenuItem>
              </Select>
              {errors.NumberOfUsers && (
                <p style={{ color: "var(--danger-color)" }} className="text-sm mt-1">{errors.NumberOfUsers}</p>
              )}
            </div>

            {/* Technologies */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                {t("projects.technologies") || "Technologies"}
                <span style={{ color: "var(--danger-color)" }}>*</span>
              </label>
              <Select
                multiple
                name="TechnologyIds"
                value={formData.TechnologyIds}
                onChange={handleTechnologyChange}
                sx={{
                  width: "100%",
                  borderRadius: "0.5rem",
                  color: "var(--text-color)",
                  backgroundColor: "var(--bg-light)",
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: errors.TechnologyIds ? "var(--danger-color)" : "var(--border-color)",
                      borderWidth: "2px",
                    },
                    "&:hover fieldset": {
                      borderColor: errors.TechnologyIds ? "var(--danger-color)" : "var(--primary-color)",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: errors.TechnologyIds ? "var(--danger-color)" : "var(--primary-color)",
                    },
                  },
                  "& .MuiOutlinedInput-input": {
                    padding: "8px 12px",
                  },
                }}
              >
                {Technologies.map((tech) => (
                  <MenuItem key={tech.id} value={tech.id}>
                    {tech.technologyName || tech.TechnologyName}
                  </MenuItem>
                ))}
              </Select>
              <TechnologyTags
                selectedIds={formData.TechnologyIds}
                technologies={Technologies}
                onRemove={handleRemoveTechnology}
              />
              {errors.TechnologyIds && (
                <p style={{ color: "var(--danger-color)" }} className="text-sm mt-1">{errors.TechnologyIds}</p>
              )}
            </div>
          </div>

          {/* Graduation Date - Year and Semester */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Graduation Year */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                {t("auth.graduationYear") || "Graduation Year"}
                <span style={{ color: "var(--danger-color)" }}>*</span>
              </label>
              <input
                type="number"
                name="graduationYear"
                value={formData.graduationYear}
                onChange={handleInputChange}
                min="2025"
                max="2100"
                placeholder={t("auth.graduationYearExample") || "2025"}
                className="w-full px-4 py-2 border-2 rounded-lg focus:outline-none focus:ring-2 transition-all"
                style={{
                  backgroundColor: "var(--bg-light)",
                  color: "var(--text-color)",
                  borderColor: errors.graduationYear ? "var(--danger-color)" : "var(--border-color)",
                  "--tw-ring-color": errors.graduationYear ? "rgba(239, 68, 68, 0.2)" : "var(--primary-color--overlay)"
                }}
              />
              {errors.graduationYear && (
                <p style={{ color: "var(--danger-color)" }} className="text-sm mt-1">{errors.graduationYear}</p>
              )}
            </div>

            {/* Graduation Semester */}
            <div>
              <label className="block text-sm font-semibold mb-2">
                {t("auth.graduationSemester") || "Semester"}
                <span style={{ color: "var(--danger-color)" }}>*</span>
              </label>
              <Select
                name="graduationSemester"
                value={formData.graduationSemester}
                onChange={handleInputChange}
                sx={{
                  width: "100%",
                  borderRadius: "0.5rem",
                  color: "var(--text-color)",
                  backgroundColor: "var(--bg-light)",
                  "& .MuiOutlinedInput-root": {
                    "& fieldset": {
                      borderColor: errors.graduationSemester ? "var(--danger-color)" : "var(--border-color)",
                      borderWidth: "2px",
                    },
                    "&:hover fieldset": {
                      borderColor: errors.graduationSemester ? "var(--danger-color)" : "var(--primary-color)",
                    },
                    "&.Mui-focused fieldset": {
                      borderColor: errors.graduationSemester ? "var(--danger-color)" : "var(--primary-color)",
                    },
                  },
                  "& .MuiOutlinedInput-input": {
                    padding: "8px 12px",
                  },
                }}
              >
                <MenuItem value="">
                  {t("auth.selectSemester") || "Select semester"}
                </MenuItem>
                <MenuItem value="1">
                  {t("auth.firstSemester") || "First Semester (February)"}
                </MenuItem>
                <MenuItem value="2">
                  {t("auth.secondSemester") || "Second Semester (June)"}
                </MenuItem>
              </Select>
              {errors.graduationSemester && (
                <p style={{ color: "var(--danger-color)" }} className="text-sm mt-1">{errors.graduationSemester}</p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-3 pt-4">
            <Button
              type="submit"
              disabled={updateMutation.isPending}
              sx={{
                flex: 1,
                padding: "10px 20px",
                textTransform: "none",
                fontSize: "1rem",
                fontWeight: 600,
                borderRadius: "0.5rem",
                backgroundColor: "var(--btn-primary-bg)",
                color: "var(--btn-primary-text)",
                border: "none",
                cursor: "pointer",
                transition: "all 0.3s ease",
                "&:hover:not(:disabled)": {
                  backgroundColor: "var(--btn-primary-hover)",
                  transform: "translateY(-2px)",
                  boxShadow: "0 4px 12px var(--shadow-color)",
                },
                "&:active:not(:disabled)": {
                  transform: "translateY(0)",
                },
                "&:disabled": {
                  opacity: 0.6,
                  cursor: "not-allowed",
                },
              }}
            >
              {updateMutation.isPending
                ? `${t("buttons.saving") || "Saving"}...`
                : t("buttons.saveChanges") || "Save Changes"}
            </Button>

            <Button
              type="button"
              onClick={handleClose}
              disabled={updateMutation.isPending}
              sx={{
                padding: "10px 20px",
                textTransform: "none",
                fontSize: "1rem",
                fontWeight: 600,
                borderRadius: "0.5rem",
                border: "2px solid var(--border-color)",
                backgroundColor: "transparent",
                color: "var(--text-color-secondary)",
                cursor: "pointer",
                transition: "all 0.3s ease",
                "&:hover:not(:disabled)": {
                  borderColor: "var(--primary-color)",
                  color: "var(--primary-color)",
                },
                "&:disabled": {
                  opacity: 0.6,
                  cursor: "not-allowed",
                },
              }}
            >
              {t("buttons.cancel") || "Cancel"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UpdateProject;
