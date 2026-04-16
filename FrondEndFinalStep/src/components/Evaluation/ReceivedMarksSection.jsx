import React from "react";
import { useQuery } from "@tanstack/react-query";
import { EvaluationService } from "../../services";
import { useLanguage } from "../../hooks/useLanguage";
import { useSelector } from "react-redux";

const ReceivedMarksSection = ({ projectId }) => {
  const { t, language } = useLanguage();
  const token = useSelector((state) => state.auth.token);

  const {
    data: evaluation,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["projectEvaluation", projectId],
    queryFn: () => EvaluationService.GetProjectEvaluation(projectId),
    enabled: !!projectId && !!token,
  });

  // Updated grade color for 0-50 scale
  const getGradeColor = (score) => {
    if (score >= 45) return "var(--success-color)";
    if (score >= 40) return "var(--primary-color)";
    if (score >= 35) return "#f59e0b";
    if (score >= 30) return "#f97316";
    return "var(--danger-color)";
  };

  // Updated grade letter for 0-50 scale
  const getGradeLetter = (score) => {
    if (score >= 84) return "A";
    if (score >= 76) return "B";
    if (score >= 67) return "C";
    if (score >= 50) return "D";
    return "F";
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
            style={{ backgroundColor: "var(--border-color)", width: "40%" }}
          ></div>
          <div
            className="h-20 rounded"
            style={{ backgroundColor: "var(--border-color)" }}
          ></div>
        </div>
      </div>
    );
  }

  if (error) {
    return null;
  }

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
        📊 {t("evaluation.projectEvaluation", language)}
      </h3>

      {!evaluation ? (
        <div
          className="text-center py-8"
          style={{ color: "var(--text-color-secondary)" }}
        >
          <p className="text-4xl mb-3">📭</p>
          <p>{t("evaluation.noData", language)}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Main Evaluation Card */}
          <div
            className="p-4 rounded-lg transition-all duration-300 hover:shadow-lg"
            style={{
              backgroundColor: "var(--bg-light)",
              border: "1px solid var(--border-color)",
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <h4
                  className="font-semibold mb-2 text-lg"
                  style={{ color: "var(--text-color)" }}
                >
                  {evaluation.projectTitle}
                </h4>
                <div
                  className="text-sm space-y-2 mb-4"
                  style={{ color: "var(--text-color-secondary)" }}
                >
                  <p>
                    <strong>{t("evaluation.supervisorName", language)}:</strong>{" "}
                    {evaluation.supervisorName}
                  </p>
                  {evaluation.createdAt && (
                    <p>
                      <strong>{t("common.date", language)}:</strong>{" "}
                      {new Date(evaluation.createdAt).toLocaleDateString(
                        language === "ar" ? "ar-EG" : "en-US",
                        {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        },
                      )}
                    </p>
                  )}
                </div>

                {/* Evaluation Text */}
                {evaluation.evaluationText && (
                  <div
                    className="mt-4 p-3 rounded-lg"
                    style={{
                      backgroundColor: "var(--bg-color)",
                      borderRight:
                        language === "ar"
                          ? "3px solid var(--primary-color)"
                          : "none",
                      borderLeft:
                        language === "en"
                          ? "3px solid var(--primary-color)"
                          : "none",
                    }}
                  >
                    <p
                      className="text-sm font-semibold mb-2"
                      style={{ color: "var(--text-color)" }}
                    >
                      {t("evaluation.evaluationText", language)}:
                    </p>
                    <p
                      className="text-sm"
                      style={{ color: "var(--text-color-secondary)" }}
                    >
                      {evaluation.evaluationText}
                    </p>
                  </div>
                )}

                {/* Strengths */}
                {evaluation.strengths && (
                  <div
                    className="mt-3 p-3 rounded-lg"
                    style={{
                      backgroundColor: "var(--bg-color)",
                      borderRight:
                        language === "ar"
                          ? "3px solid var(--success-color)"
                          : "none",
                      borderLeft:
                        language === "en"
                          ? "3px solid var(--success-color)"
                          : "none",
                    }}
                  >
                    <p
                      className="text-sm font-semibold mb-2"
                      style={{ color: "var(--success-color)" }}
                    >
                      ✅ {t("evaluation.strengths", language)}:
                    </p>
                    <p
                      className="text-sm"
                      style={{ color: "var(--text-color-secondary)" }}
                    >
                      {evaluation.strengths}
                    </p>
                  </div>
                )}

                {/* Weaknesses */}
                {evaluation.weaknesses && (
                  <div
                    className="mt-3 p-3 rounded-lg"
                    style={{
                      backgroundColor: "var(--bg-color)",
                      borderRight:
                        language === "ar"
                          ? "3px solid var(--danger-color)"
                          : "none",
                      borderLeft:
                        language === "en"
                          ? "3px solid var(--danger-color)"
                          : "none",
                    }}
                  >
                    <p
                      className="text-sm font-semibold mb-2"
                      style={{ color: "var(--danger-color)" }}
                    >
                      ⚠️ {t("evaluation.weaknesses", language)}:
                    </p>
                    <p
                      className="text-sm"
                      style={{ color: "var(--text-color-secondary)" }}
                    >
                      {evaluation.weaknesses}
                    </p>
                  </div>
                )}

                {/* Recommendations */}
                {evaluation.recommendations && (
                  <div
                    className="mt-3 p-3 rounded-lg"
                    style={{
                      backgroundColor: "var(--bg-color)",
                      borderRight:
                        language === "ar" ? "3px solid #f59e0b" : "none",
                      borderLeft:
                        language === "en" ? "3px solid #f59e0b" : "none",
                    }}
                  >
                    <p
                      className="text-sm font-semibold mb-2"
                      style={{ color: "#f59e0b" }}
                    >
                      💡 {t("evaluation.recommendations", language)}:
                    </p>
                    <p
                      className="text-sm"
                      style={{ color: "var(--text-color-secondary)" }}
                    >
                      {evaluation.recommendations}
                    </p>
                  </div>
                )}
              </div>

              {/* Score Circle */}
              <div className="flex flex-col items-center gap-3 min-w-fit">
                <div
                  className="w-24 h-24 rounded-full flex flex-col items-center justify-center font-bold"
                  style={{
                    backgroundColor: `${getGradeColor(evaluation.overallScore)}20`,
                    color: getGradeColor(evaluation.overallScore),
                    border: `3px solid ${getGradeColor(evaluation.overallScore)}`,
                  }}
                >
                  <span className="text-3xl">{evaluation.overallScore}</span>
                  <span className="text-xs">/ 100</span>
                </div>
                <div
                  className="px-3 py-1 rounded-full text-sm font-semibold"
                  style={{
                    backgroundColor: getGradeColor(evaluation.overallScore),
                    color: "white",
                  }}
                >
                  {getGradeLetter(evaluation.overallScore)}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReceivedMarksSection;
