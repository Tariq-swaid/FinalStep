import React, { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { ComplaintService } from "../../services";
import { useLanguage } from "../../hooks/useLanguage";
import {
  FaTimes,
  FaExclamationCircle,
  FaSave,
  FaSpinner,
} from "react-icons/fa";
import "./ComplaintModal.css";
import { toast } from "react-toastify";
const ComplaintModal = ({ isOpen, onClose, initialData = null }) => {
  const queryClient = useQueryClient();
  const { t } = useLanguage();
  const [title, setTitle] = useState(initialData?.title || "");
  const [description, setDescription] = useState(
    initialData?.description || ""
  );
  const [priority, setPriority] = useState(initialData?.priority || "Low");
  const [errors, setErrors] = useState({});

  // Submit complaint mutation
  const submitMutation = useMutation({
    mutationFn: (data) => ComplaintService.CreateComplaint(data),
    onSuccess: (response) => {
      if (response.success) {
        toast.success(t("complaints.submitSuccess"));
        queryClient.invalidateQueries(["complaints"]);
        resetForm();
        onClose();
      } else if (response.errors) {
        setErrors(response.errors);
      }
    },
    onError: (error) => {
      toast.error(`${t("complaints.submitError")}: ${error.message}`);
    },
  });

  const resetForm = () => {
    setTitle("");
    setDescription("");
    setPriority("Low");
    setErrors({});
  };

  const validateForm = () => {
    const newErrors = {};

    if (!title.trim()) {
      newErrors.title = [t("complaints.titleRequired")];
    } else if (title.length < 3) {
      newErrors.title = [t("complaints.titleMinLength")];
    }

    if (!description.trim()) {
      newErrors.description = [t("complaints.descriptionRequired")];
    } else if (description.length < 10) {
      newErrors.description = [t("complaints.descriptionMinLength")];
    }

    if (!priority) {
      newErrors.priority = [t("complaints.priorityRequired")];
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      submitMutation.mutate({
        title: title.trim(),
        description: description.trim(),
        priority,
      });
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority?.toLowerCase()) {
      case "high":
        return "#ef4444";
      case "medium":
        return "#f59e0b";
      case "low":
        return "#3b82f6";
      default:
        return "#6b7280";
    }
  };

  if (!isOpen) return null;

  return (
    <div className="complaint-modal-overlay" onClick={onClose}>
      <div
        className="complaint-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="complaint-modal-header">
          <div className="modal-title-section">
            <FaExclamationCircle className="modal-title-icon" />
            <h2>{t("complaints.createNew")}</h2>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <FaTimes />
          </button>
        </div>

        {/* Body */}
        <div className="complaint-modal-body">
          <form onSubmit={handleSubmit}>
            {/* Title Field */}
            <div className="form-group">
              <label htmlFor="title">
                {t("complaints.titleLabel")} <span className="required">*</span>
              </label>
              <input
                type="text"
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={`form-input ${errors.title ? "error" : ""}`}
                placeholder={t("complaints.titlePlaceholder")}
                maxLength="200"
              />
              {errors.title && (
                <span className="error-message">{errors.title[0]}</span>
              )}
              <span className="char-count">{title.length}/200</span>
            </div>

            {/* Description Field */}
            <div className="form-group">
              <label htmlFor="description">
                {t("complaints.descriptionLabel")}{" "}
                <span className="required">*</span>
              </label>
              <textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className={`form-textarea ${errors.description ? "error" : ""}`}
                rows="6"
                placeholder={t("complaints.descriptionPlaceholder")}
                maxLength="1000"
              />
              {errors.description && (
                <span className="error-message">{errors.description[0]}</span>
              )}
              <span className="char-count">{description.length}/1000</span>
            </div>

            {/* Priority Field */}
            <div className="form-group">
              <label htmlFor="priority">
                <FaExclamationCircle
                  style={{ color: getPriorityColor(priority) }}
                />
                {t("complaints.priority")} <span className="required">*</span>
              </label>
              <select
                id="priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className={`form-select ${errors.priority ? "error" : ""}`}
              >
                <option value="Low">{t("complaints.priorityLow")}</option>
                <option value="Medium">{t("complaints.priorityMedium")}</option>
                <option value="High">{t("complaints.priorityHigh")}</option>
              </select>
              {errors.priority && (
                <span className="error-message">{errors.priority[0]}</span>
              )}
            </div>

            {/* Footer Actions */}
            <div className="complaint-modal-footer">
              <button
                type="button"
                className="btn-cancel"
                onClick={() => {
                  resetForm();
                  onClose();
                }}
                disabled={submitMutation.isPending}
              >
                {t("common.cancel")}
              </button>
              <button
                type="submit"
                className="btn-save"
                disabled={submitMutation.isPending}
              >
                {submitMutation.isPending ? (
                  <>
                    <FaSpinner className="spinner" />
                    {t("common.sending")}
                  </>
                ) : (
                  <>
                    <FaSave />
                    {t("complaints.submit")}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ComplaintModal;
