
export interface Notification {
  $id: string;
  $createdAt: string;
  $updatedAt: string;
  userId: string;
  requestId: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
}

export interface NotificationPayload {
  userId: string;
  requestId: string;
  title: string;
  message: string;
  type: string;
  isRead: boolean;
}
