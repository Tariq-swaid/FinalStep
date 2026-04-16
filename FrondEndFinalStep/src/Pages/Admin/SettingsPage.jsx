import React from "react";
import { ContentHeader } from "../AdminDashboard/components";

const SettingsPage = () => {
  return (
    <>
      <div className="content-section animate-slide-up">
        <div className="section-header">
          <h2>إعدادات النظام</h2>
        </div>

        <div className="settings-container" style={{ padding: "20px 0" }}>
          {/* General Settings */}
          <div className="setting-group">
            <h3>الإعدادات العامة</h3>
            <div className="setting-item">
              <label>اسم النظام</label>
              <input
                type="text"
                className="form-control"
                defaultValue="نظام إدارة المشاريع"
              />
            </div>
            <div className="setting-item" style={{ marginTop: "15px" }}>
              <label>البريد الإلكتروني للإشعارات</label>
              <input
                type="email"
                className="form-control"
                defaultValue="admin@example.com"
              />
            </div>
          </div>

          {/* Notification Settings */}
          <div className="setting-group" style={{ marginTop: "30px" }}>
            <h3>إعدادات الإشعارات</h3>
            <div className="setting-item">
              <label>
                <input type="checkbox" defaultChecked /> إرسال إشعارات البريد
                الإلكتروني
              </label>
            </div>
            <div className="setting-item" style={{ marginTop: "10px" }}>
              <label>
                <input type="checkbox" defaultChecked /> إشعارات المشاريع
                الجديدة
              </label>
            </div>
            <div className="setting-item" style={{ marginTop: "10px" }}>
              <label>
                <input type="checkbox" /> إشعارات الشكاوي
              </label>
            </div>
          </div>

          {/* Save Button */}
          <div style={{ marginTop: "30px" }}>
            <button className="btn-primary-custom">حفظ التغييرات</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default SettingsPage;
