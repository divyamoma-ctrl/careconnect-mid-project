import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import {
  createNotificationFns,
  getUserNotificationsFns,
  updateNotificationReadFns,
} from "../../services/helper/api-functions/notification.function";

import type {
  Notification,
  NotificationPayload,
} from "../../types/interface/notification.interface";

interface NotificationState {
  notifications: Notification[];
  isLoading: boolean;
  isError: string | null;
}

const initialState: NotificationState = {
  notifications: [],
  isLoading: false,
  isError: null,
};

// GET USER NOTIFICATIONS
export const getUserNotificationsThunk = createAsyncThunk(
  "notification/getUserNotifications",
  async (userId: string, { rejectWithValue }) => {
    try {
      return await getUserNotificationsFns(userId);
    } catch (error) {
      return rejectWithValue(
        error instanceof Error
          ? error.message
          : "Failed to fetch notifications",
      );
    }
  },
);

// CREATE NOTIFICATION
export const createNotificationThunk = createAsyncThunk(
  "notification/createNotification",
  async (payload: NotificationPayload, { rejectWithValue }) => {
    try {
      return await createNotificationFns(payload);
    } catch (error) {
      return rejectWithValue(
        error instanceof Error
          ? error.message
          : "Failed to create notification",
      );
    }
  },
);

// MARK AS READ
export const updateNotificationReadThunk = createAsyncThunk(
  "notification/updateNotificationRead",
  async (notificationId: string, { rejectWithValue }) => {
    try {
      return await updateNotificationReadFns(notificationId);
    } catch (error) {
      return rejectWithValue(
        error instanceof Error
          ? error.message
          : "Failed to update notification",
      );
    }
  },
);

// MARK ALL AS READ
export const markAllNotificationsReadThunk = createAsyncThunk(
  "notification/markAllNotificationsRead",
  async (notificationIds: string[], { rejectWithValue }) => {
    try {
      const updatedNotifications = await Promise.all(
        notificationIds.map((notificationId) =>
          updateNotificationReadFns(notificationId),
        ),
      );

      return updatedNotifications;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error
          ? error.message
          : "Failed to mark all notifications as read",
      );
    }
  },
);

const notificationSlice = createSlice({
  name: "notification",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder

      // GET NOTIFICATIONS
      .addCase(getUserNotificationsThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(getUserNotificationsThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.notifications = action.payload;
      })
      .addCase(getUserNotificationsThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload as string;
      })

      // CREATE NOTIFICATION
      .addCase(createNotificationThunk.fulfilled, (state, action) => {
        state.notifications.unshift(action.payload);
      })

      // MARK AS READ update
      .addCase(updateNotificationReadThunk.fulfilled, (state, action) => {
        const index = state.notifications.findIndex(
          (notification) => notification.$id === action.payload.$id,
        );

        if (index !== -1) {
          state.notifications[index] = action.payload;
        }
      })

      // MARK ALL AS READ
      .addCase(markAllNotificationsReadThunk.fulfilled, (state, action) => {
        action.payload.forEach((updatedNotification) => {
          const index = state.notifications.findIndex(
            (notification) => notification.$id === updatedNotification.$id,
          );

          if (index !== -1) {
            state.notifications[index] = updatedNotification;
          }
        });
      });
  },
});

export default notificationSlice.reducer;
