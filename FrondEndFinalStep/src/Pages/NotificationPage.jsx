import React, { useRef, useState, useEffect } from "react";
import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  Info,
  Bell,
  Edit,
  Check,
  UserPlus,
  ThumbsUp,
  ThumbsDown,
  Zap,
  Star,
  Megaphone,
  Sparkles,
  Gift,
} from "lucide-react";
import { useSelector } from "react-redux";
import { useQueryClient, useQuery, useMutation } from "@tanstack/react-query";
import { notificationsService } from "../services";
import { toast } from "react-toastify";
import { formatDateSince } from "../utils/Helper";
import { useLanguage } from "../hooks/useLanguage";

const statusStyles = {
  teamInvitation: {
    bg: "bg-[var(--notification-team-invitation-bg)]",
    text: "text-[var(--notification-team-invitation-text)]",
    border: "border-[var(--notification-team-invitation-border)]",
    icon: (
      <UserPlus className="text-[var(--notification-team-invitation-text)] w-6 h-6" />
    ),
  },
  teamAccepted: {
    bg: "bg-[var(--notification-team-accepted-bg)]",
    text: "text-[var(--notification-team-accepted-text)]",
    border: "border-[var(--notification-team-accepted-border)]",
    icon: (
      <CheckCircle className="text-[var(--notification-team-accepted-text)] w-6 h-6" />
    ),
  },
  teamRejected: {
    bg: "bg-[var(--notification-team-rejected-bg)]",
    text: "text-[var(--notification-team-rejected-text)]",
    border: "border-[var(--notification-team-rejected-border)]",
    icon: (
      <XCircle className="text-[var(--notification-team-rejected-text)] w-6 h-6" />
    ),
  },
  supervisionRequest: {
    bg: "bg-[var(--notification-supervision-request-bg)]",
    text: "text-[var(--notification-supervision-request-text)]",
    border: "border-[var(--notification-supervision-request-border)]",
    icon: (
      <AlertTriangle className="text-[var(--notification-supervision-request-text)] w-6 h-6" />
    ),
  },
  supervisionApproved: {
    bg: "bg-[var(--notification-supervision-approved-bg)]",
    text: "text-[var(--notification-supervision-approved-text)]",
    border: "border-[var(--notification-supervision-approved-border)]",
    icon: (
      <ThumbsUp className="text-[var(--notification-supervision-approved-text)] w-6 h-6" />
    ),
  },
  supervisionRejected: {
    bg: "bg-[var(--notification-supervision-rejected-bg)]",
    text: "text-[var(--notification-supervision-rejected-text)]",
    border: "border-[var(--notification-supervision-rejected-border)]",
    icon: (
      <ThumbsDown className="text-[var(--notification-supervision-rejected-text)] w-6 h-6" />
    ),
  },
  projectUpdate: {
    bg: "bg-[var(--notification-project-update-bg)]",
    text: "text-[var(--notification-project-update-text)]",
    border: "border-[var(--notification-project-update-border)]",
    icon: (
      <Zap className="text-[var(--notification-project-update-text)] w-6 h-6" />
    ),
  },
  rating: {
    bg: "bg-[var(--notification-rating-bg)]",
    text: "text-[var(--notification-rating-text)]",
    border: "border-[var(--notification-rating-border)]",
    icon: <Star className="text-[var(--notification-rating-text)] w-6 h-6" />,
  },
  adminBroadcast: {
    bg: "bg-[var(--notification-admin-broadcast-bg)]",
    text: "text-[var(--notification-admin-broadcast-text)]",
    border: "border-[var(--notification-admin-broadcast-border)]",
    icon: (
      <Megaphone className="text-[var(--notification-admin-broadcast-text)] w-6 h-6" />
    ),
  },
  systemUpdate: {
    bg: "bg-[var(--notification-system-update-bg)]",
    text: "text-[var(--notification-system-update-text)]",
    border: "border-[var(--notification-system-update-border)]",
    icon: (
      <Sparkles className="text-[var(--notification-system-update-text)] w-6 h-6" />
    ),
  },
  welcome: {
    bg: "bg-[var(--notification-welcome-bg)]",
    text: "text-[var(--notification-welcome-text)]",
    border: "border-[var(--notification-welcome-border)]",
    icon: <Gift className="text-[var(--notification-welcome-text)] w-6 h-6" />,
  },
};

