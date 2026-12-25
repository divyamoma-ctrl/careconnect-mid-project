
import { ID, Query } from "appwrite";

import {
  tabledb,
} from "../../../lib/AppwriteClient";

import type {
  Notification,
  NotificationPayload,
} from "../../../types/interface/notification.interface";

// CREATE NOTIFICATION
export const createNotificationFns = async (
  payload: NotificationPayload
): Promise<Notification> => {
  const response = await tabledb.createRow({
    databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
    tableId: import.meta.env.VITE_APPWRITE_NOTIFICATIONS_TABLE_ID,
    rowId: ID.unique(),
    data: payload,
  });

 return response as unknown as Notification;
};

// GET USER NOTIFICATIONS
export const getUserNotificationsFns = async (
  userId: string
): Promise<Notification[]> => {
  const response = await tabledb.listRows({
    databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
    tableId: import.meta.env.VITE_APPWRITE_NOTIFICATIONS_TABLE_ID,
    queries: [
      Query.equal("userId", userId),
      Query.orderDesc("$createdAt"),
    ],
  });

  return response.rows as unknown as Notification[];
};

// MARK NOTIFICATION AS READ
export const updateNotificationReadFns = async (
  notificationId: string
): Promise<Notification> => {
  const response = await tabledb.updateRow({
    databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
    tableId: import.meta.env.VITE_APPWRITE_NOTIFICATIONS_TABLE_ID,
    rowId: notificationId,
    data: {
      isRead: true,
    },
  });

 return response as unknown as Notification;
};
