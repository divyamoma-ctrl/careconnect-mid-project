import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import type {
  OpportunityPayload,
  OpportunityState,
  OpportunityStats,
  RoleItem,
} from "../../types/interface/volunteerOpportunity.interface";

import {
  createOpportunityFns,
  deleteOpportunityFns,
  getOpportunitiesFns,
  getOpportunityByIdFns,
  updateOpportunityFns,
    getOpportunityStatsFns,
} from "../../services/helper/api-functions/opportunityCrud.functions";

// INITIAL STATE

const initialState: OpportunityState = {
  isLoading: false,
  isError: null,
  opportunities: [],
  selectedOpportunity: null,
  pagination: {
    totalItems: 0,
    totalPages: 0,
    page: 1,
    limit: 10,
  },
  stats: {
  totalOpportunities: 0,
  activeOpportunities: 0,
  volunteerOpportunities: 0,
  careerOpportunities: 0,
},
isStatsLoading: false,
statsError: null,
};


// GET OPPORTUNITY STATISTICS THUNK

export const getOpportunityStatsThunk = createAsyncThunk<
  OpportunityStats,
  void,
  { rejectValue: { message: string } }
>(
  "opportunity/get-stats",
  async (_, { rejectWithValue }) => {
    const response = await getOpportunityStatsFns();

    if (response.success) {
      return response.data;
    }

    return rejectWithValue({
      message: response.message,
    });
  }
);



// CREATE OPPORTUNITY THUNK

export const createOpportunityThunk = createAsyncThunk<
  any,
  OpportunityPayload,
  { rejectValue: { message: string } }
>("opportunity/create", async (data, { rejectWithValue }) => {
  const response = await createOpportunityFns(data);

  if (response.success) {
    return response;
  }

  return rejectWithValue({
    message: response.message,
  });
});

// GET OPPORTUNITIES THUNK

export const getOpportunitiesThunk = createAsyncThunk<
  any,
  { page: number; limit: number; search?: string },
  { rejectValue: { message: string } }
>("opportunity/get-list", async (params, { rejectWithValue }) => {
  const response = await getOpportunitiesFns(params);

  if (response.success) {
    return response;
  }

  return rejectWithValue({
    message: response.message,
  });
});


// GET SINGLE OPPORTUNITY THUNK

export const getOpportunityByIdThunk = createAsyncThunk<
  RoleItem,
  string,
  { rejectValue: { message: string } }
>("opportunity/get-by-id", async (rowId, { rejectWithValue }) => {
  const response = await getOpportunityByIdFns(rowId);

  if (response.success) {
    return response.data;
  }

  return rejectWithValue({
    message: response.message,
  });
}); 

// UPDATE OPPORTUNITY THUNK

export const updateOpportunityThunk = createAsyncThunk<
  any,
  { rowId: string; data: Partial<OpportunityPayload> },
  { rejectValue: { message: string } }
>("opportunity/update", async ({ rowId, data }, { rejectWithValue }) => {
  const response = await updateOpportunityFns(rowId, data);

  if (response.success) {
    return response;
  }

  return rejectWithValue({
    message: response.message,
  });
});

// DELETE OPPORTUNITY THUNK

export const deleteOpportunityThunk = createAsyncThunk<
  any,
  string,
  { rejectValue: { message: string } }
>("opportunity/delete", async (rowId, { rejectWithValue }) => {
  const response = await deleteOpportunityFns(rowId);

  if (response.success) {
    return { ...response, rowId };
  }

  return rejectWithValue({
    message: response.message,
  });
});
// OPPORTUNITY SLICE

const opportunityCrudSlice = createSlice({
  name: "opportunity",
  initialState,

  reducers: {
    setPrev: (state) => {
      if (state.pagination.page > 1) {
        state.pagination.page -= 1;
      }
    },

    setNext: (state) => {
      if (state.pagination.page < state.pagination.totalPages) {
        state.pagination.page += 1;
      }
    },

    setLimit: (state, action) => {
      state.pagination.limit = action.payload;
      state.pagination.page = 1;
    },
  },

  extraReducers: (builder) => {
    builder

      // CREATE

      .addCase(createOpportunityThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      .addCase(createOpportunityThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = null;

        state.opportunities.unshift(action.payload.data);
        state.pagination.totalItems += 1;

        state.pagination.totalPages = Math.ceil(
          state.pagination.totalItems / state.pagination.limit,
        );
      })

      .addCase(createOpportunityThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError =
          action.payload?.message ||
          action.error.message ||
          "Something went wrong";
      })

      // GET

      .addCase(getOpportunitiesThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      .addCase(getOpportunitiesThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = null;

        state.opportunities = action.payload.data;
        state.pagination = action.payload.pagination;
      })

      .addCase(getOpportunitiesThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError =
          action.payload?.message ||
          action.error.message ||
          "Something went wrong";
      })

      // GET SINGLE OPPORTUNITY

.addCase(getOpportunityByIdThunk.pending, (state) => {
  state.isLoading = true;
  state.isError = null;
  state.selectedOpportunity = null;
})

.addCase(getOpportunityByIdThunk.fulfilled, (state, action) => {
  state.isLoading = false;
  state.isError = null;
  state.selectedOpportunity = action.payload;
})

.addCase(getOpportunityByIdThunk.rejected, (state, action) => {
  state.isLoading = false;
  state.isError =
    action.payload?.message ||
    action.error.message ||
    "Failed to fetch opportunity";

  state.selectedOpportunity = null;
})

      // UPDATE

      .addCase(updateOpportunityThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      .addCase(updateOpportunityThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = null;

        const index = state.opportunities.findIndex(
          (item) => item.$id === action.payload.data.$id,
        );

        if (index !== -1) {
          state.opportunities[index] = action.payload.data;
        }
      })

      .addCase(updateOpportunityThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError =
          action.payload?.message || "Failed to update opportunity";
      })

      // DELETE

      .addCase(deleteOpportunityThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      .addCase(deleteOpportunityThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = null;

        state.opportunities = state.opportunities.filter(
          (item) => item.$id !== action.payload.rowId,
        );

        state.pagination.totalItems -= 1;

        state.pagination.totalPages = Math.ceil(
          state.pagination.totalItems / state.pagination.limit,
        );
      })

      .addCase(deleteOpportunityThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError =
          action.payload?.message || "Failed to delete opportunity";
      })


      // GET OPPORTUNITY STATISTICS

.addCase(getOpportunityStatsThunk.pending, (state) => {
  state.isStatsLoading = true;
  state.statsError = null;
})

.addCase(getOpportunityStatsThunk.fulfilled, (state, action) => {
  state.isStatsLoading = false;
  state.statsError = null;
  state.stats = action.payload;
})

.addCase(getOpportunityStatsThunk.rejected, (state, action) => {
  state.isStatsLoading = false;
  state.statsError =
    action.payload?.message || "Failed to fetch opportunity statistics";
})
  },
});

export const { setPrev, setNext, setLimit } = opportunityCrudSlice.actions;

export default opportunityCrudSlice.reducer;
