import React, { useEffect } from "react";
import { createPortal } from "react-dom";
import {
  User,
  Users,
  FolderKanban,
  ChevronRight,
  X,
  AlertCircle,
  SearchX,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import useLanguage from "../../hooks/useLanguage";

const SearchResultsPreview = ({ results, onClose, OnError }) => {
  const navigate = useNavigate();
  const { t } = useLanguage();

  // Debug: Log results data
  useEffect(() => {
    console.log("📊 Results data:", results);
    console.log("📊 Results objects:", results?.objects);
    console.log("📊 Total count:", results?.totalCount);
  }, [results]);

  // Prevent background scrolling while open
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const getEntityIcon = (entityType) => {
    const iconProps = { className: "w-5 h-5 text-[var(--primary-color)]" };
    switch (entityType) {
      case "Students": // Matches JSON "Students"
      case "User": // Legacy support
        return <User {...iconProps} />;
      case "Supervisors": // Matches JSON "Supervisors"
        return (
          <Users
            {...iconProps}
            className="w-5 h-5 text-[var(--success-color)]"
          />
        );
      case "Projects": // Matches JSON "Projects"
        return <FolderKanban {...iconProps} />;
      default:
        return <SearchX {...iconProps} />;
    }
  };

  const handleItemClick = (item) => {
    console.log("🔍 Full item data:", item);
    console.log("🔍 Entity Type:", item.entityType);
    console.log("🔍 Item ID:", item.id);

    // Navigate based on entity type
    let path = "";
    switch (item.entityType) {
      case "Students":
      case "User":
        path = `/Students/${item.id}`;
        break;
      case "Supervisors":
        path = `/Doctors/${item.id}`;
        break;
      case "Projects":
        path = `/Projects/${item.id}`;
        break;
      default:
        console.warn("❌ Unknown Entity Type:", item.entityType);
        return;
    }

    console.log("🚀 Navigating to:", path);

    // Navigate then close modal
    navigate(path);

    // Small delay to ensure navigation happens before modal closes
    setTimeout(() => {
      if (onClose) onClose();
    }, 100);
  };

  const renderContent = () => {
    if (OnError) {
      return (
        <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
          <AlertCircle className="w-10 h-10 text-[var(--danger-color)] mb-3" />
          <p className="font-semibold text-[var(--text-color)]">
            {t("search.errorOccurred")}
          </p>
        </div>
      );
    }
    if (!results || results.totalCount === 0) {
      return (
        <div className="flex flex-col items-center justify-center py-10 px-4 text-center">
          <SearchX className="w-10 h-10 text-[var(--text-color-secondary)] mb-3" />
          <p className="font-semibold text-[var(--text-color)]">
            {t("search.noResultsTitle")}
          </p>
        </div>
      );
    }
    return (
      <div className="py-2">
        {results.objects && results.objects.length > 0 ? (
          results.objects.map((item, index) => {
            console.log(`📝 Rendering item ${index}:`, item);
            return (
              <button
                key={item.id || index}
                type="button"
                onMouseDown={(e) => {
                  console.log("🖱️ MOUSE DOWN - Item:", item);
                  e.preventDefault();
                  e.stopPropagation();
                  handleItemClick(item);
                }}
                style={{ pointerEvents: "auto" }}
                className="w-full group flex items-center justify-between gap-4 px-6 py-4 cursor-pointer hover:bg-[var(--hover-bg)] border-b border-[var(--search-item-border)] last:border-0 transition-colors duration-200 text-left"
              >
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-[var(--search-icon-bg)] flex items-center justify-center shrink-0">
                    {getEntityIcon(item.entityType)}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <p className="font-semibold text-[var(--text-color)] truncate">
                      {item.title}
                    </p>
                    <span className="text-xs text-[var(--text-color-secondary)] capitalize">
                      {item.entityType === "Students"
                        ? t("search.student") || "Student"
                        : item.entityType === "Supervisors"
                        ? t("search.supervisor") || "Doctor"
                        : item.entityType}
                    </span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-[var(--primary-color)] rtl:rotate-180" />
              </button>
            );
          })
        ) : (
          <p className="text-center py-4">No items to display</p>
        )}
      </div>
    );
  };

  const modalContent = (
    <div className="fixed inset-0 z-[9999] flex items-start justify-center pt-24 px-4 sm:px-6 animate-fade-in">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={(e) => {
          console.log("🔙 Backdrop clicked");
          onClose();
        }}
      />

      {/* Main Container */}
      <div
        onClick={(e) => {
          console.log("📦 Container clicked");
          e.stopPropagation();
        }}
        className="relative w-full max-w-2xl bg-[var(--search-dropdown-bg)] rounded-2xl shadow-2xl border border-[var(--border-color)] overflow-hidden flex flex-col max-h-[80vh] animate-slide-up"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-color)] bg-[var(--search-dropdown-bg)]">
          <p className="text-sm font-medium text-[var(--text-color-secondary)]">
            {results?.totalCount > 0 ? (
              <span>
                {t("search.found")}{" "}
                <span className="text-[var(--primary-color)] font-bold">
                  {results.totalCount}
                </span>{" "}
                {t("search.results")}
              </span>
            ) : (
              t("search.search")
            )}
          </p>
          <button
            onClick={onClose}
            className="p-2 hover:bg-[var(--hover-bg)] rounded-full transition-colors"
          >
            <X className="w-5 h-5 text-[var(--text-color)]" />
          </button>
        </div>

        {/* List */}
        <div className="overflow-y-auto custom-scrollbar bg-[var(--bg-color)]">
          {renderContent()}
        </div>

        {/* Footer */}
        {!OnError && results?.totalCount > 5 && (
          <div className="p-4 border-t border-[var(--border-color)] bg-[var(--search-dropdown-bg)]">
            <button
              onClick={() => {
                navigate("/search-results", {
                  state: { results: results.objects },
                });
                if (onClose) onClose();
              }}
              className="w-full py-3 bg-[var(--primary-color)] text-white rounded-xl font-medium hover:opacity-90 transition-opacity"
            >
              {t("search.viewAll")}
            </button>
          </div>
        )}
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default SearchResultsPreview;
