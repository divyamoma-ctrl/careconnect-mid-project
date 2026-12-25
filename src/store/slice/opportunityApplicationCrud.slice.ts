
import { createAsyncThunk, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { OpportunityApplication, OpportunityApplicationPayload } from "../../types/interface/opportunityApplication.interface";
import { createOpportunityApplicationFns, deleteOpportunityApplicationFns, getOpportunityApplicationsFns, updateOpportunityApplicationStatusFns } from "../../services/helper/api-functions/opportunityApplicationCrud.function";
import { getAllAdminUsersFns } from "../../services/helper/api-functions/userManagement.function";
import { createNotificationFns } from "../../services/helper/api-functions/notification.function";




// INITIAL STATE

interface OpportunityApplicationState {
  applications: OpportunityApplication[];
  isLoading: boolean;
  isError: boolean;
  error: string | null;
  page: number;
  limit: number;
  total: number;
}

const initialState: OpportunityApplicationState = {
  applications: [],
  isLoading: false,
  isError: false,
  error: null,
  page: 1,
  limit: 10,
  total: 0,
};


// CREATE APPLICATION THUNK

// export const createOpportunityApplicationThunk = createAsyncThunk(
//   "opportunityApplication/create",
//   async (data: OpportunityApplicationPayload, { rejectWithValue }) => {
//     try {
//       const response = await createOpportunityApplicationFns(data);
//       return response as unknown as OpportunityApplication;
//     } catch (error) {
//       return rejectWithValue(
//         error instanceof Error
//           ? error.message
//           : "Failed to submit application"
//       );
//     }
//   }
// );

// CREATE APPLICATION THUNK

export const createOpportunityApplicationThunk = createAsyncThunk(
  "opportunityApplication/create",
  async (data: OpportunityApplicationPayload, { rejectWithValue }) => {
    try {
      const response = await createOpportunityApplicationFns(data);

      // CREATE NOTIFICATION FOR ADMINS
      try {
        const admins = await getAllAdminUsersFns();

        await Promise.all(
          admins.map((admin) =>
            createNotificationFns({
              userId: admin.$id,
              requestId: response.$id,
              title: "New Opportunity Application",
              message: "A user has submitted a new opportunity application.",
              type: "new_volunteer_application",
              isRead: false,
            })
          )
        );
      } catch (notificationError) {
        console.error(
          "Opportunity application notification error:",
          notificationError
        );
      }

      return response as unknown as OpportunityApplication;

    } catch (error) {
      return rejectWithValue(
        error instanceof Error
          ? error.message
          : "Failed to submit application"
      );
    }
  }
);

// GET APPLICATIONS THUNK

export const getOpportunityApplicationsThunk = createAsyncThunk(
  "opportunityApplication/get",
  async (
    { page, limit }: { page: number; limit: number },
    { rejectWithValue }
  ) => {
    try {
      const response = await getOpportunityApplicationsFns(page, limit);

      return {
        rows: response.rows as unknown as OpportunityApplication[],
        total: response.total,
      };
    } catch (error) {
      return rejectWithValue(
        error instanceof Error
          ? error.message
          : "Failed to fetch applications"
      );
    }
  }
);


// UPDATE APPLICATION STATUS THUNK

export const updateOpportunityApplicationStatusThunk = createAsyncThunk(
  "opportunityApplication/updateStatus",
  async (
    {
      rowId,
      status,
    }: {
      rowId: string;
      status: "pending" | "reviewed" | "accepted" | "rejected";
    },
    { rejectWithValue }
  ) => {
    try {
      const response = await updateOpportunityApplicationStatusFns(
        rowId,
        status
      );

      return response as unknown as OpportunityApplication;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error
          ? error.message
          : "Failed to update application status"
      );
    }
  }
);


// DELETE APPLICATION THUNK

export const deleteOpportunityApplicationThunk = createAsyncThunk(
  "opportunityApplication/delete",
  async (rowId: string, { rejectWithValue }) => {
    try {
      await deleteOpportunityApplicationFns(rowId);
      return rowId;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error
          ? error.message
          : "Failed to delete application"
      );
    }
  }
);


// REDUX SLICE

const opportunityApplicationCrudSlice = createSlice({
  name: "opportunityApplication",
  initialState,

  reducers: {
    setPrev: (state) => {
      if (state.page > 1) {
        state.page -= 1;
      }
    },

    setNext: (state) => {
      if (state.page * state.limit < state.total) {
        state.page += 1;
      }
    },

    setLimit: (state, action: PayloadAction<number>) => {
      state.limit = action.payload;
      state.page = 1;
    },
  },

  extraReducers: (builder) => {

    // CREATE APPLICATION

    builder
      .addCase(createOpportunityApplicationThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.error = null;
      })

      .addCase(
        createOpportunityApplicationThunk.fulfilled,
        (state, action) => {
          state.isLoading = false;
          state.applications.unshift(action.payload);
          state.total += 1;
        }
      )

      .addCase(
        createOpportunityApplicationThunk.rejected,
        (state, action) => {
          state.isLoading = false;
          state.isError = true;
          state.error = action.payload as string;
        }
      );


    // GET APPLICATIONS

    builder
      .addCase(getOpportunityApplicationsThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = false;
        state.error = null;
      })

      .addCase(
        getOpportunityApplicationsThunk.fulfilled,
        (state, action) => {
          state.isLoading = false;
          state.applications = action.payload.rows;
          state.total = action.payload.total;
        }
      )

      .addCase(
        getOpportunityApplicationsThunk.rejected,
        (state, action) => {
          state.isLoading = false;
          state.isError = true;
          state.error = action.payload as string;
        }
      );


    // UPDATE APPLICATION STATUS

    builder
      .addCase(
        updateOpportunityApplicationStatusThunk.fulfilled,
        (state, action) => {
          const index = state.applications.findIndex(
            (item) => item.$id === action.payload.$id
          );

          if (index !== -1) {
            state.applications[index] = action.payload;
          }
        }
      );


    // DELETE APPLICATION

    builder
      .addCase(
        deleteOpportunityApplicationThunk.fulfilled,
        (state, action) => {
          state.applications = state.applications.filter(
            (item) => item.$id !== action.payload
          );

          state.total -= 1;
        }
      );
  },
});


// EXPORT ACTIONS

export const { setPrev, setNext, setLimit } =
  opportunityApplicationCrudSlice.actions;

export default opportunityApplicationCrudSlice.reducer;