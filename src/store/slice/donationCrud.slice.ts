
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import type {
  DonationItem,
  DonationPayload,
  DonationState,
  UpdateDonationStatusPayload,
} from "../../types/interface/donation.Interface";

import {
  createDonationFns,
  deleteDonationFns,
  getDonationRecordsFns,
  getUserDonationRecordsFns,
  updateDonationStatusFns,
} from "../../services/helper/api-functions/donation.function";
import { getAllAdminUsersFns } from "../../services/helper/api-functions/userManagement.function";
import { createNotificationFns } from "../../services/helper/api-functions/notification.function";

// INITIAL STATE

const initialState: DonationState = {
  isLoading: false,
  isError: null,
  donationRecords: [],
  userDonationRecords: [],

  pagination: {
    totalItems: 0,
    totalPages: 0,
    page: 1,
    limit: 10,
  },

  userPagination: {
    totalItems: 0,
    totalPages: 0,
    page: 1,
    limit: 10,
  },
};

// CREATE DONATION

// export const createDonationThunk = createAsyncThunk<
//   {
//     success: true;
//     message: string;
//     data: DonationItem;
//   },
//   DonationPayload,
//   {
//     rejectValue: string;
//   }
// >("donation/create", async (payload, { rejectWithValue }) => {
//   const response = await createDonationFns(payload);

//   if (response.success) {
//     return {
//       success: true,
//       message: response.message,
//       data: response.data,
//     };
//   }

//   return rejectWithValue(
//     response.message || "Failed to submit donation",
//   );
// });


// CREATE DONATION

export const createDonationThunk = createAsyncThunk<
  {
    success: true;
    message: string;
    data: DonationItem;
  },
  DonationPayload,
  {
    rejectValue: string;
  }
>("donation/create", async (payload, { rejectWithValue }) => {
  try {
    const response = await createDonationFns(payload);

    if (!response.success) {
      return rejectWithValue(
        response.message || "Failed to submit donation",
      );
    }

    // CREATE NOTIFICATION FOR ALL ADMINS
    try {
      const admins = await getAllAdminUsersFns();

      await Promise.all(
        admins.map((admin) =>
          createNotificationFns({
            userId: admin.$id,
            requestId: response.data.$id,
            title: "New Donation Received",
            message: "A user has submitted a new donation.",
            type: "new_donation",
            isRead: false,
          }),
        ),
      );
    } catch (notificationError) {
      console.error(
        "Donation notification error:",
        notificationError,
      );
    }

    return {
      success: true,
      message: response.message,
      data: response.data,
    };
  } catch (error) {
    return rejectWithValue(
      error instanceof Error
        ? error.message
        : "Failed to submit donation",
    );
  }
});

// GET ALL DONATION RECORDS

export const getDonationRecordsThunk = createAsyncThunk<
  {
    success: true;
    message: string;
    data: DonationItem[];
    pagination: {
      totalItems: number;
      totalPages: number;
      page: number;
      limit: number;
    };
  },
  {
    page: number;
    limit: number;
    search?: string;
  },
  {
    rejectValue: string;
  }
>("donation/getRecords", async (params, { rejectWithValue }) => {
  const response = await getDonationRecordsFns(params);

  if (response.success) {
    return {
      success: true,
      message: response.message,
      data: response.data,
      pagination: response.pagination,
    };
  }

  return rejectWithValue(
    response.message || "Failed to fetch donation records",
  );
});

// GET LOGGED-IN USER DONATIONS

export const getUserDonationRecordsThunk = createAsyncThunk<
  {
    success: true;
    message: string;
    data: DonationItem[];
    pagination: {
      totalItems: number;
      totalPages: number;
      page: number;
      limit: number;
    };
  },
  {
    page: number;
    limit: number;
  },
  {
    rejectValue: string;
  }
>("donation/getUserRecords", async (params, { rejectWithValue }) => {
  const response = await getUserDonationRecordsFns(params);

  if (response.success) {
    return {
      success: true,
      message: response.message,
      data: response.data,
      pagination: response.pagination,
    };
  }

  return rejectWithValue(
    response.message || "Failed to fetch your donations",
  );
});

// UPDATE DONATION STATUS

export const updateDonationStatusThunk = createAsyncThunk<
  {
    success: true;
    message: string;
    data: DonationItem;
  },
  UpdateDonationStatusPayload,
  {
    rejectValue: string;
  }
>("donation/updateStatus", async (payload, { rejectWithValue }) => {
  const response = await updateDonationStatusFns(payload);

  if (response.success) {
    return {
      success: true,
      message: response.message,
      data: response.data,
    };
  }

  return rejectWithValue(
    response.message || "Failed to update donation status",
  );
});

