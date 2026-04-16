import React, { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { EvaluationService } from "../../services";
import { toast } from "react-toastify";
import { useLanguage } from "../../hooks/useLanguage";
import { useSelector } from "react-redux";

const SupervisorMarkingForm = ({ project, onSuccess }) => {
    const { t, language } = useLanguage();
    const token = useSelector((state) => state.auth.token);
    const queryClient = useQueryClient();

    // Form state
    const [overallScore, setOverallScore] = useState("");
    const [evaluationText, setEvaluationText] = useState("");
    const [strengths, setStrengths] = useState("");
    const [weaknesses, setWeaknesses] = useState("");
    const [recommendations, setRecommendations] = useState("");

    // Check if project is complete
    const isProjectComplete = project?.statusId === 4 || project?.statusId === 3;

    // Check if already evaluated for this project
    const { data: existingEvaluation, isLoading: checkingEvaluation } = useQuery({
        queryKey: ["projectEvaluation", project?.id],
        queryFn: () => EvaluationService.GetProjectEvaluation(project?.id),
        enabled: !!project?.id && !!token,
    });

    const hasAlreadyMarked = !!existingEvaluation?.id;

    // Submit evaluation mutation
    const submitEvaluationMutation = useMutation({
        mutationFn: (data) => EvaluationService.CreateEvaluation(data),
        onSuccess: () => {
            toast.success(t('messages.markSubmittedSuccessfully', language));
            resetForm();
            queryClient.invalidateQueries({ queryKey: ["projectEvaluation", project?.id] });
            queryClient.invalidateQueries({ queryKey: ["supervisorEvaluations"] });
            if (onSuccess) onSuccess();
        },
        onError: (error) => {
            console.error("Evaluation submission error:", error);
            toast.error(error?.message || t('messages.errorSubmittingMark', language));
        },
    });

    const resetForm = () => {
        setOverallScore("");
        setEvaluationText("");
        setStrengths("");
        setWeaknesses("");
        setRecommendations("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const numericScore = parseFloat(overallScore);

        // Validation
        if (!overallScore || isNaN(numericScore)) {
            toast.warning(t('evaluation.enterScore', language) || "الرجاء إدخال علامة صحيحة");
            return;
        }

        if (numericScore < 0 || numericScore > 100) {
            toast.warning(t('evaluation.scoreRange', language) || "العلامة يجب أن تكون بين 0 و 50");
            return;
        }

        if (!evaluationText.trim()) {
            toast.warning(t('evaluation.enterEvaluationText', language) || "الرجاء إدخال نص التقييم");
            return;
        }

        submitEvaluationMutation.mutate({
            projectId: project.id,
            evaluationText: evaluationText.trim(),
            strengths: strengths.trim() || null,
            weaknesses: weaknesses.trim() || null,
            recommendations: recommendations.trim() || null,
            overallScore: numericScore,
        });
    };

    const isDisabled = !isProjectComplete || hasAlreadyMarked || submitEvaluationMutation.isPending || checkingEvaluation;

    const getGrade = (scoreValue) => {
        const num = parseFloat(scoreValue);
        if (isNaN(num)) return "";
        if (num >= 84) return "A (ممتاز)";
        if (num >= 76) return "B (جيد جداً)";
        if (num >= 67) return "C (جيد)";
        if (num >= 50) return "D (مقبول)";
        return "F (راسب)";
    };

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
                {t('evaluation.supervisorMarking')}
            </h3>

            {!isProjectComplete && (
                <div
                    className="mb-4 p-4 rounded-lg"
                    style={{
                        backgroundColor: "var(--status-pending-bg)",
                        color: "var(--status-pending-text)",
                        border: "1px solid var(--status-pending-border)",
                    }}
                >
                    {t('evaluation.cannotEvaluateIncomplete', language)}
                </div>
            )}

            {hasAlreadyMarked && (
                <div
                    className="mb-4 p-4 rounded-lg"
                    style={{
                        backgroundColor: "var(--status-accepted-bg)",
                        color: "var(--status-accepted-text)",
                        border: "1px solid var(--status-accepted-border)",
                    }}
                >
                    {t('evaluation.alreadyEvaluated', language)}
                </div>
            )}

            <form onSubmit={handleSubmit} className={isDisabled ? "opacity-50" : ""}>
                {/* Overall Score Input */}
                <div className="mb-6">
                    <label
                        className="block mb-3 font-semibold"
                        style={{ color: "var(--text-color)" }}
                    >
                        {t('evaluation.overallScore', language)} (0-50) <span style={{ color: "var(--danger-color)" }}>*</span>
                    </label>
                    <input
                        type="number"
                        value={overallScore}
                        onChange={(e) => setOverallScore(e.target.value)}
                        disabled={isDisabled}
                        min="0"
                        max="100"
                        step="0.01"
                        placeholder={t('evaluation.enterScore', language) || "أدخل العلامة من 0 إلى 50"}
                        className="w-full p-3 rounded-lg text-lg font-semibold"
                        style={{
                            backgroundColor: "var(--bg-color)",
                            color: "var(--text-color)",
                            border: "2px solid var(--border-color)",
                        }}
                    />
                    {overallScore && !isNaN(parseFloat(overallScore)) && (
                        <div className="mt-3 flex items-center gap-3">
                            <div
                                className="px-4 py-2 rounded-lg font-semibold"
                                style={{
                                    backgroundColor: "var(--primary-color--overlay)",
                                    color: "var(--primary-color)",
                                }}
                            >
                                {getGrade(overallScore)}
                            </div>
                            {parseFloat(overallScore) < 30 && (
                                <span style={{ color: "var(--danger-color)" }}>⚠️</span>
                            )}
                        </div>
                    )}
                </div>

                {/* Evaluation Text */}
                <div className="mb-6">
                    <label
                        className="block mb-3 font-semibold"
                        style={{ color: "var(--text-color)" }}
                    >
                        {t('evaluation.evaluationText', language)} <span style={{ color: "var(--danger-color)" }}>*</span>
                    </label>
                    <textarea
                        value={evaluationText}
                        onChange={(e) => setEvaluationText(e.target.value)}
                        disabled={isDisabled}
                        rows={4}
                        maxLength={5000}
                        placeholder={t('evaluation.enterEvaluationText', language) || "أدخل تقييمك للمشروع"}
                        className="w-full p-3 rounded-lg resize-none"
                        style={{
                            backgroundColor: "var(--bg-color)",
                            color: "var(--text-color)",
                            border: "1px solid var(--border-color)",
                        }}
                    />
                    <p
                        className="mt-1 text-sm text-left"
                        style={{ color: "var(--text-color-secondary)" }}
                    >
                        {evaluationText.length}/5000
                    </p>
                </div>

                {/* Strengths */}
                <div className="mb-6">
                    <label
                        className="block mb-3 font-semibold"
                        style={{ color: "var(--text-color)" }}
                    >
                        {t('evaluation.strengths', language)} ({t('evaluation.optional', language)})
                    </label>
                    <textarea
                        value={strengths}
                        onChange={(e) => setStrengths(e.target.value)}
                        disabled={isDisabled}
                        rows={3}
                        maxLength={2000}
                        placeholder={t('evaluation.enterStrengths', language) || "ما هي نقاط القوة في المشروع؟"}
                        className="w-full p-3 rounded-lg resize-none"
                        style={{
                            backgroundColor: "var(--bg-color)",
                            color: "var(--text-color)",
                            border: "1px solid var(--border-color)",
                        }}
                    />
                    <p
                        className="mt-1 text-sm text-left"
                        style={{ color: "var(--text-color-secondary)" }}
                    >
                        {strengths.length}/2000
                    </p>
                </div>

                {/* Weaknesses */}
                <div className="mb-6">
                    <label
                        className="block mb-3 font-semibold"
                        style={{ color: "var(--text-color)" }}
                    >
                        {t('evaluation.weaknesses', language)} ({t('evaluation.optional', language)})
                    </label>
                    <textarea
                        value={weaknesses}
                        onChange={(e) => setWeaknesses(e.target.value)}
                        disabled={isDisabled}
                        rows={3}
                        maxLength={2000}
                        placeholder={t('evaluation.enterWeaknesses', language) || "ما هي نقاط الضعف في المشروع؟"}
                        className="w-full p-3 rounded-lg resize-none"
                        style={{
                            backgroundColor: "var(--bg-color)",
                            color: "var(--text-color)",
                            border: "1px solid var(--border-color)",
                        }}
                    />
                    <p
                        className="mt-1 text-sm text-left"
                        style={{ color: "var(--text-color-secondary)" }}
                    >
                        {weaknesses.length}/2000
                    </p>
                </div>

                {/* Recommendations */}
                <div className="mb-6">
                    <label
                        className="block mb-3 font-semibold"
                        style={{ color: "var(--text-color)" }}
                    >
                        {t('evaluation.recommendations', language)} ({t('evaluation.optional', language)})
                    </label>
                    <textarea
                        value={recommendations}
                        onChange={(e) => setRecommendations(e.target.value)}
                        disabled={isDisabled}
                        rows={3}
                        maxLength={2000}
                        placeholder={t('evaluation.enterRecommendations', language) || "ما هي توصياتك لتحسين المشروع؟"}
                        className="w-full p-3 rounded-lg resize-none"
                        style={{
                            backgroundColor: "var(--bg-color)",
                            color: "var(--text-color)",
                            border: "1px solid var(--border-color)",
                        }}
                    />
                    <p
                        className="mt-1 text-sm text-left"
                        style={{ color: "var(--text-color-secondary)" }}
                    >
                        {recommendations.length}/2000
                    </p>
                </div>

                {/* Project Info */}
                <div
                    className="mb-6 p-4 rounded-lg"
                    style={{
                        backgroundColor: "var(--bg-light)",
                        border: "1px solid var(--border-color)",
                    }}
                >
                    <h4
                        className="font-semibold mb-2"
                        style={{ color: "var(--text-color)" }}
                    >
                        {t('evaluation.projectInfo', language)}:
                    </h4>
                    <p style={{ color: "var(--text-color-secondary)" }}>
                        <strong>{t('evaluation.projectTitle', language)}:</strong> {project?.title}
                    </p>
                    <p style={{ color: "var(--text-color-secondary)" }}>
                        <strong>{t('evaluation.students', language)}:</strong> {project?.teamMembers?.map(m => m.fullName).join(", ")}
                    </p>
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isDisabled}
                    className="w-full py-3 px-6 rounded-lg font-semibold transition-all duration-300"
                    style={{
                        backgroundColor: isDisabled
                            ? "var(--disabled-bg)"
                            : "var(--btn-success-bg)",
                        color: "var(--btn-success-text)",
                        cursor: isDisabled ? "not-allowed" : "pointer",
                        opacity: isDisabled ? 0.6 : 1,
                    }}
                >
                    {submitEvaluationMutation.isPending ? t('messages.sending', language) : t('evaluation.submitEvaluation', language) || "إرسال التقييم"}
                </button>
            </form>
        </div>
    );
};

export default SupervisorMarkingForm;