import React, { useState, useImperativeHandle, forwardRef } from "react";
import UserRow from "./UserRow";
import RestractionModel from "./Models/RestractionModel";
import ActiveUserModal from "./Models/ActiveUserModal";
import Pagination from "./Pagination";
import { useQuery } from "@tanstack/react-query";
import AdminService from "../../../services/Admin.service";
import { useSelector } from "react-redux";

const UsersTable = forwardRef(({ users, onActionClick }, ref) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isActiveModalOpen, setIsActiveModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRole, setSelectedRole] = useState("all");
  const itemsPerPage = 5;

  const { token } = useSelector((state) => state.auth);

  const getApiRoleParam = (uiFilter) => {
    switch (uiFilter) {
      case "student":
        return "Student";
      case "supervisor":
        return "Supervisor";
      case "doctor":
        return "Supervisor";
      case "admin":
        return "Admin";
      default:
        return "";
    }
  };

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["GetAllUsers", currentPage, itemsPerPage, selectedRole],
    queryFn: () => {
      const apiRole = getApiRoleParam(selectedRole);
      return AdminService.GetAdminUsers(currentPage, itemsPerPage, apiRole);
    },
    enabled: !!token,
    keepPreviousData: true,
  });

  const usersList = data?.data?.items || [];
  const apiMeta = data?.data || {};

  const getArabicRole = (role) => {
    if (!role) return "";
    const lowerRole = role.toLowerCase();
    if (lowerRole.includes("student")) return "طالب";
    if (lowerRole.includes("supervisor")) return "مشرف";
    if (lowerRole.includes("admin")) return "مسؤول";
    return role;
  };

  // --- CRITICAL FIX START ---
  // Map the API string status ("active"/"restricted") to the boolean isActive
  const formattedUsers = usersList.map((user) => {
    // 1. Check the status string from your JSON
    const statusString = user.status ? user.status.toLowerCase() : "";

    // 2. Determine if Active based on string
    // If status is "active" -> isActive = true -> Shows Restrict Button
    // If status is "restricted" -> isActive = false -> Shows Activate Button
    const isUserActive = statusString === "active";

    return {
      id: user.id,
      name: `${user.firstName} ${user.lastName}`,
      email: user.email,
      role: getArabicRole(user.role),
      status: user.status, // Keep original string for the badge

      // PASS THE CALCULATED BOOLEAN HERE
      isActive: isUserActive,
    };
  });
  // --- CRITICAL FIX END ---

  const totalPages = apiMeta.totalPages || 1;
  const currentUsers = formattedUsers;

  const handlePageChange = (page) => setCurrentPage(page);

  const handleRoleFilter = (role) => {
    setSelectedRole(role);
    setCurrentPage(1);
  };

  useImperativeHandle(ref, () => ({
    getUsersData: () => formattedUsers,
  }));

  const handleActionClick = (user) => {
    setSelectedUser(user);
    setIsModalOpen(true);
  };

  const handleActivateClick = (user) => {
    setSelectedUser(user);
    setIsActiveModalOpen(true);
  };

  const handleConfirm = (data) => {
    if (onActionClick) onActionClick(data);
  };

  return (
    <>
      <div className="content-section animate-slide-up animation-delay-300">
        {isLoading && (
          <div className="table-responsive">
            <table className="custom-table">
              <thead>
                <tr>
                  <th
                    colSpan="5"
                    style={{
                      fontSize: "18px",
                      fontWeight: "bold",
                      padding: "15px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                      }}
                    >
                      <span>إدارة المستخدمين</span>
                      <div
                        className="filter-buttons"
                        style={{
                          display: "flex",
                          gap: "10px",
                          flexWrap: "wrap",
                        }}
                      >
                        {[
                          { key: "all", label: "الكل" },
                          { key: "student", label: "طلاب" },
                          { key: "doctor", label: "دكاترة" },
                          { key: "admin", label: "إداريين" },
                        ].map((btn) => (
                          <button
                            key={btn.key}
                            onClick={() => handleRoleFilter(btn.key)}
                            className={
                              selectedRole === btn.key
                                ? "filter-btn active"
                                : "filter-btn"
                            }
                            style={{
                              padding: "8px 16px",
                              borderRadius: "6px",
                              border:
                                selectedRole === btn.key
                                  ? "2px solid #4f46e5"
                                  : "1px solid #ddd",
                              backgroundColor:
                                selectedRole === btn.key ? "#4f46e5" : "white",
                              color:
                                selectedRole === btn.key ? "white" : "#333",
                              cursor: "pointer",
                              fontSize: "14px",
                              fontWeight: "500",
                              transition: "all 0.3s ease",
                            }}
                          >
                            {btn.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </th>
                </tr>
                <tr>
                  <th>المستخدم</th>
                  <th>البريد الإلكتروني</th>
                  <th>الدور</th>
                  <th>الحالة</th>
                  <th>الإجراءات</th>
                </tr>
              </thead>
              <tbody>
                {[...Array(itemsPerPage)].map((_, index) => (
                  <tr key={index} className="skeleton-row">
                    <td>
                      <div className="skeleton skeleton-text"></div>
                    </td>
                    <td>
                      <div className="skeleton skeleton-text"></div>
                    </td>
                    <td>
                      <div className="skeleton skeleton-badge"></div>
                    </td>
                    <td>
                      <div className="skeleton skeleton-badge"></div>
                    </td>
                    <td>
                      <div className="skeleton skeleton-button"></div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {isError && (
          <div style={{ textAlign: "center", padding: "20px", color: "red" }}>
            خطأ: {error?.message}
          </div>
        )}

        {!isLoading && !isError && (
          <>
            <div className="table-responsive">
              <table className="custom-table">
                <thead>
                  <tr>
                    <th
                      colSpan="5"
                      style={{
                        fontSize: "18px",
                        fontWeight: "bold",
                        padding: "15px",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                        }}
                      >
                        <span>إدارة المستخدمين</span>
                        <div
                          className="filter-buttons"
                          style={{
                            display: "flex",
                            gap: "10px",
                            flexWrap: "wrap",
                          }}
                        >
                          {[
                            { key: "all", label: "الكل" },
                            { key: "student", label: "طلاب" },
                            { key: "doctor", label: "دكاترة" },
                            { key: "admin", label: "إداريين" },
                          ].map((btn) => (
                            <button
                              key={btn.key}
                              onClick={() => handleRoleFilter(btn.key)}
                              className={
                                selectedRole === btn.key
                                  ? "filter-btn active"
                                  : "filter-btn"
                              }
                              style={{
                                padding: "8px 16px",
                                borderRadius: "6px",
                                border:
                                  selectedRole === btn.key
                                    ? "2px solid #4f46e5"
                                    : "1px solid #ddd",
                                backgroundColor:
                                  selectedRole === btn.key
                                    ? "#4f46e5"
                                    : "white",
                                color:
                                  selectedRole === btn.key ? "white" : "#333",
                                cursor: "pointer",
                                fontSize: "14px",
                                fontWeight: "500",
                                transition: "all 0.3s ease",
                              }}
                            >
                              {btn.label}
                            </button>
                          ))}
                        </div>
                      </div>
                    </th>
                  </tr>
                  <tr>
                    <th>المستخدم</th>
                    <th>البريد الإلكتروني</th>
                    <th>الدور</th>
                    <th>الحالة</th>
                    <th>الإجراءات</th>
                  </tr>
                </thead>
                <tbody>
                  {currentUsers.length > 0 ? (
                    currentUsers.map((user, index) => (
                      <UserRow
                        key={user.id || index}
                        user={user}
                        onActionClick={handleActionClick}
                        onActivateClick={handleActivateClick}
                      />
                    ))
                  ) : (
                    <tr>
                      <td
                        colSpan="5"
                        style={{ textAlign: "center", padding: "20px" }}
                      >
                        لا يوجد مستخدمين
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
            />
          </>
        )}
      </div>

      <RestractionModel
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        user={selectedUser}
        onConfirm={handleConfirm}
      />

      <ActiveUserModal
        isOpen={isActiveModalOpen}
        onClose={() => setIsActiveModalOpen(false)}
        user={selectedUser}
      />
    </>
  );
});

UsersTable.displayName = "UsersTable";

export default UsersTable;
