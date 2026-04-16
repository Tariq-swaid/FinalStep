import React, { useState } from "react";
import "./RestractionModel.css";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AdminService } from "../../../../services";
import { toast } from "react-toastify";

const RestractionModel = ({ isOpen, onClose, user }) => {
  const [reason, setReason] = useState("");
  const queryClient = useQueryClient();

  const restrictMutation = useMutation({
    mutationFn: ({ userId, reason }) =>
      AdminService.RestrictUser(userId, { reason }),
    onSuccess: (data) => {
      console.log("User restricted successfully:", data);
      toast.success("تم تقييد المستخدم بنجاح");
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
      queryClient.invalidateQueries({ queryKey: ["GetAllUsers"] });
      setReason("");
      onClose();
    },
    onError: (error) => {
      console.error("Error restricting user:", error);
      toast.error(error?.message || "فشل في تقييد المستخدم");
    },
  });

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (!reason.trim()) {
      toast.warning("الرجاء إدخال سبب التقييد");
      return;
    }

    if (user?.id) {
      restrictMutation.mutate({ userId: user.id, reason: reason.trim() });
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>تقييد حساب المستخدم</h2>
          <button className="close-btn" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="modal-body">
          <div className="user-info">
            <p>
              <strong>المستخدم:</strong> {user?.name}
            </p>
            <p>
              <strong>البريد الإلكتروني:</strong> {user?.email}
            </p>
          </div>

          <div className="reason-input">
            <label htmlFor="reason">سبب التقييد:</label>
            <textarea
              id="reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="اكتب سبب تقييد المستخدم..."
              rows="4"
            />
          </div>

          <div className="warning-message">
            <p>ℹ️ تقييد الحساب سيمنع المستخدم من تسجيل الدخول مؤقتاً.</p>
          </div>
        </div>

        <div className="modal-footer">
          <button
            className="btn-cancel"
            onClick={onClose}
            disabled={restrictMutation.isPending}
          >
            إلغاء
          </button>
          <button
            className="btn-confirm btn-warning"
            onClick={handleConfirm}
            disabled={!reason.trim() || restrictMutation.isPending}
          >
            {restrictMutation.isPending ? "جاري التقييد..." : "تقييد الحساب"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default RestractionModel;
