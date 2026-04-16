import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { EvaluationService } from "../../services";
import { useLanguage } from "../../hooks/useLanguage";
import { ChevronLeft, ChevronRight, Award, FileText } from "lucide-react";

const SupervisorEvaluationsSection = () => {
    const { t, language } = useLanguage();
    const [currentPage, setCurrentPage] = useState(1);

    const { data: evaluationsData, isLoading, error } = useQuery({
        queryKey: ["supervisorEvaluations", currentPage],
        queryFn: () => EvaluationService.GetSupervisorEvaluations(currentPage, 10),
    });

    const getGradeColor = (score) => {
        if (score >= 45) return "var(--success-color)";
        if (score >= 40) return "var(--primary-color)";
        if (score >= 35) return "#f59e0b";
        if (score >= 30) return "#f97316";
        return "var(--danger-color)";
    };

    const getGradeLetter = (score) => {
        if (score >= 45) return "A";
        if (score >= 40) return "B";
        if (score >= 35) return "C";
        if (score >= 30) return "D";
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
        return (
            <div
                className="p-6 rounded-lg"
                style={{
                    backgroundColor: "var(--status-rejected-bg)",
                    border: "1px solid var(--status-rejected-border)",
                    color: "var(--status-rejected-text)",
                }}
            >
                {t('common.errorLoadingData')}
            </div>
        );
    }

    const evaluations = evaluationsData?.items || [];
    const totalPages = evaluationsData?.totalPages || 1;

    return (
        <div
            className="p-6 rounded-lg"
            style={{
                backgroundColor: "var(--card-bg)",
                border: "1px solid var(--border-color)",
            }}
        >
            <div className="flex items-center gap-3 mb-6">
                <div className="p-3 bg-[var(--primary-color)] rounded-lg">
                    <Award className="w-5 h-5 text-white" />
                </div>
                <h3
                    className="text-xl font-bold"
                    style={{ color: "var(--text-color)" }}
                >
                    {t('evaluation.projectEvaluations', language) || 'Project Evaluations'}
                </h3>
                <span
                    className="ml-auto px-3 py-1 rounded-full text-sm font-medium"
                    style={{
                        backgroundColor: "var(--primary-color)",
                        color: "white",
                    }}
                >
                    {evaluationsData?.totalItems || 0}
                </span>
            </div>

            {evaluations.length === 0 ? (
                <div
                    className="text-center py-8"
                    style={{ color: "var(--text-color-secondary)" }}
                >
                    <p className="text-4xl mb-3">📭</p>
                    <p>{t('evaluation.noData', language)}</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {evaluations.map((evaluation) => (
                        <div
                            key={evaluation.id}
                            className="p-4 rounded-lg border border-[var(--border-color)] hover:shadow-md transition-shadow"
                            style={{
                                backgroundColor: "var(--bg-light)",
                            }}
                        >
                            <div className="flex items-start justify-between gap-4 mb-3">
                                <div className="flex-1 min-w-0">
                                    <h4
                                        className="font-semibold text-lg truncate"
                                        style={{ color: "var(--text-color)" }}
                                    >
                                        {evaluation.projectTitle}
                                    </h4>
                                    <p
                                        className="text-sm"
                                        style={{ color: "var(--text-color-secondary)" }}
                                    >
                                        {new Date(evaluation.createdAt).toLocaleDateString(
                                            language === 'ar' ? "ar-EG" : "en-US",
                                            {
                                                year: "numeric",
                                                month: "long",
                                                day: "numeric",
                                            }
                                        )}
                                    </p>
                                </div>
                                <div className="flex flex-col items-center gap-2 min-w-fit">
                                    <div
                                        className="w-16 h-16 rounded-full flex flex-col items-center justify-center font-bold text-sm"
                                        style={{
                                            backgroundColor: `${getGradeColor(evaluation.overallScore)}20`,
                                            color: getGradeColor(evaluation.overallScore),
                                            border: `3px solid ${getGradeColor(evaluation.overallScore)}`,
                                        }}
                                    >
                                        <span>{evaluation.overallScore}</span>
                                        <span className="text-xs">/ 50</span>
                                    </div>
                                    <span
                                        className="px-2 py-1 rounded-full text-xs font-semibold"
                                        style={{
                                            backgroundColor: getGradeColor(evaluation.overallScore),
                                            color: "white",
                                        }}
                                    >
                                        {getGradeLetter(evaluation.overallScore)}
                                    </span>
                                </div>
                            </div>

                            {/* Evaluation Text */}
                            {evaluation.evaluationText && (
                                <div
                                    className="mb-3 p-3 rounded-lg"
                                    style={{
                                        backgroundColor: "var(--bg-color)",
                                        borderRight: language === 'ar' ? "3px solid var(--primary-color)" : "none",
                                        borderLeft: language === 'en' ? "3px solid var(--primary-color)" : "none",
                                    }}
                                >
                                    <p
                                        className="text-sm font-semibold mb-1 flex items-center gap-2"
                                        style={{ color: "var(--text-color)" }}
                                    >
                                        <FileText className="w-4 h-4" />
                                        {t('evaluation.evaluationText', language)}:
                                    </p>
                                    <p
                                        className="text-sm line-clamp-3"
                                        style={{ color: "var(--text-color-secondary)" }}
                                    >
                                        {evaluation.evaluationText}
                                    </p>
                                </div>
                            )}

                            {/* Strengths, Weaknesses, Recommendations in compact view */}
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm">
                                {evaluation.strengths && (
                                    <div
                                        className="p-2 rounded-lg"
                                        style={{
                                            backgroundColor: "var(--bg-color)",
                                            borderRight: language === 'ar' ? "2px solid var(--success-color)" : "none",
                                            borderLeft: language === 'en' ? "2px solid var(--success-color)" : "none",
                                        }}
                                    >
                                        <p
                                            className="font-semibold mb-1"
                                            style={{ color: "var(--success-color)" }}
                                        >
                                            ✅ {t('evaluation.strengths', language)}
                                        </p>
                                        <p
                                            className="line-clamp-2"
                                            style={{ color: "var(--text-color-secondary)" }}
                                        >
                                            {evaluation.strengths}
                                        </p>
                                    </div>
                                )}

                                {evaluation.weaknesses && (
                                    <div
                                        className="p-2 rounded-lg"
                                        style={{
                                            backgroundColor: "var(--bg-color)",
                                            borderRight: language === 'ar' ? "2px solid var(--danger-color)" : "none",
                                            borderLeft: language === 'en' ? "2px solid var(--danger-color)" : "none",
                                        }}
                                    >
                                        <p
                                            className="font-semibold mb-1"
                                            style={{ color: "var(--danger-color)" }}
                                        >
                                            ⚠️ {t('evaluation.weaknesses', language)}
                                        </p>
                                        <p
                                            className="line-clamp-2"
                                            style={{ color: "var(--text-color-secondary)" }}
                                        >
                                            {evaluation.weaknesses}
                                        </p>
                                    </div>
                                )}

                                {evaluation.recommendations && (
                                    <div
                                        className="p-2 rounded-lg"
                                        style={{
                                            backgroundColor: "var(--bg-color)",
                                            borderRight: language === 'ar' ? "2px solid #f59e0b" : "none",
                                            borderLeft: language === 'en' ? "2px solid #f59e0b" : "none",
                                        }}
                                    >
                                        <p
                                            className="font-semibold mb-1"
                                            style={{ color: "#f59e0b" }}
                                        >
                                            💡 {t('evaluation.recommendations', language)}
                                        </p>
                                        <p
                                            className="line-clamp-2"
                                            style={{ color: "var(--text-color-secondary)" }}
                                        >
                                            {evaluation.recommendations}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="flex items-center justify-between mt-6 pt-6 border-t border-[var(--border-color)]">
                            <button
                                onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                                disabled={currentPage === 1}
                                className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                style={{
                                    backgroundColor:
                                        currentPage === 1
                                            ? "var(--disabled-bg)"
                                            : "var(--primary-color)",
                                    color: currentPage === 1 ? "var(--text-color-secondary)" : "white",
                                }}
                            >
                                <ChevronLeft className="w-4 h-4" />
                                {t('common.previous', language)}
                            </button>

                            <span
                                className="px-4 py-2"
                                style={{ color: "var(--text-color)" }}
                            >
                                {t('common.page', language)} {currentPage} {t('common.of', language)} {totalPages}
                            </span>

                            <button
                                onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                                disabled={currentPage === totalPages}
                                className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                style={{
                                    backgroundColor:
                                        currentPage === totalPages
                                            ? "var(--disabled-bg)"
                                            : "var(--primary-color)",
                                    color: currentPage === totalPages ? "var(--text-color-secondary)" : "white",
                                }}
                            >
                                {t('common.next', language)}
                                <ChevronRight className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default SupervisorEvaluationsSection;
