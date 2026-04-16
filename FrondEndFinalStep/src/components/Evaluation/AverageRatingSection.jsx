import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import useLanguage from "../../hooks/useLanguage";
import { RatingService } from "../../services";
import { CalendarToday, Person } from "@mui/icons-material";
import { Star } from "lucide-react";

const AverageRatingSection = (supervisorId) => {
  const { t } = useLanguage();
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  const {
    data: ratingData,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["averageRating"],
    queryFn: RatingService.getAverageRatingForSupervisor,
    select: (data) =>
      data || { averageRating: 0, totalRatings: 0, projectsSupervised: 0 },
  });

  // Fetch ratings list
  const { data: ratingsData } = useQuery({
    queryKey: ["supervisorRatings", supervisorId, currentPage],
    queryFn: () =>
      RatingService.getAllRatingsForSupervisor(
        currentPage,
        10,
        supervisorId,
        supervisorId
      ),
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
    enabled: !!supervisorId,
  });

  const reviews = ratingsData?.items || [];
  const displayedReviews = showAllReviews ? reviews : reviews.slice(0, 2);
  const totalPages = ratingsData?.totalPages || 1;

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(
          <span key={i} className="text-3xl" style={{ color: "#fbbf24" }}>
            ★
          </span>
        );
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(
          <span key={i} className="text-3xl relative">
            <span style={{ color: "var(--border-color)" }}>★</span>
            <span
              className="absolute top-0 left-0 overflow-hidden"
              style={{ width: "50%", color: "#fbbf24" }}
            >
              ★
            </span>
          </span>
        );
      } else {
        stars.push(
          <span
            key={i}
            className="text-3xl"
            style={{ color: "var(--border-color)" }}
          >
            ★
          </span>
        );
      }
    }
    return stars;
  };

  const getRatingDescription = (rating) => {
    if (rating >= 4.5) return t("averageRating.excellent");
    if (rating >= 4.0) return t("averageRating.veryGood");
    if (rating >= 3.5) return t("averageRating.good");
    if (rating >= 3.0) return t("averageRating.average");
    return t("averageRating.needsImprovement");
  };

  if (isLoading) {
    return (
      <div
        className="p-6 rounded-lg"
        style={{
          backgroundColor: "var(--card-bg)",
          border: "1px solid var(--border-color)",
        }}
      >
        <div className="animate-pulse">
          <div
            className="h-6 rounded mb-4"
            style={{ backgroundColor: "var(--border-color)", width: "50%" }}
          ></div>
          <div
            className="h-24 rounded"
            style={{ backgroundColor: "var(--border-color)" }}
          ></div>
        </div>
      </div>
    );
  }

  if (error) {
    return null;
  }

  const {
    averageRating = 0,
    totalRatings = 0,
    projectsSupervised = 0,
  } = ratingData || {};

  return (
    <div
      className="p-6 rounded-lg"
      style={{
        backgroundColor: "var(--card-bg)",
        border: "1px solid var(--border-color)",
      }}
    >
      <h3
        className="text-xl font-bold mb-4"
        style={{ color: "var(--text-color)" }}
      >
        {t("averageRating.studentRatings")}
      </h3>

      {totalRatings === 0 ? (
        <div
          className="text-center py-8"
          style={{ color: "var(--text-color-secondary)" }}
        >
          <p className="text-4xl mb-3">📊</p>
          <p>{t("averageRating.noRatingsYet")}</p>
          <p className="text-sm mt-2">{t("averageRating.ratingsWillAppear")}</p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Main Rating Display */}
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-3">
              {renderStars(averageRating)}
            </div>
            <div className="flex items-center justify-center gap-3">
              <span
                className="text-4xl font-bold"
                style={{ color: "var(--text-color)" }}
              >
                {averageRating.toFixed(1)}
              </span>
              <span style={{ color: "var(--text-color-secondary)" }}>/</span>
              <span
                className="text-2xl"
                style={{ color: "var(--text-color-secondary)" }}
              >
                5.0
              </span>
            </div>
            <p
              className="mt-2 font-semibold"
              style={{ color: "var(--primary-color)" }}
            >
              {getRatingDescription(averageRating)}
            </p>
          </div>

          {/* Statistics */}
          <div
            className="grid grid-cols-2 gap-4 p-4 rounded-lg"
            style={{
              backgroundColor: "var(--bg-light)",
              border: "1px solid var(--border-color)",
            }}
          >
            <div className="text-center">
              <p
                className="text-3xl font-bold mb-1"
                style={{ color: "var(--primary-color)" }}
              >
                {totalRatings}
              </p>
              <p
                className="text-sm"
                style={{ color: "var(--text-color-secondary)" }}
              >
                {t("averageRating.evaluations")}
              </p>
            </div>
            <div className="text-center">
              <p
                className="text-3xl font-bold mb-1"
                style={{ color: "var(--success-color)" }}
              >
                {projectsSupervised}
              </p>
              <p
                className="text-sm"
                style={{ color: "var(--text-color-secondary)" }}
              >
                {t("averageRating.superviserProject")}
              </p>
            </div>
          </div>

          {/* Rating Distribution (Optional visual enhancement) */}
          <div
            className="p-4 rounded-lg"
            style={{
              backgroundColor: "var(--bg-light)",
              border: "1px solid var(--border-color)",
            }}
          >
            <p
              className="text-sm mb-3 font-semibold"
              style={{ color: "var(--text-color)" }}
            >
              {t("averageRating.satisfactionRate")}
            </p>
            <div
              className="relative h-4 rounded-full overflow-hidden"
              style={{ backgroundColor: "var(--border-color)" }}
            >
              <div
                className="h-full transition-all duration-500 rounded-full"
                style={{
                  width: `${(averageRating / 5) * 100}%`,
                  backgroundColor:
                    averageRating >= 4
                      ? "var(--success-color)"
                      : averageRating >= 3
                        ? "#f59e0b"
                        : "var(--danger-color)",
                }}
              ></div>
            </div>
            <p
              className="text-right text-sm mt-2"
              style={{ color: "var(--text-color-secondary)" }}
            >
              {((averageRating / 5) * 100).toFixed(0)}%
            </p>
          </div>

          {/* Note */}
          <div
            className="text-xs p-3 rounded-lg"
            style={{
              backgroundColor: "var(--primary-color--overlay)",
              color: "var(--text-color-secondary)",
            }}
          >
            {t("averageRating.anonymousRatingsNote")}
          </div>
          {/* Reviews Section */}
          {totalRatings > 0 ? (
            <div className="mt-8">
              <div className="flex justify-between items-center mb-6">
                <h4 className="font-semibold text-[var(--text-color)] text-lg">
                  {t("profile.studentOpinions")} ({totalRatings})
                </h4>
                {totalRatings > 2 && (
                  <button
                    onClick={() => setShowAllReviews(!showAllReviews)}
                    className="text-[var(--primary-color)] hover:text-[var(--primary-color-hover)] transition-colors duration-200 text-sm font-medium px-4 py-2 rounded-lg hover:bg-[var(--bg-light)]"
                  >
                    {showAllReviews
                      ? t("common.showLess")
                      : t("common.showAll")}
                  </button>
                )}
              </div>

              {/* Reviews List */}
              <div className="space-y-6">
                {displayedReviews.map((review, index) => (
                  <div
                    key={review.id || index}
                    className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-xl p-6 hover:border-[var(--primary-color)] hover:shadow-lg transition-all duration-300"
                  >
                    {/* Review Header */}
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-4">
                        <div className="bg-[var(--primary-color)] text-white rounded-full w-12 h-12 flex items-center justify-center">
                          <Person />
                        </div>
                        <div>
                          <h5 className="font-semibold text-[var(--text-color)] text-lg mb-1">
                            {review.studentName}
                          </h5>
                        </div>
                      </div>
                      <div className="text-left">
                        <div className="flex items-center gap-2 text-[var(--text-color-secondary)] text-sm">
                          <CalendarToday fontSize="small" />
                          <span>
                            {new Date(review.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Review Comment */}
                    <p className="text-[var(--text-color)] mb-4 leading-relaxed text-[15px]">
                      {review.note}
                    </p>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-4 mt-8 pt-6 border-t border-[var(--border-color)]">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-4 py-2 rounded-lg bg-[var(--bg-light)] text-[var(--text-color)] hover:bg-[var(--primary-color)] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {t("common.previous")}
                  </button>
                  <span className="text-[var(--text-color-secondary)]">
                    {currentPage} / {totalPages}
                  </span>
                  <button
                    onClick={() =>
                      setCurrentPage((p) => Math.min(totalPages, p + 1))
                    }
                    disabled={currentPage === totalPages}
                    className="px-4 py-2 rounded-lg bg-[var(--bg-light)] text-[var(--text-color)] hover:bg-[var(--primary-color)] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {t("common.next")}
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* No Reviews State */
            <div className="text-center py-12 text-[var(--text-color-secondary)]">
              <Star className="text-5xl mb-4 mx-auto opacity-50" />
              <p className="text-xl mb-3">
                {t("averageRating.noRatings") || "No ratings yet"}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AverageRatingSection;