// DELETE DONATION

export const deleteDonationThunk = createAsyncThunk<
  {
    success: true;
    message: string;
    id: string;
  },
  string,
  {
    rejectValue: string;
  }
>("donation/delete", async (id, { rejectWithValue }) => {
  const response = await deleteDonationFns(id);

  if (response.success) {
    return {
      success: true,
      message: response.message,
      id,
    };
  }

  return rejectWithValue(
    response.message || "Failed to delete donation",
  );
});

// SLICE

const donationCrudSlice = createSlice({
  name: "donationCrud",
  initialState,

  reducers: {
    setDonationLimit: (state, action) => {
      state.pagination.limit = action.payload;
      state.pagination.page = 1;
    },

    setDonationNext: (state) => {
      if (state.pagination.page < state.pagination.totalPages) {
        state.pagination.page += 1;
      }
    },

    setDonationPrev: (state) => {
      if (state.pagination.page > 1) {
        state.pagination.page -= 1;
      }
    },

    setDonationFirstPage: (state) => {
      state.pagination.page = 1;
    },

    setUserDonationLimit: (state, action) => {
      state.userPagination.limit = action.payload;
      state.userPagination.page = 1;
    },

    setUserDonationNext: (state) => {
      if (
        state.userPagination.page < state.userPagination.totalPages
      ) {
        state.userPagination.page += 1;
      }
    },

    setUserDonationPrev: (state) => {
      if (state.userPagination.page > 1) {
        state.userPagination.page -= 1;
      }
    },

    setUserDonationFirstPage: (state) => {
      state.userPagination.page = 1;
    },
  },

  extraReducers: (builder) => {
    builder
      // CREATE DONATION

      .addCase(createDonationThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      .addCase(createDonationThunk.fulfilled, (state) => {
        state.isLoading = false;
      })

      .addCase(createDonationThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload || "Failed to submit donation";
      })

      // GET ALL DONATIONS

      .addCase(getDonationRecordsThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      .addCase(getDonationRecordsThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.donationRecords = action.payload.data;
        state.pagination = action.payload.pagination;
      })

      .addCase(getDonationRecordsThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError =
          action.payload || "Failed to fetch donation records";
      })

      // GET USER DONATIONS

      .addCase(getUserDonationRecordsThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      .addCase(getUserDonationRecordsThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.userDonationRecords = action.payload.data;
        state.userPagination = action.payload.pagination;
      })

      .addCase(getUserDonationRecordsThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError =
          action.payload || "Failed to fetch your donations";
      })

      // UPDATE DONATION STATUS

      .addCase(updateDonationStatusThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      .addCase(updateDonationStatusThunk.fulfilled, (state, action) => {
        state.isLoading = false;

        state.donationRecords = state.donationRecords.map((record) =>
          record.$id === action.payload.data.$id
            ? action.payload.data
            : record,
        );

        state.userDonationRecords = state.userDonationRecords.map(
          (record) =>
            record.$id === action.payload.data.$id
              ? action.payload.data
              : record,
        );
      })

      .addCase(updateDonationStatusThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError =
          action.payload || "Failed to update donation status";
      })

      // DELETE DONATION

      .addCase(deleteDonationThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      .addCase(deleteDonationThunk.fulfilled, (state, action) => {
        state.isLoading = false;

        state.donationRecords = state.donationRecords.filter(
          (record) => record.$id !== action.payload.id,
        );

        state.userDonationRecords = state.userDonationRecords.filter(
          (record) => record.$id !== action.payload.id,
        );

        state.pagination.totalItems -= 1;

        state.pagination.totalPages = Math.ceil(
          state.pagination.totalItems / state.pagination.limit,
        );

        if (
          state.donationRecords.length === 0 &&
          state.pagination.page > 1
        ) {
          state.pagination.page -= 1;
        }

        state.userPagination.totalItems -= 1;

        state.userPagination.totalPages = Math.ceil(
          state.userPagination.totalItems / state.userPagination.limit,
        );
      })

      .addCase(deleteDonationThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError =
          action.payload || "Failed to delete donation";
      });
  },
});

// EXPORT ACTIONS

export const {
  setDonationLimit,
  setDonationNext,
  setDonationPrev,
  setDonationFirstPage,
  setUserDonationLimit,
  setUserDonationNext,
  setUserDonationPrev,
  setUserDonationFirstPage,
} = donationCrudSlice.actions;

export default donationCrudSlice.reducer;
