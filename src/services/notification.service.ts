import { apiRequest } from "./api";

export type NotificationType =
  | "NEW_REQUEST"
  | "NEW_MESSAGE"
  | "PRIORITY_GRANTED"
  | "PRIORITY_EXPIRED"
  | "APPOINTMENT_SCHEDULED"
  | "APPOINTMENT_REMINDER"
  | "DONATION_GIVEN"
  | "DONATION_DELETED"
  | "REQUEST_CLOSED";

export interface NotificationItem {
  id: number;
  type: NotificationType;
  title: string;
  body?: string | null;
  link?: string | null;
  isRead: boolean;
  createdAt: string;
}

export const notificationService = {
  async getMine(): Promise<NotificationItem[]> {
    return apiRequest<NotificationItem[]>("/notifications");
  },

  async unreadCount(): Promise<number> {
    const res = await apiRequest<{ count: number }>("/notifications/unread-count");
    return res.count;
  },

  async markAllRead(): Promise<void> {
    return apiRequest<void>("/notifications/read-all", { method: "POST" });
  },

  // NOUVEAU
  async markReadByType(types: NotificationType[]): Promise<void> {
    const typesParam = types.join(",");
    return apiRequest<void>(`/notifications/read-type?types=${typesParam}`, { method: "POST" });
  },
};