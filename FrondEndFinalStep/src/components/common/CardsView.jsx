import React, { useState, useRef, useEffect, useCallback } from "react";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ProfileCard from "../Cards/ProfileCard";
import ProjectCard from "../Cards/ProjectCard";
import useLanguage from "../../hooks/useLanguage";

function CardsView({ Cards, Type, Loading, Error }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const { t, isRTL } = useLanguage();
  const carouselRef = useRef(null);

  const cardsPerView = 4;
  const totalSlides = Math.ceil(Cards?.length / cardsPerView);

  // Handle touch start
  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  // Handle touch move
  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  // Handle touch end - determine swipe direction
  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isRTL) {
      if (isLeftSwipe && currentIndex > 0) {
        setCurrentIndex((prev) => prev - 1);
      }
      if (isRightSwipe && currentIndex < totalSlides - 1) {
        setCurrentIndex((prev) => prev + 1);
      }
    } else {
      if (isLeftSwipe && currentIndex < totalSlides - 1) {
        setCurrentIndex((prev) => prev + 1);
      }
      if (isRightSwipe && currentIndex > 0) {
        setCurrentIndex((prev) => prev - 1);
      }
    }
  };

  // Navigation functions
  const goToNext = useCallback(() => {
    if (isRTL) {
      setCurrentIndex((prev) => (prev < totalSlides - 1 ? prev + 1 : prev));
    } else {
      setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
    }
  }, [isRTL, totalSlides]);

  const goToPrevious = useCallback(() => {
    if (isRTL) {
      setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
    } else {
      setCurrentIndex((prev) => (prev < totalSlides - 1 ? prev + 1 : prev));
    }
  }, [isRTL, totalSlides]);

  // Auto-scroll on arrow keys
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isRTL) {
        if (e.key === "ArrowLeft") goToNext();
        if (e.key === "ArrowRight") goToPrevious();
      } else {
        if (e.key === "ArrowRight") goToNext();
        if (e.key === "ArrowLeft") goToPrevious();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToNext, goToPrevious, isRTL]);

  const renderCard = (cardData, index) => {
    if (Type === "Profiles") {
      return (
        <div key={index} className="flex-shrink-0 w-full">
          <ProfileCard
            id={cardData.studentId}
            name={`${cardData.firstName} ${cardData.lastName}`}
            university={cardData.university}
            specialization={cardData.selectMajor}
            description={cardData.bio}
            semester={cardData.gradutionSemester}
            skills={cardData.skills}
          />
        </div>
      );
    }
    if (Type === "Projects") {
      return (
        <div key={index} className="flex-shrink-0 w-full space-y-2">
          <ProjectCard
            id={cardData.id}
            ownerName={
              cardData.teamMembers?.[0]?.fullName || cardData.supervisorName
            }
            projectName={cardData.title}
            description={cardData.shortDescription}
            semester={cardData.year}
            neededSkills={cardData.technologyIds}
            reminingStudent={
              cardData.numberOfUsers - cardData.currentMemberCount
            }
          />
        </div>
      );
    }
    return null;
  };

  if (!Cards || Cards?.length === 0) {
    return (
      <div className="flex items-center justify-center p-12">
        <p className="text-gray-500 text-lg">{t("common.noData")}</p>
      </div>
    );
  }

  return (
    <div className="relative w-full p-6 bg-[var(--primary-color--overlay)]">
      {/* Main Carousel Container */}
      <div className="relative overflow-hidden">
        <div
          ref={carouselRef}
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            transform: `translateX(${
              isRTL ? currentIndex * 100 : -currentIndex * 100
            }%)`,
          }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Slide Groups */}
          {Loading ? (
            <div className="p-4 text-center text-[var(--primary-color)] font-medium animate-pulse">
              {t("common.loadingData")}
            </div>
          ) : Error ? (
            <div className="p-4 text-center text-[var(--danger-color)] font-medium">
              {t("common.errorLoadingData")}
            </div>
          ) : (
            <>
              {Array.from({ length: totalSlides }).map((_, slideIndex) => {
                const slideCards = Cards.slice(
                  slideIndex * cardsPerView,
                  (slideIndex + 1) * cardsPerView
                );
                return (
                  <div
                    key={slideIndex}
                    className="flex-shrink-0 w-full h-fit p-2"
                  >
                    {/* CHANGED HERE: gap-3 -> gap-6 to add vertical space between stacked cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start justify-items-center">
                      {slideCards.map((card, cardIndex) => (
                        <div
                          key={cardIndex}
                          className="transform hover:scale-105 transition-transform duration-300 w-full"
                        >
                          {renderCard(card, cardIndex)}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </>
          )}
        </div>
      </div>

      {/* Navigation Buttons */}
      {Loading ? null : Error ? null : (
        <>
          {totalSlides > 1 && (
            <>
              {/* LEFT / NEXT BUTTON */}
              <button
                onClick={goToNext}
                disabled={
                  isRTL ? currentIndex === totalSlides - 1 : currentIndex === 0
                }
                className={`hidden md:block absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 p-3 rounded-full shadow-lg transition-all duration-300 ${
                  isRTL
                    ? currentIndex === totalSlides - 1
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : "bg-[var(--primary-color)] text-gray-700 hover:bg-[var(--primary-color-hover)] hover:shadow-xl transform hover:scale-110"
                    : currentIndex === 0
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-[var(--primary-color)] text-gray-700 hover:bg-[var(--primary-color-hover)] hover:shadow-xl transform hover:scale-110"
                }`}
                aria-label="Next slide"
              >
                <ChevronLeftIcon />
              </button>

              {/* RIGHT / PREVIOUS BUTTON */}
              <button
                onClick={goToPrevious}
                disabled={
                  isRTL ? currentIndex === 0 : currentIndex === totalSlides - 1
                }
                className={`hidden md:block absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 p-3 rounded-full shadow-lg transition-all duration-300 ${
                  isRTL
                    ? currentIndex === 0
                      ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                      : "bg-[var(--primary-color)] text-gray-700 hover:bg-[var(--primary-color-hover)] hover:shadow-xl transform hover:scale-110"
                    : currentIndex === totalSlides - 1
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : "bg-[var(--primary-color)] text-gray-700 hover:bg-[var(--primary-color-hover)] hover:shadow-xl transform hover:scale-110"
                }`}
                aria-label="Previous slide"
              >
                <ChevronRightIcon />
              </button>
            </>
          )}

          {/* Dots Navigation */}
          {totalSlides > 1 && (
            <div className="flex justify-center space-x-2 mt-8">
              {Array.from({ length: totalSlides }).map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`w-5 h-5 rounded-full mx-2 transition-all duration-300 ${
                    index === currentIndex
                      ? "bg-[var(--primary-color)] scale-125"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}

          {/* Slide Counter */}
          {totalSlides > 1 && (
            <div className="text-center mt-4">
              <span className="text-sm text-gray-500">
                {currentIndex + 1} {t("common.of")} {totalSlides}
              </span>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default CardsView;