const Notifications = () => {
  const { t } = useLanguage();
  const queryClient = useQueryClient();
  const [selectedFilter, setSelectedFilter] = useState(
    t("pages.notificationsPage.viewAll")
  );
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const signalRStatus = useSelector((state) => state.signalR?.status);
  const token = localStorage.getItem("authToken");

  const { data: notifications = [] } = useQuery({
    queryKey: ["Notification"],
    queryFn: () => notificationsService.getNotifications(),
    select: (data) =>
      data.map((d) => ({
        ...d,
        time: formatDateSince(d.createdAt),
      })),
  });

  const { data: unreadCount = 0 } = useQuery({
    queryKey: ["NotificationUR"],
    queryFn: () => notificationsService.getUnreadCount(),
    select: (data) => data.count || data,
  });

  const MarkAsRead = useMutation({
    mutationFn: (id) => notificationsService.markAsRead(id),
    onSuccess: (data, variables) => {
      queryClient.setQueryData(["Notification"], (prev) =>
        prev.map((n) => (n.id === variables ? { ...n, isRead: true } : n))
      );
      queryClient.setQueryData(["NotificationUR"], (prev) =>
        prev.count != undefined ? prev.count - 1 : prev - 1
      );
    },
    onError: () => { },
  });

  // Note: Real-time notification handling is now centralized in SignalR actions
  // The queryClient cache is updated automatically by the centralized handler
  // Sound and toast are also handled centrally

  const markAllAsRead = async () => {
    try {
      await notificationsService.markAllAsRead();
      queryClient.setQueryData(["Notification"], (prev) =>
        prev.map((n) => ({ ...n, isRead: true }))
      );
      queryClient.setQueryData(["NotificationUR"], 0);
      toast.success(t("pages.notificationsPage.successMarkingAll"));
    } catch {
      toast.error(t("pages.notificationsPage.errorMarkingAll"));
    }
  };

  const filteredNotifications = notifications?.filter((notification) => {
    if (selectedFilter === t("pages.notificationsPage.unread"))
      return !notification.isRead;
    if (selectedFilter === t("pages.notificationsPage.read"))
      return notification.isRead;
    return true;
  });

  const sortedNotifications = [...filteredNotifications].sort((a, b) => {
    return new Date(b.time) - new Date(a.time);
  });

  const getStatusFromType = (type) => {
    const typeMap = {
      1: "teamInvitation", // TeamInvitationReceived
      2: "teamAccepted", // TeamInvitationAccepted
      3: "teamRejected", // TeamInvitationRejected
      4: "supervisionRequest", // SupervisionRequestReceived
      5: "supervisionApproved", // SupervisionRequestApproved
      6: "supervisionRejected", // SupervisionRequestRejected
      7: "projectUpdate", // ProjectUpdated
      8: "rating", // RatingReceived
      9: "adminBroadcast", // AdminBroadcast
      10: "systemUpdate", // SystemUpdate
      11: "welcome", // WelcomeNotification
    };
    return typeMap[type] || "systemUpdate";
  };

  return (
    <div className="max-w-4xl my-4 mx-auto p-6 bg-[var(--card-bg)] rounded-lg border border-[var(--card-border-color)] shadow-lg">
      {/* Header Section */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-[var(--border-color)]">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Bell className="text-[var(--primary-color)] w-8 h-8" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[var(--danger-color)] text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {unreadCount > 99 ? "99+" : unreadCount}
              </span>
            )}
          </div>
          <h2 className="text-2xl font-bold text-[var(--text-color)]">
            {t("pages.notificationsPage.title")}
          </h2>
        </div>

        <div className="flex items-center gap-3">
          {/* Filter Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowFilterMenu(!showFilterMenu)}
              className="px-4 py-2 bg-[var(--primary-color)] text-white rounded-lg hover:bg-[var(--primary-color-hover)] transition-all duration-300 flex items-center gap-2 shadow-md"
            >
              <span>{selectedFilter}</span>
              <svg
                className={`w-4 h-4 transition-transform ${showFilterMenu ? "rotate-180" : ""
                  }`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>

            {showFilterMenu && (
              <div className="absolute left-0 mt-2 w-48 bg-[var(--card-bg)] border border-[var(--border-color)] rounded-lg shadow-xl z-10 overflow-hidden">
                {[
                  t("pages.notificationsPage.viewAll"),
                  t("pages.notificationsPage.unread"),
                  t("pages.notificationsPage.read"),
                ].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => {
                      setSelectedFilter(filter);
                      setShowFilterMenu(false);
                    }}
                    className={`w-full text-right px-4 py-3 hover:bg-[var(--hover-bg)] transition-colors ${selectedFilter === filter
                        ? "bg-[var(--primary-color--overlay)] text-[var(--primary-color)] font-semibold"
                        : "text-[var(--text-color)]"
                      }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Mark All as Read Button */}
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="px-4 py-2 bg-[var(--success-color)] text-white rounded-lg hover:bg-[var(--btn-success-hover)] transition-all duration-300 flex items-center gap-2 shadow-md"
            >
              <Check className="w-4 h-4" />
              <span>{t("pages.notificationsPage.markAllAsRead")}</span>
            </button>
          )}
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {sortedNotifications.length === 0 ? (
          <div className="text-center py-12">
            <Bell className="w-16 h-16 text-[var(--text-color-secondary)] mx-auto mb-4 opacity-50" />
            <p className="text-[var(--text-color-secondary)] text-lg">
              {t("pages.notificationsPage.noNotifications")}
            </p>
          </div>
        ) : (
          sortedNotifications.map((notification) => {
            const status = getStatusFromType(notification.type);
            const isUnread = !notification.isRead;

            const handleNotificationClick = () => {
              if (isUnread) {
                MarkAsRead.mutate(notification.id);
              }
            };

            return (
              <div
                key={notification.id}
                onClick={handleNotificationClick}
                className={`flex gap-4 p-4 my-8 rounded-lg border-r-4 transition-all duration-300 cursor-pointer
                                    ${statusStyles[status].bg} 
                                    ${statusStyles[status].border}
                                    ${isUnread ? "shadow-md" : "opacity-75"}
                                    ${isUnread
                    ? "hover:shadow-lg hover:scale-[1.01]"
                    : ""
                  }
                                    relative
                                `}
              >
                {/* Unread Indicator */}
                {isUnread && (
                  <div className="absolute top-2 left-2 w-3 h-3 bg-[var(--primary-color)] rounded-full animate-pulse"></div>
                )}

                {/* Mark as Read Button */}
                {isUnread && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      MarkAsRead.mutate(notification.id);
                    }}
                    className="absolute top-4 right-4 p-1.5 hover:bg-[var(--primary-color)] rounded-full transition-all duration-200 group"
                    title={t("pages.notificationsPage.markAsRead")}
                  >
                    <Check className="w-4 h-4 text-[var(--primary-color)] group-hover:text-white transition-colors" />
                  </button>
                )}

                {/* Icon */}
                <div className="flex-shrink-0 pt-1">
                  {statusStyles[status].icon}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex-1">
                      <p
                        className={`font-semibold ${statusStyles[status].text
                          } ${isUnread ? "text-lg" : ""}`}
                      >
                        {notification.title ||
                          t(
                            `notifications.statuses.${getStatusFromType(
                              notification.type
                            )}`
                          )}
                      </p>
                      {/* <p className="text-xs text-[var(--text-color-secondary)] mt-0.5">
                                                {t(`notifications.statuses.${getStatusFromType(notification.type)}`)}
                                            </p> */}
                    </div>
                    {isUnread && (
                      <span className="text-xs bg-[var(--primary-color)] text-white px-2 py-1 rounded-full whitespace-nowrap">
                        {t("pages.notificationsPage.new")}
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-[var(--text-color-secondary)] text-sm leading-relaxed ${isUnread ? "font-medium" : ""
                      }`}
                  >
                    {notification.message}
                  </p>
                  <span className="text-[var(--text-color-secondary)] text-xs mt-2 block">
                    {notification.time}
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Summary Footer */}
      {sortedNotifications.length > 0 && (
        <div className="mt-6 pt-4 border-t border-[var(--border-color)] flex items-center justify-between text-sm text-[var(--text-color-secondary)]">
          <span>
            {t("pages.notificationsPage.totalNotifications")}{" "}
            {notifications.length}
          </span>
          <span>
            {t("pages.notificationsPage.unreadCount")} {unreadCount}
          </span>
        </div>
      )}
    </div>
  );
};

export default Notifications;
