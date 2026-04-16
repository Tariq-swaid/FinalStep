import React from "react";
import "./RestractionModel.css";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AdminService } from "../../../../services";
import { toast } from "react-toastify";

const ActiveUserModal = ({ isOpen, onClose, user }) => {
  const queryClient = useQueryClient();

  const ActiveUser = useMutation({
    mutationFn: (userId) => AdminService.ActiveUser(userId),
    onSuccess: (data) => {
      console.log("User activated successfully:", data);
      toast.success("تم تفعيل المستخدم بنجاح");
      queryClient.invalidateQueries({ queryKey: ["admin-users"] });
      queryClient.invalidateQueries({ queryKey: ["GetAllUsers"] });
      onClose();
    },
    onError: (error) => {
      console.error("Error activating user:", error);
      toast.error(error?.message || "فشل في تفعيل المستخدم");
    },
  });

  if (!isOpen) return null;

  const handleConfirm = () => {
    if (user?.id) {
      ActiveUser.mutate(user.id);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>تفعيل حساب المستخدم</h2>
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
            <p style={{ color: "var(--danger-color)", fontWeight: "bold" }}>
              ⚠️ هذا المستخدم مقيد حالياً
            </p>
          </div>

          <div className="warning-message">
            <p>✅ تفعيل الحساب سيسمح للمستخدم بتسجيل الدخول مرة أخرى.</p>
          </div>
        </div>

        <div className="modal-footer">
          <button
            className="btn-cancel"
            onClick={onClose}
            disabled={ActiveUser.isPending}
          >
            إلغاء
          </button>
          <button
            onClick={handleConfirm}
            disabled={ActiveUser.isPending}
            className="
    bg-[var(--success-color)] 
    text-white 
    px-6 py-2.5 
    rounded-lg 
    font-bold 
    shadow-md 
    transition-all duration-200 
    hover:brightness-110 hover:shadow-lg 
    active:scale-95 
    disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none
    flex items-center justify-center gap-2
  "
          >
            {ActiveUser.isPending ? (
              <>
                {/* Optional: Add a simple spinner SVG here if you like */}
                <span className="animate-pulse">جاري التفعيل...</span>
              </>
            ) : (
              "تفعيل الحساب"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ActiveUserModal;
