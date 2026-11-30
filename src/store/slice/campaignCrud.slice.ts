import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { CampaignCrudState } from "../../types/interface/campaignCrud.interface";
import type { Campaign } from "../../types/interface/campaign.interface";
import type { CampaignPayloadType } from "../../services/validation/campaignDialog.validation";
import {
  campaignStatusChangeFns,
  createCampaignFns,
  deleteCampaignFns,
  getCampaignsFns,
} from "../../services/helper/api-functions/campaignCrud.function";

// Initial State
const initialState: CampaignCrudState = {
  isLoading: false,
  isError: null,
  campaigns: [],
  pagination: {
    totalItems: 0,
    totalPages: 0,
    page: 1,
    limit: 10,
  },
};

// CREATE CAMPAIGN
export const createCampaignThunk = createAsyncThunk<
  {
    success: true;
    message: string;
    data: Campaign;
  },
  CampaignPayloadType,
  { rejectValue: string }
>("campaignCrud/createCampaign", async (payload, { rejectWithValue }) => {
  const response = await createCampaignFns(payload);

  if (response.success) {
    return response;
  }

  return rejectWithValue(response.message || "Failed to create campaign");
});

export const getCampaignsThunk = createAsyncThunk<
  {
    success: true;
    message: string;
    data: Campaign[];
    pagination: {
      totalItems: number;
      totalPages: number;
      page: number;
      limit: number;
    };
  },
  { page: number; limit: number; search?: string },
  { rejectValue: string }
>("campaignCrud/getCampaigns", async (params, { rejectWithValue }) => {
  const response = await getCampaignsFns(params);

  if (response.success) {
    return {
      success: true,
      message: response.message,
      data: response.data,
      pagination: response.pagination,
    };
  }

  return rejectWithValue(response.message || "Failed to fetch campaigns");
});
// UPDATE CAMPAIGN
// export const updateCampaignThunk = createAsyncThunk<
//   {
//     success: true;
//     message: string;
//     data: Campaign;
//   },
//   {
//     id: string;
//     payload: CampaignPayloadType;
//   },
//   { rejectValue: string }
// >(
//   "campaignCrud/updateCampaign",
//   async (campaignData, { rejectWithValue }) => {
//     const response = await updateCampaignFns(campaignData);

//     if (response.success) {
//       return response;
//     }

//     return rejectWithValue(
//       response.message || "Failed to update campaign"
//     );
//   }
// );

// Status CHANGE

// CAMPAIGN STATUS CHANGE
export const campaignStatusChangeThunk = createAsyncThunk<
  {
    success: true;
    message: string;
    data: Campaign;
  },
  {
    id: string;
    status: string;
  },
  { rejectValue: string }
>(
  "campaignCrud/campaignStatusChange",
  async (campaignData, { rejectWithValue }) => {
    const response = await campaignStatusChangeFns(campaignData);

    if (response.success) {
      return response;
    }

    return rejectWithValue(
      response.message || "Failed to update campaign status",
    );
  },
);

// DELETE CAMPAIGN
export const deleteCampaignThunk = createAsyncThunk<
  {
    success: true;
    message: string;
    id: string;
  },
  string,
  { rejectValue: string }
>("campaignCrud/deleteCampaign", async (id, { rejectWithValue }) => {
  const response = await deleteCampaignFns(id);

  if (response.success) {
    return {
      success: true,
      message: response.message,
      id: id,
    };
  }

  return rejectWithValue(response.message || "Failed to delete campaign");
});

// CAMPAIGN SLICE
const campaignCrudSlice = createSlice({
  name: "campaignCrud",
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

      // CREATE CAMPAIGN
      .addCase(createCampaignThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(createCampaignThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.campaigns.push(action.payload.data);
      })
      .addCase(createCampaignThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload || "Failed to create campaign";
      })

      // GET CAMPAIGNS
      .addCase(getCampaignsThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(getCampaignsThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.campaigns = action.payload.data;
         state.pagination = action.payload.pagination;
      })
      .addCase(getCampaignsThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload || "Failed to fetch campaigns";
      })

      // UPDATE CAMPAIGN
      //   .addCase(updateCampaignThunk.pending, (state) => {
      //     state.isLoading = true;
      //     state.isError = null;
      //   })
      //   .addCase(updateCampaignThunk.fulfilled, (state, action) => {
      //     state.isLoading = false;

      //     state.campaigns = state.campaigns.map((campaign) =>
      //       campaign.$id === action.payload.data.$id
      //         ? action.payload.data
      //         : campaign
      //     );
      //   })
      //   .addCase(updateCampaignThunk.rejected, (state, action) => {
      //     state.isLoading = false;
      //     state.isError = action.payload || "Failed to update campaign";
      //   })

      // CAMPAIGN STATUS CHANGE
      .addCase(campaignStatusChangeThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(campaignStatusChangeThunk.fulfilled, (state, action) => {
        state.isLoading = false;

        state.campaigns = state.campaigns.map((campaign) =>
          campaign.$id === action.payload.data.$id
            ? action.payload.data
            : campaign,
        );
      })
      .addCase(campaignStatusChangeThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload || "Failed to update campaign status";
      })
      // DELETE CAMPAIGN
      .addCase(deleteCampaignThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(deleteCampaignThunk.fulfilled, (state, action) => {
        state.isLoading = false;

        state.campaigns = state.campaigns.filter(
          (campaign) => campaign.$id !== action.payload.id,
        );
      })
      .addCase(deleteCampaignThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload || "Failed to delete campaign";
      });
  },
});

export const { setLimit, setNext, setPrev, setFirstPage } =
  campaignCrudSlice.actions;

export default campaignCrudSlice.reducer;
