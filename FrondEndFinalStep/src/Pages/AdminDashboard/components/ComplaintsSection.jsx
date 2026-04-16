import React, { useState } from "react";
import {
  FaExclamationCircle,
  FaFilter,
  FaSearch,
  FaInbox,
} from "react-icons/fa";
import ListItem from "./ListItem";
import UpdateComplaintModal from "./Models/UpdateComplaintModal";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { AdminService } from "../../../services";
import { toast } from "react-toastify";
const ComplaintsSection = () => {
  const { token } = useSelector((state) => state.auth);
  const queryClient = useQueryClient();
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [selectedComplaint, setSelectedComplaint] = useState(null);

  const {
    data: complaintsData,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["complaints"],
    queryFn: () => AdminService.GetComplaints(),
    enabled: !!token,
  });

  const complaints = complaintsData?.data?.items || [];

  const deleteComplaintMutation = useMutation({
    mutationFn: (complaintId) => AdminService.DeleteComplaint(complaintId),
    onSuccess: () => {
      queryClient.invalidateQueries(["complaints"]);
      toast.success("تم حذف الشكوى بنجاح");
    },
    onError: (error) => {
      console.error("Error deleting complaint:", error);
      alert("حدث خطأ أثناء حذف الشكوى");
    },
  });

  const handleComplaintClick = (complaint) => {
    setSelectedComplaint(complaint);
    setIsUpdateModalOpen(true);
  };

  const handleDeleteComplaint = (complaintId) => {
    deleteComplaintMutation.mutate(complaintId);
  };

  // 🛠️ HELPER: Normalize API Status to Standard "1", "2", "3"
  // This handles "Pending", "Unknown", "0", "1" all as "1"
  const normalizeStatus = (status) => {
    if (!status) return "1"; // Handle null
    const s = String(status).toLowerCase();

    // Group 1: Pending / Unknown / 0
    if (s === "1" || s === "pending" || s === "0" || s === "unknown")
      return "1";

    // Group 2: Resolved
    if (s === "2" || s === "resolved") return "2";

    // Group 3: Dismissed / Rejected
    if (s === "3" || s === "dismissed" || s === "rejected") return "3";

    return "1"; // Default fallback
  };

  // 🛠️ FIX: Filter Logic using the Helper
  const filteredComplaints = complaints.filter((complaint) => {
    // 1. Check Status using normalizeStatus
    const currentStatus = normalizeStatus(complaint.status);
    const matchesStatus =
      filterStatus === "all" || currentStatus === filterStatus;

    // 2. Check Priority
    const matchesPriority =
      filterPriority === "all" ||
      complaint.priority?.toLowerCase() === filterPriority.toLowerCase();

    // 3. Check Search
    const matchesSearch =
      searchTerm === "" ||
      complaint.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.authorEmail?.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesStatus && matchesPriority && matchesSearch;
  });

  // 🛠️ FIX: Count Logic using the Helper
  const getStatusCount = (targetStatus) => {
    if (targetStatus === "all") return complaints.length;
    return complaints.filter((c) => normalizeStatus(c.status) === targetStatus)
      .length;
  };

  const getPriorityCount = (priority) => {
    if (priority === "all") return complaints.length;
    return complaints.filter(
      (c) => c.priority?.toLowerCase() === priority.toLowerCase()
    ).length;
  };

  if (isLoading) {
    return (
      <div className="content-section animate-slide-up">
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>جاري تحميل الشكاوي...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="content-section animate-slide-up">
        <div className="section-header-modern">
          <div className="section-title-group">
            <FaExclamationCircle className="section-icon" />
            <h3>الشكاوي</h3>
          </div>
        </div>
        <div className="error-state">
          <FaExclamationCircle className="error-icon" />
          <p>حدث خطأ أثناء تحميل الشكاوي</p>
        </div>
      </div>
    );
  }

  return (
    <div className="content-section complaints-section animate-slide-up">
      <div className="section-header-modern">
        <div className="section-title-group">
          <FaExclamationCircle className="section-icon" />
          <h3>الشكاوي</h3>
          <span className="complaints-count">{complaints.length}</span>
        </div>
        <a href="#" className="view-all-link">
          عرض الكل
        </a>
      </div>

      <div className="complaints-controls">
        <div className="search-box">
          <FaSearch className="search-icon" />
          <input
            type="text"
            placeholder="ابحث في الشكاوي..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="filter-group">
          <div className="filter-item">
            <FaFilter className="filter-icon" />
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="filter-select"
            >
              <option value="all">كل الحالات ({getStatusCount("all")})</option>
              {/* Values here must match the return values of normalizeStatus */}
              <option value="1">قيد الانتظار ({getStatusCount("1")})</option>
              <option value="2">محلولة ({getStatusCount("2")})</option>
              <option value="3">مرفوضة ({getStatusCount("3")})</option>
            </select>
          </div>

          <div className="filter-item">
            <select
              value={filterPriority}
              onChange={(e) => setFilterPriority(e.target.value)}
              className="filter-select"
            >
              <option value="all">
                كل الأولويات ({getPriorityCount("all")})
              </option>
              <option value="high">عالية ({getPriorityCount("high")})</option>
              <option value="medium">
                متوسطة ({getPriorityCount("medium")})
              </option>
              <option value="low">منخفضة ({getPriorityCount("low")})</option>
            </select>
          </div>
        </div>
      </div>

      {(searchTerm || filterStatus !== "all" || filterPriority !== "all") && (
        <div className="filter-results-info">
          <span>
            عرض {filteredComplaints.length} من {complaints.length} شكوى
          </span>
          <button
            onClick={() => {
              setSearchTerm("");
              setFilterStatus("all");
              setFilterPriority("all");
            }}
            className="clear-filters-btn"
          >
            مسح الفلاتر
          </button>
        </div>
      )}

      <div className="complaints-list">
        {filteredComplaints.length > 0 ? (
          filteredComplaints.map((complaint) => (
            <div
              key={complaint.id}
              onClick={() => handleComplaintClick(complaint)}
              style={{ cursor: "pointer" }}
            >
              <ListItem {...complaint} onDelete={handleDeleteComplaint} />
            </div>
          ))
        ) : (
          <div className="empty-state">
            <FaInbox className="empty-icon" />
            <h4>لا توجد شكاوي</h4>
            <p>
              {searchTerm || filterStatus !== "all" || filterPriority !== "all"
                ? "لا توجد شكاوي تطابق معايير البحث"
                : "لم يتم العثور على أي شكاوي"}
            </p>
          </div>
        )}
      </div>

      <UpdateComplaintModal
        isOpen={isUpdateModalOpen}
        onClose={() => {
          setIsUpdateModalOpen(false);
          setSelectedComplaint(null);
        }}
        complaint={selectedComplaint}
      />
    </div>
  );
};

export default ComplaintsSection;
