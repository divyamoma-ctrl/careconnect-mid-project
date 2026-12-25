import type {
  CampaignSupport,
  CampaignSupportPayload,
  CampaignSupportState,
  UpdateCampaignSupportStatusPayload,
} from "../../types/interface/campaignSupport.Interface";

import {
  createCampaignSupportFns,
  deleteCampaignSupportFns,
  getCampaignSupportRecordsFns,
  updateCampaignSupportStatusFns,
} from "../../services/helper/api-functions/campaignSupport.function";

const initialState: CampaignSupportState = {
  isLoading: false,
  isError: null,
  campaignSupportRecords: [],
  pagination: {
    totalItems: 0,
    totalPages: 0,
    page: 1,
    limit: 10,
  },
};

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getAllAdminUsersFns } from "../../services/helper/api-functions/userManagement.function";
import { createNotificationFns } from "../../services/helper/api-functions/notification.function";

 // CREATE CAMPAIGN SUPPORT
// export const createCampaignSupportThunk = createAsyncThunk<
//   {
//     success: true;
//     message: string;
//     data: CampaignSupport;
//   },
//   CampaignSupportPayload,
//   {
//     rejectValue: string;
//   }
// >("campaignSupport/create", async (payload, { rejectWithValue }) => {
//   const response = await createCampaignSupportFns(payload);

//   if (response.success) {
//     return {
//       success: true,
//       message: response.message,
//       data: response.data,
//     };
//   }

//   return rejectWithValue(
//     response.message || "Failed to submit campaign support",
//   );
// });






// CREATE CAMPAIGN SUPPORT
export const createCampaignSupportThunk = createAsyncThunk<
  {
    success: true;
    message: string;
    data: CampaignSupport;
  },
  CampaignSupportPayload,
  {
    rejectValue: string;
  }
>("campaignSupport/create", async (payload, { rejectWithValue }) => {
  try {
    const response = await createCampaignSupportFns(payload);

    if (!response.success) {
      return rejectWithValue(
        response.message || "Failed to submit campaign support"
      );
    }

    // CREATE NOTIFICATION FOR ADMINS
    try {
      const admins = await getAllAdminUsersFns();

      await Promise.all(
        admins.map((admin) =>
          createNotificationFns({
            userId: admin.$id,
            requestId: response.data.$id,
            title: "New Campaign Support",
            message: "A user has submitted campaign support.",
            type: "new_campaign_support",
            isRead: false,
          })
        )
      );
    } catch (notificationError) {
      console.error(
        "Campaign support notification error:",
        notificationError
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
        : "Failed to submit campaign support"
    );
  }
});

// GET CAMPAIGN SUPPORT RECORDS
export const getCampaignSupportRecordsThunk = createAsyncThunk<
  {
    success: true;
    message: string;
    data: CampaignSupport[];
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
>("campaignSupport/getRecords", async (params, { rejectWithValue }) => {
  const response = await getCampaignSupportRecordsFns(params);

  if (response.success) {
    return {
      success: true,
      message: response.message,
      data: response.data,
      pagination: response.pagination,
    };
  }

  return rejectWithValue(response.message || "Something went wrong");
});

// UPDATE CAMPAIGN SUPPORT
export const updateCampaignSupportStatusThunk = createAsyncThunk<
  {
    success: true;
    message: string;
    data: CampaignSupport;
  },
  UpdateCampaignSupportStatusPayload,
  {
    rejectValue: string;
  }
>("campaignSupport/updateStatus", async (payload, { rejectWithValue }) => {
  const response = await updateCampaignSupportStatusFns(payload);

  if (response.success) {
    return {
      success: true,
      message: response.message,
      data: response.data,
    };
  }

  return rejectWithValue(response.message || "Failed to update payment status");
});

// DELETE
export const deleteCampaignSupportThunk = createAsyncThunk<
  {
    success: true;
    message: string;
    id: string;
  },
  string,
  {
    rejectValue: string;
  }
>("campaignSupport/delete", async (id, { rejectWithValue }) => {
  const response = await deleteCampaignSupportFns(id);

  if (response.success) {
    return {
      success: true,
      message: response.message,
      id,
    };
  }

  return rejectWithValue(response.message || "Failed to delete support record");
});

// SLICE
const campaignSupportSlice = createSlice({
  name: "campaignSupport",
  initialState,

  reducers: {
    setLimit: (state, action) => {
      state.pagination.limit = action.payload;
      state.pagination.page = 1;
    },

    setNext: (state) => {
      if (state.pagination.page < state.pagination.totalPages) {
        state.pagination.page += 1;
      }
    },

    setPrev: (state) => {
      if (state.pagination.page > 1) {
        state.pagination.page -= 1;
      }
    },

    setFirstPage: (state) => {
      state.pagination.page = 1;
    },
  },

  extraReducers: (builder) => {
    builder
      // PENDING
      .addCase(getCampaignSupportRecordsThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      // FULFILLED
      .addCase(getCampaignSupportRecordsThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.campaignSupportRecords = action.payload.data;
        state.pagination = action.payload.pagination;
      })

      // REJECTED
      .addCase(getCampaignSupportRecordsThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload || "Failed to fetch support records";
      })
      // UPDATE PAYMENT STATUS

      .addCase(updateCampaignSupportStatusThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      .addCase(updateCampaignSupportStatusThunk.fulfilled, (state, action) => {
        state.isLoading = false;

        state.campaignSupportRecords = state.campaignSupportRecords.map(
          (record) =>
            record.$id === action.payload.data.$id
              ? action.payload.data
              : record,
        );
      })

      .addCase(updateCampaignSupportStatusThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload || "Failed to update payment status";
      })

      // DELETE CAMPAIGN SUPPORT

      .addCase(deleteCampaignSupportThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      .addCase(deleteCampaignSupportThunk.fulfilled, (state, action) => {
        state.isLoading = false;

        state.campaignSupportRecords = state.campaignSupportRecords.filter(
          (record) => record.$id !== action.payload.id,
        );

        state.pagination.totalItems -= 1;

        state.pagination.totalPages = Math.ceil(
          state.pagination.totalItems / state.pagination.limit,
        );

        if (
          state.campaignSupportRecords.length === 0 &&
          state.pagination.page > 1
        ) {
          state.pagination.page -= 1;
        }
      })

      .addCase(deleteCampaignSupportThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload || "Failed to delete support record";
      });
  },
});

export const { setLimit, setNext, setPrev, setFirstPage } =
  campaignSupportSlice.actions;

export default campaignSupportSlice.reducer;
