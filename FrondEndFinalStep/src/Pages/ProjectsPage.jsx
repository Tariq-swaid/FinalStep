import React, { useEffect, useState } from "react";
import { useMediaQuery } from "@mui/material";
import { useLanguage } from "../hooks/useLanguage";
import useFilters from "../hooks/useFilters";
import FilterSidebar from "../components/common/FilterSidebar";
import CardsView from "../components/common/CardsView";
import StudentProjectsSection from "../components/Project Sections/StudentProjectsSection";
import DoctorProjectsSection from "../components/Project Sections/DoctorProjectsSection";
import StudentsSearchingSection from "../components/Project Sections/StudentsSearchingSection";

export const ProjectsPage = () => {
  const { t, isRTL } = useLanguage();
  const isMobile = useMediaQuery("(max-width: 1024px)");
  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize] = useState(12);

  // Use the new filters hook for real-time filtering
  const { filters, handlers, projects, isLoading, isError, totalCount } =
    useFilters(pageNumber, pageSize);

  // Check if user is currently filtering
  const isFiltering =
    filters.searchTerm ||
    filters.projectTypes.length > 0 ||
    filters.technologies.length > 0 ||
    filters.supervisorIds.length > 0 ||
    filters.gender ||
    filters.numberOfUsers ||
    filters.ratingCount !== null;

  // Reset pagination when filters change
  useEffect(() => {
    setPageNumber(1);
  }, [
    filters.debouncedSearchTerm,
    filters.projectTypes,
    filters.technologies,
    filters.supervisorIds,
    filters.gender,
    filters.numberOfUsers,
    filters.ratingCount,
  ]);
  useEffect(() => {
    console.log("Current Filters:", filters);
    console.log("Projects Fetched:", projects);
    console.log("Total Count:", totalCount);
  }, [filters, projects, totalCount]);
  return (
    <div className="min-h-screen bg-[var(--bg-color)] px-4 sm:px-6 lg:px-8 py-4">
      {/* Mobile Filter Button */}
      {isMobile && (
        <FilterSidebar filters={filters} handlers={handlers} isMobile={true} />
      )}

      {/* Desktop: Flex Container for Sidebar + Content */}
      <div className="flex items-start gap-6">
        {/* Desktop Sidebar */}
        {!isMobile && (
          <FilterSidebar
            filters={filters}
            handlers={handlers}
            isMobile={false}
          />
        )}

        {/* Results Section */}
        <div className="flex-1 min-w-0">
          {isFiltering ? (
            // Filtered Results View
            <div className="space-y-8">
              {/* Results Header */}
              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold text-[var(--text-color)] mb-2">
                  {t("common.searchResults") || "Search Results"}
                </h1>
                <p className="text-[var(--text-color, #666)]">
                  {isLoading ? (
                    <>{t("projects.searchingStatus") || "Searching..."}</>
                  ) : (
                    <>
                      {totalCount}{" "}
                      {t("common.projectsFound") || "projects found"}
                    </>
                  )}
                </p>
              </div>

              {/* Results Grid */}
              {projects.length > 0 ? (
                <>
                  <CardsView
                    Type="Projects"
                    Cards={projects}
                    isLoading={isLoading}
                    isError={isError}
                  />

                  {/* Pagination Info */}
                  <div className="text-center text-sm text-[var(--text-color, #666)]">
                    {t("common.page") || "Page"} {pageNumber} (
                    {Math.ceil(totalCount / pageSize)})
                  </div>
                </>
              ) : (
                !isLoading && (
                  <div className="text-center py-12">
                    <p className="text-lg text-[var(--text-color, #666)]">
                      {t("common.noResultsFound") ||
                        "No projects found matching your criteria."}
                    </p>
                    <button
                      onClick={handlers.resetFilters}
                      className="mt-4 px-6 py-2 bg-[var(--primary-color)] text-white rounded-lg hover:shadow-lg transition-shadow"
                    >
                      {t("common.resetFilters") || "Reset Filters"}
                    </button>
                  </div>
                )
              )}
            </div>
          ) : (
            // Default View - All Projects by Category
            <div>
              {/* Student-Proposed Projects */}
              <section className="my-4">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-[var(--text-color)] mb-2">
                    {t("pages.displayedProjects") ||
                      "Student-Proposed Projects"}
                  </h2>
                  <div className="h-1 w-24 bg-[var(--primary-color)] mx-auto rounded"></div>
                </div>
                <StudentProjectsSection />
              </section>

              {/* Doctor-Proposed Projects */}
              {/* <section className='my-4'>
                  <div className="text-center mb-8">
                    <h2 className="text-2xl font-bold text-[var(--text-color)] mb-2">
                      {t('pages.doctorProposedProjects') || 'Doctor-Proposed Projects'}
                    </h2>
                    <div className="h-1 w-24 bg-[var(--primary-color)] mx-auto rounded"></div>
                  </div>
                  <DoctorProjectsSection />
                </section> */}

              {/* Students Searching for Project */}
              <section className="my-4">
                <div className="text-center mb-8">
                  <h2 className="text-2xl font-bold text-[var(--text-color)] mb-2">
                    {t("pages.studentsSearchingProject") ||
                      "Students Searching for Projects"}
                  </h2>
                  <div className="h-1 w-24 bg-[var(--primary-color)] mx-auto rounded"></div>
                </div>
                <StudentsSearchingSection />
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;
