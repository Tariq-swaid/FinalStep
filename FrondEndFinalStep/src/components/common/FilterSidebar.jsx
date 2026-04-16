import React, { useState, useMemo } from "react";
import { Close, Tune } from "@mui/icons-material";
import { useLanguage } from "../../hooks/useLanguage";
import { useQuery } from "@tanstack/react-query";
import { SupervisorService } from "../../services/Supervisor.service";
import { TechnologyService } from "../../services/Technology.service";
import FilterSection from "./FilterSection";

const FilterSidebar = ({ filters, handlers, isMobile = false }) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const { t, isRTL } = useLanguage();

  // Fetch supervisors for multi-select
  const { data: supervisorsData } = useQuery({
    queryKey: ["supervisors"],
    queryFn: () => SupervisorService.GetAll(),
    staleTime: 10 * 60 * 1000,
  });

  const supervisors = useMemo(
    () => supervisorsData?.items || [],
    [supervisorsData]
  );

  // Fetch technologies for multi-select
  const { data: technologiesData } = useQuery({
    queryKey: ["technologies"],
    queryFn: () => TechnologyService.GetTechnology(),
    staleTime: 10 * 60 * 1000,
  });

  const technologies = useMemo(
    () => technologiesData?.technologies || [],
    [technologiesData]
  );

  // Project type options
  const projectTypeOptions = [
    { id: "Project By Students", label: t("projects.studentProposed") },
    {
      id: "Students Looking For Project",
      label: t("projects.studentsSearchingProject"),
    },
    { id: "Prepared Project", label: t("projects.preparedProject") },
  ];

  // Gender options
  const genderOptions = [
    { id: "male", label: t("projects.male") },
    { id: "female", label: t("projects.female") },
    { id: "both", label: t("projects.both") },
  ];

  // Number of users options
  const numberOfUsersOptions = [1, 2, 3, 4, 5];

  // Rating options
  const ratingOptions = [
    { id: 0, label: t("evaluation.rating0") || "0+" },
    { id: 25, label: t("evaluation.rating25") || "25+" },
    { id: 50, label: t("evaluation.rating50") || "50+" },
    { id: 75, label: t("evaluation.rating75") || "75+" },
    { id: 100, label: t("evaluation.rating100") || "100" },
  ];

  const CheckboxItem = ({ label, checked, onChange }) => (
    <label className="flex items-center gap-3 cursor-pointer hover:bg-[var(--hover-bg,rgba(15,154,255,0.05))] p-2 rounded-lg transition-colors">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="w-4 h-4 accent-[var(--primary-color,#0F9AFF)] cursor-pointer rounded"
      />
      <span className="text-sm text-[var(--text-color)]">{label}</span>
    </label>
  );

  const RadioItem = ({ id, label, checked, onChange }) => (
    <label className="flex items-center gap-3 cursor-pointer hover:bg-[var(--hover-bg,rgba(15,154,255,0.05))] p-2 rounded-lg transition-colors">
      <input
        type="radio"
        name={id}
        checked={checked}
        onChange={onChange}
        className="w-4 h-4 accent-[var(--primary-color,#0F9AFF)] cursor-pointer"
      />
      <span className="text-sm text-[var(--text-color)]">{label}</span>
    </label>
  );

  const sidebarContent = (
    <div className="h-full flex flex-col">
      {/* Header - Mobile Only */}
      {isMobile && (
        <div className="flex items-center justify-between p-4 border-b border-[var(--border-color)] shrink-0">
          <h2 className="text-lg font-bold text-[var(--text-color)]">
            {t("projects.filters") || "Filters"}
          </h2>
          <button
            onClick={() => setIsDrawerOpen(false)}
            className="p-2 hover:bg-[var(--hover-bg,rgba(15,154,255,0.05))] rounded-lg"
          >
            <Close className="w-6 h-6" />
          </button>
        </div>
      )}

      {/* Scrollable Content Area */}
      <div
        className={`p-4 space-y-2 overflow-y-auto ${isMobile ? "" : "custom-scrollbar"
          }`}
      >
        {/* Search Section */}
        <FilterSection title={t("common.search") || "Search"}>
          <input
            type="text"
            value={filters.searchTerm}
            onChange={(e) => handlers.handleSearchChange(e.target.value)}
            placeholder={
              t("projects.searchPlaceholder") || "Search projects..."
            }
            className="w-full px-3 py-2 bg-[var(--input-bg,#f3f4f6)] text-[var(--text-color)] border border-[var(--border-color)] rounded-lg focus:outline-none focus:border-[var(--primary-color)] transition-colors"
          />
        </FilterSection>

        {/* Project Type Section */}
        <FilterSection title={t("projects.projectType") || "Project Type"}>
          <div className="space-y-2">
            {projectTypeOptions.map((option) => (
              <CheckboxItem
                key={option.id}
                id={option.id}
                label={option.label}
                checked={filters.projectTypes.includes(option.id)}
                onChange={() => handlers.toggleProjectType(option.id)}
              />
            ))}
          </div>
        </FilterSection>

        {/* Gender Preference Section */}
        <FilterSection title={t("projects.genderPreference") || "Gender"}>
          <div className="space-y-2">
            {genderOptions.map((option) => (
              <RadioItem
                key={option.id}
                id={option.id}
                label={option.label}
                checked={filters.gender === option.id}
                onChange={() => handlers.setGender(option.id)}
              />
            ))}
          </div>
          {filters.gender && (
            <button
              onClick={() => handlers.setGender("")}
              className="mt-3 text-xs text-[var(--primary-color)] hover:underline"
            >
              {t("common.clear") || "Clear"}
            </button>
          )}
        </FilterSection>

        {/* Number of Users Section */}
        <FilterSection title={t("projects.numberOfUsers") || "Number of Users"}>
          <div className="space-y-2">
            {numberOfUsersOptions.map((num) => (
              <RadioItem
                key={num}
                id={`users-${num}`}
                label={num.toString()}
                checked={filters.numberOfUsers === num}
                onChange={() => handlers.setNumberOfUsers(num)}
              />
            ))}
          </div>
          {filters.numberOfUsers && (
            <button
              onClick={() => handlers.setNumberOfUsers(null)}
              className="mt-3 text-xs text-[var(--primary-color)] hover:underline"
            >
              {t("common.clear") || "Clear"}
            </button>
          )}
        </FilterSection>

        {/* Rating Section */}
        <FilterSection title={t("projects.rating") || "Minimum Rating"}>
          <div className="space-y-2">
            {ratingOptions.map((option) => (
              <RadioItem
                key={option.id}
                id={`rating-${option.id}`}
                label={option.label}
                checked={filters.ratingCount === option.id}
                onChange={() => handlers.setRatingCount(option.id)}
              />
            ))}
          </div>
          {filters.ratingCount !== null && (
            <button
              onClick={() => handlers.setRatingCount(null)}
              className="mt-3 text-xs text-[var(--primary-color)] hover:underline"
            >
              {t("common.clear") || "Clear"}
            </button>
          )}
        </FilterSection>

        {/* Technologies Section */}
        {technologies.length > 0 && (
          <FilterSection title={t("projects.technologies") || "Technologies"}>
            <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar">
              {technologies.map((tech) => (
                <CheckboxItem
                  key={tech.id}
                  id={tech.id}
                  label={tech.technologyName}
                  checked={filters.technologies.includes(tech.id)}
                  onChange={() => handlers.toggleTechnology(tech.id)}
                />
              ))}
            </div>
          </FilterSection>
        )}

        {/* Supervisor Section */}
        {supervisors.length > 0 && (
          <FilterSection title={t("projects.supervisors") || "Supervisors"}>
            <div className="space-y-2 max-h-48 overflow-y-auto custom-scrollbar">
              {supervisors.map((supervisor) => (
                <CheckboxItem
                  key={supervisor.supervisorId}
                  id={supervisor.supervisorId}
                  label={
                    supervisor.firstName + " " + (supervisor.lastName || "")
                  }
                  checked={filters.supervisorIds.includes(supervisor.supervisorId)}
                  onChange={() => handlers.toggleSupervisor(supervisor.supervisorId)}
                />
              ))}
            </div>
          </FilterSection>
        )}

        {/* Reset Button */}
        <button
          onClick={handlers.resetFilters}
          className="w-full mt-6 py-2 px-4 bg-gradient-to-r from-[var(--primary-color,#0F9AFF)] to-[#0D7FCC] text-white rounded-lg font-medium hover:shadow-lg transition-shadow mb-4"
        >
          {t("common.resetFilters") || "Reset All Filters"}
        </button>
      </div>
    </div>
  );

  // Mobile View
  if (isMobile) {
    return (
      <>
        <button
          onClick={() => setIsDrawerOpen(true)}
          className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[var(--primary-color,#0F9AFF)] to-[#0D7FCC] text-white rounded-full shadow-lg hover:shadow-xl transition-shadow"
        >
          <Tune className="w-5 h-5" />
          {t("projects.filters") || "Filters"}
        </button>

        {isDrawerOpen && (
          <>
            <div
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
              onClick={() => setIsDrawerOpen(false)}
            />
            <div
              className={`fixed inset-y-0 z-50 w-80 max-w-[90vw] bg-[var(--bg-color)] transition-transform duration-300 transform ${isRTL
                ? `right-0 ${isDrawerOpen ? "translate-x-0" : "translate-x-full"
                }`
                : `left-0 ${isDrawerOpen ? "translate-x-0" : "-translate-x-full"
                }`
                }`}
            >
              {sidebarContent}
            </div>
          </>
        )}
      </>
    );
  }

  // DESKTOP REDESIGN STARTS HERE
  return (
    <aside
      className={`
        hidden lg:block 
        sticky top-24 
        w-80 
        shrink-0 
        h-[calc(100vh-100px)]
        bg-[var(--bg-color)] 
        border border-[var(--border-color)] 
        rounded-2xl 
        shadow-sm
      `}
    >
      {sidebarContent}
    </aside>
  );
};

export default FilterSidebar;
