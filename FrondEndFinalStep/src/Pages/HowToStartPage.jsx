import React, { useEffect, useState, useRef } from "react";
import steps from "../utils/StepsSectionInfo";
import roadmapSteps from "../utils/RoadmapSectionInfo";
import toolCategories from "../utils/AIToolsSectionInfo";
import useLanguage from "../hooks/useLanguage";

// Custom Hook for Scroll Animations (Unchanged)
const useScrollAnimation = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return [ref, isVisible];
};

const HowToStartPage = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div className="min-h-screen bg-[var(--bg-color)] overflow-x-hidden">
      {/* Hero Section */}
      <HeroSection isVisible={isVisible} />

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 py-8">
        {/* Pre-Project Section */}
        <PreProjectSection />

        {/* Steps Section */}
        <StepsSection />

        {/* Roadmap Section */}
        <RoadmapSection />

        {/* AI Tools Section */}
        <AIToolsSection />
      </div>
    </div>
  );
};

// Hero Section Component
const HeroSection = ({ isVisible }) => {
  const { t } = useLanguage();
  return (
    <section
      className="bg-[var(--primary-color)] text-[var(--text-light)] py-12 md:py-16 lg:py-24 px-4 transition-all duration-1000"
      style={{
        // Fixed broken style syntax and added fallback
        background: "var(--primary-color)",
      }}
    >
      <div className="max-w-7xl mx-auto text-center">
        {/* Responsive Text Sizes: text-3xl on mobile -> text-7xl on desktop */}
        <h1
          className={`text-3xl sm:text-4xl md:text-6xl lg:text-7xl text-[var(--text-light)] font-bold mb-4 md:mb-6 leading-tight ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          {t("HowToStart.heroTitle")}
        </h1>
        <p
          className={`text-lg sm:text-xl md:text-3xl text-[var(--text-light)] mb-8 max-w-4xl mx-auto leading-relaxed opacity-90 ${
            isVisible ? "animate-fade-in-up animation-delay-300" : "opacity-0"
          }`}
        >
          {t("HowToStart.heroSubtitle")}
        </p>

        {/* Flex Column on Mobile, Row on Desktop */}
        <div
          className={`flex flex-col md:flex-row gap-4 md:gap-6 justify-center items-center mt-8 md:mt-12 ${
            isVisible ? "animate-fade-in-up animation-delay-600" : "opacity-0"
          }`}
        >
          <div className="bg-[var(--bg-color)] rounded-3xl p-6 shadow-[var(--btn-shadow-hover)] w-full md:w-auto lg:min-w-[300px] text-center transform transition-all duration-300 hover:scale-105 hover:shadow-[var(--btn-shadow-hover)] cursor-pointer border border-[var(--card-border-color)]">
            <h3 className="text-[var(--primary-color)] text-xl sm:text-2xl lg:text-3xl font-semibold">
              {t("HowToStart.preparationGuide")}
            </h3>
          </div>
          <div className="bg-[var(--bg-color)] rounded-3xl p-6 shadow-[var(--btn-shadow-hover)] w-full md:w-auto lg:min-w-[300px] text-center transform transition-all duration-300 hover:scale-105 hover:shadow-[var(--btn-shadow-hover)] cursor-pointer border border-[var(--card-border-color)]">
            <h3 className="text-[var(--primary-color)] text-xl sm:text-2xl lg:text-3xl font-semibold">
              {t("HowToStart.aiTools")}
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
};

// Pre-Project Section Component
const PreProjectSection = () => {
  const [ref, isVisible] = useScrollAnimation();
  const { t } = useLanguage();
  return (
    <section ref={ref} className="py-12 md:py-16 lg:py-24 px-2 md:px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2
          className={`text-2xl sm:text-3xl lg:text-5xl font-bold text-[var(--text-color)] mb-4 md:mb-6 ${
            isVisible ? "animate-fade-in-up" : "opacity-0"
          }`}
        >
          {t("HowToStart.preProjectTitle")}
        </h2>
        <div
          className={`w-16 md:w-24 h-1 bg-[var(--primary-color)] mx-auto mb-6 md:mb-8 ${
            isVisible ? "animate-slide-up" : "opacity-0"
          }`}
        ></div>
        <p
          className={`text-base sm:text-lg lg:text-xl text-[var(--text-color)] leading-relaxed px-2 ${
            isVisible ? "animate-fade-in-up animation-delay-300" : "opacity-0"
          }`}
        >
          {t("HowToStart.preProjectDescription")}
        </p>
      </div>
    </section>
  );
};

// Steps Section Component
const StepsSection = () => {
  const { language } = useLanguage();
  return (
    <section className="py-8 md:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-2 sm:px-4">
        {steps[language]?.map((step, index) => (
          <StepCard key={step.number} step={step} index={index} />
        ))}
      </div>
    </section>
  );
};

// Step Card Component
const StepCard = ({ step, index }) => {
  const [ref, isVisible] = useScrollAnimation();
  const [isHovered, setIsHovered] = useState(false);
  const { t } = useLanguage();

  return (
    <div
      ref={ref}
      // Removed complex alternating padding on mobile, kept for lg
      className={`mb-12 lg:mb-24 transform transition-all duration-500 hover:scale-[1.01] lg:hover:scale-[1.02] ${
        index % 2 === 0 ? "lg:pr-8" : "lg:pl-8"
      } ${isVisible ? "animate-fade-in-up" : "opacity-0"}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="rounded-3xl p-5 md:p-6 lg:p-8 shadow-[var(--btn-shadow-hover)] border border-[var(--border-color)]"
        style={{
          background:
            "linear-gradient(135deg, var(--card-bg) 0%, var(--bg-light) 100%)",
        }}
      >
        {/* Step Header - Stacked on mobile (flex-col), Row on desktop (md:flex-row) */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-4 md:gap-6 mb-6 md:mb-8 text-center md:text-left">
          <div
            className={`w-16 h-16 md:w-20 md:h-20 lg:w-24 lg:h-24 rounded-full flex items-center justify-center shadow-[var(--btn-shadow)] flex-shrink-0 transform transition-all duration-300 ${
              isHovered ? "scale-110 rotate-12" : ""
            }`}
            style={{
              background:
                "linear-gradient(135deg, var(--primary-color) 0%, var(--btn-primary-hover) 100%)",
            }}
          >
            <span className="text-[var(--text-light)] text-2xl md:text-3xl lg:text-4xl font-bold">
              {step.number}
            </span>
          </div>
          <div className="flex-1">
            <h3
              className="text-xl md:text-2xl lg:text-4xl font-bold mb-2 md:mb-3"
              style={{
                background:
                  "linear-gradient(135deg, var(--primary-color) 0%, var(--btn-primary-hover) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              {step.title}
            </h3>
            <p className="text-[var(--text-color)] text-base md:text-lg leading-relaxed">
              {step.description}
            </p>
          </div>
        </div>

        {/* Checklist */}
        <div className="mb-8">
          <h4 className="text-lg md:text-xl lg:text-2xl font-bold text-[var(--primary-color)] mb-4 md:mb-6 text-center md:text-left">
            {t("HowToStart.checklistTitle")}
          </h4>
          <div className="grid gap-3 md:gap-4">
            {step.checklist.map((item, idx) => (
              <div
                key={idx}
                className="flex items-start md:items-center gap-3 md:gap-4 p-3 md:p-4 rounded-xl shadow-[var(--btn-shadow)] border border-[var(--border-color)] transition-all duration-300 hover:shadow-[var(--btn-shadow-hover)]"
                style={{ backgroundColor: "var(--bg-color)" }}
              >
                <div
                  className="w-6 h-6 md:w-8 md:h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-1 md:mt-0"
                  style={{ backgroundColor: "var(--primary-color--overlay)" }}
                >
                  <span className="text-[var(--primary-color)] text-sm md:text-lg font-bold">
                    ✓
                  </span>
                </div>
                <span className="text-[var(--text-color)] text-sm md:text-lg font-medium">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Resources */}
        <div
          className="rounded-2xl p-4 md:p-6 border"
          style={{
            background:
              "linear-gradient(135deg, var(--primary-color--overlay) 0%, var(--hover-bg) 100%)",
            borderColor: "var(--card-border-color)",
          }}
        >
          <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
            <div
              className="w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center shadow-[var(--btn-shadow)]"
              style={{ backgroundColor: "var(--primary-color)" }}
            >
              <span className="text-[var(--text-light)] text-lg md:text-xl font-bold">
                🔗
              </span>
            </div>
            <h4 className="text-lg md:text-xl lg:text-2xl font-bold text-[var(--primary-color)]">
              {t("HowToStart.resourcesTitle")}
            </h4>
          </div>
          <div className="flex flex-wrap gap-3 md:gap-4">
            {step.resources.map((resource, idx) => (
              <a
                key={idx}
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto text-center rounded-xl md:rounded-2xl px-4 py-2 md:px-5 md:py-3 shadow-[var(--btn-shadow)] border transform transition-all duration-300 hover:shadow-[var(--btn-shadow-hover)] hover:scale-105"
                style={{
                  backgroundColor: "var(--bg-color)",
                  borderColor: "var(--card-border-color)",
                }}
              >
                <span className="text-[var(--primary-color)] font-semibold text-sm md:text-lg">
                  {resource.name}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Roadmap Section Component
const RoadmapSection = () => {
  const [ref, isVisible] = useScrollAnimation();
  const { t, language } = useLanguage();
  return (
    <section
      ref={ref}
      className="py-12 md:py-16 lg:py-24"
      style={{
        background:
          "linear-gradient(135deg, var(--bg-light) 0%, var(--card-bg) 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10 md:mb-16">
          <h2
            className={`text-2xl sm:text-3xl lg:text-5xl font-bold text-[var(--text-color)] mb-4 md:mb-6 ${
              isVisible ? "animate-fade-in-up" : "opacity-0"
            }`}
          >
            {t("HowToStart.roadmapTitle")}
          </h2>
          <div
            className={`w-16 md:w-24 h-1 bg-[var(--primary-color)] mx-auto mb-6 md:mb-8 ${
              isVisible ? "animate-slide-up" : "opacity-0"
            }`}
          ></div>
        </div>

        {/* Responsive Grid: 1 col mobile, 2 cols tablet, 3 cols desktop */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {roadmapSteps[language]?.map((step, index) => (
            <RoadmapStepCard key={step.number} step={step} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Roadmap Step Card Component
const RoadmapStepCard = ({ step, index }) => {
  const [ref, isVisible] = useScrollAnimation();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      ref={ref}
      className={`group ${
        isVisible
          ? `animate-fade-in-up animation-delay-${(index % 6) * 100}`
          : "opacity-0"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`rounded-2xl p-5 md:p-6 shadow-[var(--btn-shadow)] border transform transition-all duration-500 hover:shadow-[var(--btn-shadow-hover)] hover:scale-[1.03] h-full flex flex-col ${
          isHovered
            ? "border-[var(--primary-color)]"
            : "border-[var(--border-color)]"
        }`}
        style={{ backgroundColor: "var(--bg-color)" }}
      >
        <div className="flex items-center gap-4 mb-4">
          <div
            className={`w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center shadow-[var(--btn-shadow)] flex-shrink-0 transform transition-transform duration-300 ${
              isHovered ? "scale-110 rotate-12" : ""
            }`}
            style={{
              background:
                "linear-gradient(135deg, var(--primary-color) 0%, var(--btn-primary-hover) 100%)",
            }}
          >
            <span className="text-[var(--text-light)] font-bold text-lg md:text-xl">
              {step.number}
            </span>
          </div>
          <h3
            className="text-lg md:text-xl font-bold transition-colors duration-300"
            style={{
              color: isHovered
                ? "var(--btn-primary-hover)"
                : "var(--primary-color)",
            }}
          >
            {step.title}
          </h3>
        </div>

        <p className="text-[var(--text-color)] mb-6 text-sm leading-relaxed flex-grow">
          {step.description}
        </p>

        <div className="space-y-3 mb-6">
          {step.tasks.map((task, taskIndex) => (
            <div key={taskIndex} className="flex items-start gap-3">
              <div
                className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full flex-shrink-0 transition-colors duration-300 mt-1.5 md:mt-1"
                style={{
                  backgroundColor: isHovered
                    ? "var(--btn-primary-hover)"
                    : "var(--primary-color)",
                }}
              ></div>
              <span className="text-[var(--text-color)] text-sm">{task}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 mt-auto">
          {step.tools.map((tool, toolIndex) => (
            <a
              key={toolIndex}
              href={tool.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 md:py-2 rounded-full text-xs font-medium transform transition-all duration-300 hover:scale-105"
              style={{
                backgroundColor: "var(--primary-color--overlay)",
                color: "var(--primary-color)",
              }}
            >
              {tool.name}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

// AI Tools Section Component
const AIToolsSection = () => {
  const [ref, isVisible] = useScrollAnimation();
  const { t, language } = useLanguage();
  return (
    <section ref={ref} className="py-12 md:py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10 md:mb-16">
          <h2
            className={`text-2xl sm:text-3xl lg:text-5xl font-bold text-[var(--text-color)] mb-4 md:mb-6 ${
              isVisible ? "animate-fade-in-up" : "opacity-0"
            }`}
          >
            {t("HowToStart.aiToolsDescription")}
          </h2>
          <div
            className={`w-16 md:w-24 h-1 bg-[var(--primary-color)] mx-auto ${
              isVisible ? "animate-slide-up" : "opacity-0"
            }`}
          ></div>
        </div>

        {toolCategories[language]?.map((category, index) => (
          <div key={index} className="mb-10 md:mb-16">
            <h3
              className={`text-xl md:text-2xl lg:text-3xl font-bold text-[var(--primary-color)] mb-6 md:mb-10 text-center ${
                isVisible ? "animate-fade-in-up" : "opacity-0"
              }`}
            >
              {category.title}
            </h3>
            {/* Responsive Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {category.tools.map((tool, toolIndex) => (
                <AIToolCard key={toolIndex} tool={tool} index={toolIndex} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

// AI Tool Card Component
const AIToolCard = ({ tool, index }) => {
  const [ref, isVisible] = useScrollAnimation();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      ref={ref}
      className={`group ${
        isVisible
          ? `animate-fade-in-up animation-delay-${(index % 6) * 100}`
          : "opacity-0"
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`rounded-2xl p-5 md:p-6 shadow-[var(--btn-shadow)] border transform transition-all duration-500 hover:shadow-[var(--btn-shadow-hover)] hover:scale-105 h-full flex flex-col ${
          isHovered
            ? "border-[var(--primary-color)]"
            : "border-[var(--card-border-color)]"
        }`}
        style={{
          background:
            "linear-gradient(135deg, var(--primary-color--overlay) 0%, var(--hover-bg) 100%)",
        }}
      >
        <h4
          className="text-lg md:text-xl font-bold mb-2 md:mb-3 transition-colors duration-300"
          style={{
            color: isHovered
              ? "var(--btn-primary-hover)"
              : "var(--primary-color)",
          }}
        >
          {tool.name}
        </h4>
        <p className="text-[var(--text-color)] text-sm leading-relaxed mb-4 flex-grow">
          {tool.description}
        </p>

        <div className="flex flex-col xs:flex-row justify-between items-start xs:items-center gap-3 mt-auto">
          <span
            className="text-xs px-3 py-1 rounded-full border whitespace-nowrap"
            style={{
              backgroundColor: "var(--bg-color)",
              color: "var(--text-color)",
              borderColor: "var(--border-color)",
            }}
          >
            {tool.pricing}
          </span>
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full xs:w-auto text-center px-4 py-2 rounded-lg text-sm font-semibold transform transition-all duration-300 hover:scale-105 shadow-[var(--btn-shadow)] hover:shadow-[var(--btn-shadow-hover)]"
            style={{
              backgroundColor: "var(--btn-primary-bg)",
              color: "var(--btn-primary-text)",
            }}
          >
            {tool.link}
          </a>
        </div>
      </div>
    </div>
  );
};

export default HowToStartPage;
