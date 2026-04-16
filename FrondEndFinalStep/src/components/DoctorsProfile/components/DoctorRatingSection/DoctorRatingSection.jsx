import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import SectionCard from "../../shared/SectionCard";
import useLanguage from "../../../../hooks/useLanguage";
import { RatingService } from "../../../../services";
import {
  Star,
  StarBorder,
  StarHalf,
  Person,
  CalendarToday,
  ThumbUp,
  ThumbDown,
} from "@mui/icons-material";
import CircularProgress from "@mui/material/CircularProgress";

const DoctorRatingSection = () => {
  const { t } = useLanguage();
  const { doctorId: supervisorId } = useParams();
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch average rating
  const {
    data: averageRatingData,
    isLoading: avgLoading,
    isError: avgError,
    refetch: refetchAverage,
  } = useQuery({
    queryKey: ["averageRating", supervisorId],
    queryFn: () => RatingService.getAverageRatingForSupervisor(supervisorId),
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 10, // 10 minutes
    enabled: !!supervisorId,
  });

  // Fetch ratings list
  const {
    data: ratingsData,
    isLoading: ratingsLoading,
    isError: ratingsError,
    refetch: refetchRatings,
  } = useQuery({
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

  const isLoading = avgLoading || ratingsLoading;
  const isError = avgError || ratingsError;

  // Process data
  const averageRating = averageRatingData?.averageRating || 0;
  const totalReviews = averageRatingData?.totalRatings || 0;
  const reviews = ratingsData?.items || [];
  const totalPages = ratingsData?.totalPages || 1;

  // Render stars based on rating
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(
          <Star key={i} sx={{ color: "#FFD700", fontSize: "1.25rem" }} />
        );
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(
          <StarHalf key={i} sx={{ color: "#FFD700", fontSize: "1.25rem" }} />
        );
      } else {
        stars.push(
          <StarBorder key={i} sx={{ color: "#FFD700", fontSize: "1.25rem" }} />
        );
      }
    }
    return stars;
  };

  // Display reviews (all or limited)
  const displayedReviews = showAllReviews ? reviews : reviews.slice(0, 2);

  return (
    <SectionCard
      title={t("profile.doctorRating")}
      icon={<Star sx={{ color: "var(--primary-color)" }} />}
    >
      {/* Loading state */}
      {isLoading && (
        <div className="flex items-center justify-center py-16">
          <CircularProgress size={40} />
        </div>
      )}

      {/* Error state */}
      {isError && !isLoading && (
        <div className="text-center py-12">
          <p className="text-red-500 mb-4">
            {t("errors.loadingRatings") || "Error loading ratings"}
          </p>
          <button
            onClick={() => {
              refetchAverage();
              refetchRatings();
            }}
            className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
          >
            {t("common.retry") || "Retry"}
          </button>
        </div>
      )}

      {/* Ratings content */}
      {!isLoading && !isError && (
        <div className="space-y-8">
          {/* Rating Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Average Rating */}
            <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-xl p-6 text-center">
              <div className="text-4xl font-bold text-[var(--text-color)] mb-3">
                {averageRating.toFixed(1)}
              </div>
              <div className="flex justify-center mb-3">
                {renderStars(averageRating)}
              </div>
              <div className="text-[var(--text-color-secondary)] text-sm">
                {t("profile.outOf5Stars")}
              </div>
              <div className="text-[var(--text-color-secondary)] text-sm mt-2">
                ({totalReviews} {t("profile.reviews")})
              </div>
            </div>

            {/* project supervise && total rating */}
            <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-xl p-6">
              <h3 className="font-semibold text-[var(--text-color)] mb-4">
                {t("profile.projectSupervise")}
              </h3>
              <div className="text-3xl font-bold text-[var(--primary-color)] mb-2">
                {averageRatingData?.projectsSupervised || 0}
              </div>
              <p className="text-[var(--text-color-secondary)] text-sm">
                {t("profile.projectsSupervised")}
              </p>
            </div>

            <div className="bg-[var(--card-bg)] border border-[var(--border-color)] rounded-xl p-6">
              <h3 className="font-semibold text-[var(--text-color)] mb-4">
                {t("profile.totalRating")}
              </h3>
              <div className="text-3xl font-bold text-[var(--primary-color)] mb-2">
                {averageRatingData?.totalRatings}
              </div>
              <p className="text-[var(--text-color-secondary)] text-sm">
                {t("profile.ratingsReceived")}
              </p>
            </div>
          </div>

          {/* Reviews Section */}
          {totalReviews > 0 ? (
            <div className="mt-8">
              <div className="flex justify-between items-center mb-6">
                <h4 className="font-semibold text-[var(--text-color)] text-lg">
                  {t("profile.studentOpinions")} ({totalReviews})
                </h4>
                {totalReviews > 2 && (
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
    </SectionCard>
  );
};

export default DoctorRatingSection;
