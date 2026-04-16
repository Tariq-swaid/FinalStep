import React, { useState, useEffect, useMemo } from "react";
import { Send, Close, GroupAdd, School, PersonAdd } from "@mui/icons-material";
import { useQuery, useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { ProjectService, UserInvitationService } from "../../services";
import { jwtDecode } from "jwt-decode";

const getUserRole = () => {
  // First check localStorage for userRole
  const userRole = localStorage.getItem("userRole");
  if (userRole) return userRole;

  // Fallback: decode from JWT token
  const token = localStorage.getItem("authToken");
  if (token) {
    try {
      const decoded = jwtDecode(token);
      const role =
        decoded["role"] ||
        decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"];
      console.log("🔍 Decoded Role from Token:", role);
      // Role could be "Supervisor", "Doctor", or "Student"
      return role || "Student";
    } catch (error) {
      console.error("Failed to decode token:", error);
    }
  }

  return "Student";
};

const InvitationButton = ({
  receiverId, // ID of the person receiving the invite
  targetType, // 1, 2, or 3
  buttonLabel,
  buttonIcon,
  className,
}) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState("");
  // const { t } = useLanguage(); // Currently unused, available for future i18n

  const userRole = getUserRole();

  // 1. Dynamic Service Call based on Role
  const fetchProjects = async () => {
    // Check if user is Supervisor or Doctor
    if (userRole === "Supervisor" || userRole === "Doctor") {
      return await ProjectService.GetMyProjectSupervisor();
    } else {
      return await ProjectService.GetMyProject();
    }
  };

  const { data: rawData, isLoading } = useQuery({
    queryKey: ["inviteProjects", userRole],
    queryFn: fetchProjects,
    enabled: showModal, // Only fetch when modal opens
  });

  // 2. DATA NORMALIZATION (Handle Single Object vs Array)
  const projectsList = useMemo(() => {
    let result = [];
    if (rawData) {
      if (rawData.items && Array.isArray(rawData.items)) {
        result = rawData.items; // Pagination format
      } else if (Array.isArray(rawData)) {
        result = rawData; // Array format
      } else if (
        typeof rawData === "object" &&
        (rawData.id || rawData.projectId)
      ) {
        result = [rawData]; // Single Object -> Wrap in Array
      }
    }
    return result;
  }, [rawData]);

  // 3. Auto-select Logic
  useEffect(() => {
    if (showModal && !selectedProjectId && projectsList.length > 0) {
      const firstId = projectsList[0].id || projectsList[0].projectId;
      setSelectedProjectId(firstId);
    }
  }, [showModal, projectsList, selectedProjectId]);

  // 4. Send Mutation
  const inviteMutation = useMutation({
    mutationFn: (data) => UserInvitationService.SendInvitation(data),
    onSuccess: () => {
      toast.success("Invitation sent successfully!");
      setShowModal(false);
    },
    onError: (err) => {
      console.error(err);
      toast.error(err?.response?.data?.message || "Failed to send invitation.");
    },
  });

  const handleSend = () => {
    if (!selectedProjectId) {
      toast.error("No project available/selected.");
      return;
    }
    const payload = {
      projectId: selectedProjectId,
      invitedIds: [receiverId],
      targetType: targetType,
    };
    inviteMutation.mutate(payload);
  };

  // Helper to safely get project title
  const getTitle = (proj) => {
    // Handle array format (e.g., currentProjectTitle: ["Project Name"])
    if (
      Array.isArray(proj.currentProjectTitle) &&
      proj.currentProjectTitle.length > 0
    ) {
      return proj.currentProjectTitle[0];
    }
    // Handle string format
    if (
      typeof proj.currentProjectTitle === "string" &&
      proj.currentProjectTitle
    ) {
      return proj.currentProjectTitle;
    }
    // Try other common title properties
    return (
      proj.title ||
      proj.projectName ||
      proj.name ||
      proj.projectTitle ||
      `Project #${proj.id || proj.projectId}`
    );
  };

  // Debug: Log when projects are loaded
  useEffect(() => {
    if (rawData && showModal) {
      console.log("🔍 Doctor Projects Raw Data:", rawData);
      console.log("🔍 Normalized Projects List:", projectsList);
    }
  }, [rawData, projectsList, showModal]);

  return (
    <>
      <button
        onClick={() => setShowModal(true)}
        className={
          className ||
          "w-full bg-[var(--btn-primary-bg)] text-white px-4 py-3 rounded-lg hover:opacity-90 flex items-center justify-center gap-2 shadow-md"
        }
      >
        {buttonIcon || (targetType === 2 ? <School /> : <GroupAdd />)}
        {buttonLabel || "Invite"}
      </button>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4">
          <div className="bg-[var(--modal-bg)] rounded-xl border border-[var(--border-color)] w-full max-w-md p-6 relative animate-fadeIn">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-[var(--text-color)]">
                {buttonLabel}
              </h3>
              <button onClick={() => setShowModal(false)}>
                <Close className="text-[var(--text-color-secondary)] hover:text-red-500" />
              </button>
            </div>

            <div className="space-y-4">
              {isLoading ? (
                <p className="text-center text-[var(--text-color-secondary)]">
                  Loading Projects...
                </p>
              ) : projectsList.length === 0 ? (
                <p className="text-center text-red-500">
                  You do not have a project yet. Please create one first.
                </p>
              ) : (
                <div>
                  <label className="block text-sm font-medium text-[var(--text-color)] mb-2">
                    Select Project
                  </label>

                  {/* LOGIC: Single Project (Read-only) vs Multiple (Dropdown) */}
                  {projectsList.length === 1 ? (
                    <div className="w-full p-3 rounded-lg border border-[var(--border-color)] bg-[var(--bg-color)] text-[var(--text-color)]">
                      {getTitle(projectsList[0])}
                    </div>
                  ) : (
                    <select
                      value={selectedProjectId}
                      onChange={(e) => setSelectedProjectId(e.target.value)}
                      className="w-full p-2 rounded-lg border border-[var(--border-color)] bg-[var(--bg-light)] text-[var(--text-color)]"
                    >
                      {projectsList.map((proj) => (
                        <option
                          key={proj.id || proj.projectId}
                          value={proj.id || proj.projectId}
                        >
                          {getTitle(proj)}
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowModal(false)}
                  className="flex-1 py-2 border rounded-lg text-[var(--text-color)]"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSend}
                  disabled={
                    inviteMutation.isPending || projectsList.length === 0
                  }
                  className="flex-1 py-2 bg-[var(--primary-color)] text-white rounded-lg flex items-center justify-center gap-2"
                >
                  {inviteMutation.isPending ? "Sending..." : "Send Invite"}
                  <Send fontSize="small" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default InvitationButton;
