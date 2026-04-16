import React, { useState } from "react";
import { FaTimes, FaPaperPlane } from "react-icons/fa";
import "../../../../assets/styles/Components/AnnouncemntsModel.css";

// Default state matching your JSON structure
const initialFormState = {
  titleAr: "",
  titleEn: "",
  messageAr: "",
  messageEn: "",
  sendToAllUsers: true,
  targetRoles: [], // e.g. ["Student", "Supervisor"]
  targetMajors: [], // e.g. ["CS", "SE"]
  targetSemester: "",
  targetUserIds: "", // kept as string for input, converted to array on submit
  sendEmail: true,
};

const AnnouncemntsModel = ({ handleClose, onSubmit, isLoading }) => {
  const [formData, setFormData] = useState(initialFormState);

  // Mock Options (You should replace these with real data from your system)
  const roleOptions = ["Student", "Supervisor", "Admin"];
  const majorOptions = ["CS", "SE", "AI", "CIS"];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Handle Multi-select for Roles/Majors
  const handleMultiSelect = (e, field) => {
    const value = e.target.value;
    const currentList = formData[field];

    // Toggle value
    let newList;
    if (currentList.includes(value)) {
      newList = currentList.filter((item) => item !== value);
    } else {
      newList = [...currentList, value];
    }

    setFormData((prev) => ({ ...prev, [field]: newList }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Prepare data for API (Convert string IDs to Array)
    const payload = {
      ...formData,
      // Split user IDs by comma if not empty
      targetUserIds: formData.targetUserIds
        ? formData.targetUserIds.split(",").map((id) => id.trim())
        : [],
    };

    onSubmit(payload);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h3>إنشاء إعلان جديد</h3>
          <button className="close-btn" onClick={handleClose}>
            <FaTimes />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="modal-body">
          {/* --- Arabic Content --- */}
          <h4 className="section-title">المحتوى بالعربية</h4>
          <div className="form-group">
            <label>العنوان (AR)</label>
            <input
              type="text"
              name="titleAr"
              value={formData.titleAr}
              onChange={handleChange}
              required
              className="form-input"
              placeholder="عنوان الإعلان"
            />
          </div>
          <div className="form-group">
            <label>الرسالة (AR)</label>
            <textarea
              name="messageAr"
              value={formData.messageAr}
              onChange={handleChange}
              required
              className="form-input"
              rows="3"
              placeholder="تفاصيل الإعلان..."
            />
          </div>

          <hr />

          {/* --- English Content --- */}
          <h4 className="section-title">English Content</h4>
          <div className="form-group" dir="ltr">
            <label>Title (EN)</label>
            <input
              type="text"
              name="titleEn"
              value={formData.titleEn}
              onChange={handleChange}
              required
              className="form-input"
              placeholder="Announcement Title"
            />
          </div>
          <div className="form-group" dir="ltr">
            <label>Message (EN)</label>
            <textarea
              name="messageEn"
              value={formData.messageEn}
              onChange={handleChange}
              required
              className="form-input"
              rows="3"
              placeholder="Announcement Details..."
            />
          </div>

          <hr />

          {/* --- Targeting Settings --- */}
          <h4 className="section-title">إعدادات الإرسال</h4>

          <div className="checkbox-group">
            <label>
              <input
                type="checkbox"
                name="sendToAllUsers"
                checked={formData.sendToAllUsers}
                onChange={handleChange}
              />
              <span>إرسال لجميع المستخدمين (Broadcast)</span>
            </label>
          </div>

          {/* Show specific targeting only if "Send to All" is FALSE */}
          {!formData.sendToAllUsers && (
            <div className="targeting-options animate-fade-in">
              <div className="form-group">
                <label>تحديد الأدوار (Roles)</label>
                <div className="tags-container">
                  {roleOptions.map((role) => (
                    <button
                      key={role}
                      type="button"
                      value={role}
                      onClick={(e) => handleMultiSelect(e, "targetRoles")}
                      className={`tag-btn ${
                        formData.targetRoles.includes(role) ? "active" : ""
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label>تحديد التخصصات (Majors)</label>
                <div className="tags-container">
                  {majorOptions.map((major) => (
                    <button
                      key={major}
                      type="button"
                      value={major}
                      onClick={(e) => handleMultiSelect(e, "targetMajors")}
                      className={`tag-btn ${
                        formData.targetMajors.includes(major) ? "active" : ""
                      }`}
                    >
                      {major}
                    </button>
                  ))}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>الفصل الدراسي</label>
                  <input
                    type="date"
                    name="targetSemester"
                    value={formData.targetSemester}
                    onChange={handleChange}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>مستخدمين محددين (User IDs)</label>
                <input
                  type="text"
                  name="targetUserIds"
                  value={formData.targetUserIds}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="ID1, ID2, ID3 (افصل بينهم بفاصلة)"
                />
              </div>
            </div>
          )}

          <div className="checkbox-group">
            <label>
              <input
                type="checkbox"
                name="sendEmail"
                checked={formData.sendEmail}
                onChange={handleChange}
              />
              <span>إرسال إشعار عبر البريد الإلكتروني أيضاً</span>
            </label>
          </div>

          <div className="modal-footer">
            <button
              type="button"
              className="btn-secondary"
              onClick={handleClose}
            >
              إلغاء
            </button>
            <button type="submit" className="btn-primary" disabled={isLoading}>
              {isLoading ? (
                "جاري الإرسال..."
              ) : (
                <>
                  <FaPaperPlane className="icon-ml" /> نشر الإعلان
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AnnouncemntsModel;
