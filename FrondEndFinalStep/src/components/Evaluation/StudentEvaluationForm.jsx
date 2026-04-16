import React, { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { RatingService, StudentService } from "../../services";
import { toast } from "react-toastify";
import useLanguage from "../../hooks/useLanguage";

const StudentEvaluationForm = ({ project, onSuccess }) => {
    const { t } = useLanguage();
    const [rating, setRating] = useState(0);
    const [hoveredRating, setHoveredRating] = useState(0);
    const [comment, setComment] = useState("");

    // Check if project is complete
    const isProjectComplete = project?.statusId === 3 || project?.statusId === 4;


    // Submit evaluation mutation
    const submitEvaluationMutation = useMutation({
        mutationFn: (data) => RatingService.sendRating({
            projectId: data.projectId,
            SupervisorId: data.supervisorId,
            score: data.rating,
            note: data.comment
        }
        ),
        onSuccess: () => {
            toast.success(t('messages.evaluationSubmittedSuccessfully'));
            setRating(0);
            setComment("");
            if (onSuccess) onSuccess();
        },
        onError: (error) => {
            toast.error(error?.message || t('messages.errorSubmittingEvaluation'));
        },
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        if (rating === 0) {
            toast.warning(t('messages.pleaseSelectRating'));
            return;
        }

        submitEvaluationMutation.mutate({
            projectId: project.id,
            supervisorId: project.supervisorId,
            rating,
            comment: comment.trim(),
        });
    };

    const isDisabled = !isProjectComplete || submitEvaluationMutation.isPending;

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
                {t('evaluation.supervisorRating')}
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
                    ⏳ {t('evaluation.cannotRateUnfinished')}
                </div>
            )}


            <form onSubmit={handleSubmit} className={isDisabled ? "opacity-50" : ""}>
                {/* Rating Stars */}
                <div className="mb-6">
                    <label
                        className="block mb-3 font-semibold"
                        style={{ color: "var(--text-color)" }}
                    >
                        {t('evaluation.rating')} <span style={{ color: "var(--danger-color)" }}>*</span>
                    </label>
                    <div className="flex gap-2" dir="ltr">
                        {[1, 2, 3, 4, 5].map((star) => (
                            <button
                                key={star}
                                type="button"
                                disabled={isDisabled}
                                onClick={() => setRating(star)}
                                onMouseEnter={() => !isDisabled && setHoveredRating(star)}
                                onMouseLeave={() => setHoveredRating(0)}
                                className="text-4xl transition-all duration-200 hover:scale-110"
                                style={{
                                    color:
                                        star <= (hoveredRating || rating)
                                            ? "#fbbf24"
                                            : "var(--border-color)",
                                    cursor: isDisabled ? "not-allowed" : "pointer",
                                }}
                            >
                                ★
                            </button>
                        ))}
                    </div>
                    <p
                        className="mt-2 text-sm"
                        style={{ color: "var(--text-color-secondary)" }}
                    >
                        {rating === 0 && t('evaluation.selectRating')}
                        {rating === 1 && t('evaluation.veryPoor')}
                        {rating === 2 && t('evaluation.poor')}
                        {rating === 3 && t('evaluation.average')}
                        {rating === 4 && t('evaluation.good')}
                        {rating === 5 && t('evaluation.excellent')}
                    </p>
                </div>

                {/* Comment */}
                <div className="mb-6">
                    <label
                        className="block mb-3 font-semibold"
                        style={{ color: "var(--text-color)" }}
                    >
                        {t('evaluation.additionalNotes')}
                    </label>
                    <textarea
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        disabled={isDisabled}
                        rows={4}
                        maxLength={500}
                        placeholder={t('evaluation.shareOpinion')}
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
                        {comment.length}/500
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
                            : "var(--btn-primary-bg)",
                        color: "var(--btn-primary-text)",
                        cursor: isDisabled ? "not-allowed" : "pointer",
                        opacity: isDisabled ? 0.6 : 1,
                    }}
                >
                    {submitEvaluationMutation.isPending ? t('messages.sending') : t('evaluation.submit')}
                </button>
            </form>
        </div>
    );
};

export default StudentEvaluationForm;