import React, { useState, useEffect } from "react";
import { FaTimes, FaSave } from "react-icons/fa";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AdminService } from "../../../../services";
import "../../../../assets/styles/Components/AnnouncemntsModel.css";
import { toast } from "react-toastify";
import { useSelector } from "react-redux";
const UpdateComplaintModal = ({ isOpen, onClose, complaint }) => {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
    status: complaint?.status || "0",
    adminNotes: complaint?.adminNotes || "",
  });

  const { token } = useSelector((state) => state.auth);
  useEffect(() => {
    if (complaint) {
      setFormData({
        status: String(complaint.status) || "0",
        adminNotes: complaint.adminNotes || "",
      });
    }
  }, [complaint]);

  const updateComplaintMutation = useMutation({
    // Destructure both the ID and the data object from the mutate call
    mutationFn: ({ complaintId, payload }) =>
      AdminService.UpdateComplaintStatus(complaintId, payload),

    onSuccess: () => {
      queryClient.invalidateQueries(["complaints"]);
      onClose();
      toast.success("تم تحديث حالة الشكوى بنجاح");
    },
    onError: (error) => {
      console.error("Error updating complaint:", error);
      // It's better to show the server error message if available
      const msg = error.response?.data?.message || "حدث خطأ أثناء التحديث";
      toast.error(msg);
    },
    enabled: !!token,
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!complaint?.id) return;

    const payload = {
      status: parseInt(formData.status),
      adminNotes: formData.adminNotes.trim(),
    };

    // FIX: Change 'data' to 'payload' to match your mutationFn
    updateComplaintMutation.mutate({
      complaintId: complaint.id,
      payload: payload,
    });
  };
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>تحديث حالة الشكوى</h3>
          <button className="close-btn" onClick={onClose} type="button">
            <FaTimes />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          {/* عرض معلومات الشكوى */}
          <div
            className="complaint-info"
            style={{
              background: "var(--bg-light)",
              padding: "15px",
              borderRadius: "8px",
              marginBottom: "20px",
            }}
          >
            <h4 style={{ marginBottom: "10px", color: "var(--text-color)" }}>
              {complaint?.title}
            </h4>
            <p
              style={{
                fontSize: "14px",
                color: "var(--text-color-secondary)",
                marginBottom: "5px",
              }}
            >
              <strong>المرسل:</strong> {complaint?.authorName} (
              {complaint?.authorEmail})
            </p>
            <p
              style={{
                fontSize: "14px",
                color: "var(--text-color-secondary)",
              }}
            >
              <strong>رقم الشكوى:</strong> #{complaint?.id}
            </p>
          </div>

          <hr />

          {/* حقل الحالة */}
          <div className="form-group">
            <label>
              حالة الشكوى <span style={{ color: "red" }}>*</span>
            </label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              required
              className="form-input"
              style={{
                padding: "10px",
                fontSize: "14px",
                background: "var(--bg-color)",
                color: "var(--text-color)",
                border: "1px solid var(--border-color)",
              }}
            >
              <option value="">-----------</option>
              <option value="1">قيد الانتظار</option>
              <option value="2">محلولة</option>
              <option value="3">مرفوضة</option>
            </select>
          </div>

          {/* حقل ملاحظات الأدمن */}
          <div className="form-group">
            <label>ملاحظات الأدمن</label>
            <textarea
              name="adminNotes"
              value={formData.adminNotes}
              onChange={handleChange}
              className="form-input"
              rows="5"
              placeholder="أضف ملاحظاتك أو تعليقاتك حول الشكوى..."
              style={{
                background: "var(--bg-color)",
                color: "var(--text-color)",
                border: "1px solid var(--border-color)",
              }}
            />
            <small
              style={{
                display: "block",
                marginTop: "5px",
                color: "var(--text-color-secondary)",
              }}
            >
              ستكون الملاحظات مرئية لصاحب الشكوى
            </small>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn-secondary"
              onClick={onClose}
              disabled={updateComplaintMutation.isPending}
            >
              إلغاء
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={updateComplaintMutation.isPending}
              style={{
                opacity: updateComplaintMutation.isPending ? 0.6 : 1,
                cursor: updateComplaintMutation.isPending
                  ? "not-allowed"
                  : "pointer",
              }}
            >
              {updateComplaintMutation.isPending ? (
                "جاري الحفظ..."
              ) : (
                <>
                  <FaSave className="icon-ml" /> حفظ التغييرات
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateComplaintModal;
