import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  deleteUserFns,
  getAdminUsersfns,
  updateUserRoleFns,
  updateUserStatusFns,
} from "../../services/helper/api-functions/userManagement.function";
import type {
  AdminUser,
  UserManagementState,
} from "../../types/interface/userManagement.interface";

// INITIAL STATE
const initialState: UserManagementState = {
  isLoading: false,
  isError: null,
  adminUsers: [],
  pagination: {
    totalItems: 0,
    totalPages: 0,
    page: 1,
    limit: 10,
  },
};

// export const getAdminUsersThunk = createAsyncThunk(
//   "userManagement/getAdminUsers",
//   async (
//     params: { page: number; limit: number },
//     { rejectWithValue },
//   ) => {
//     const response = await getAdminUsersfns(params);

//     if (response.success) {
//       return response;
//     } else {
//       return rejectWithValue(response.message);
//     }
//   },
// );

export const getAdminUsersThunk = createAsyncThunk<
  {
    success: true;
    message: string;
    data: AdminUser[];
    pagination: {
      totalItems: number;
      totalPages: number;
      page: number;
      limit: number;
  
    };
  },
  { page: number; limit: number,search?: string; },
  { rejectValue: string }
>("userManagement/getAdminUsers", async (params, { rejectWithValue }) => {
  const response = await getAdminUsersfns(params);

  if (response.success) {
    return response;
  } else {
    return rejectWithValue(response.message || "Failed to fetch users");
  }
});



export const updateUserRoleThunk = createAsyncThunk<
  {
    success: true;
    message: string;
  },
  {
    userId: string;
    role: string;
  },
  {
    rejectValue: string;
  }
>("userManagement/updateUserRole", async (params, { rejectWithValue }) => {
  const response = await updateUserRoleFns(params);

  if (response.success) {
    return response;
  } else {
    return rejectWithValue(response.message);
  }
});



export const updateUserStatusThunk = createAsyncThunk<
  {
    success: true;
    message: string;
  },
  {
    userId: string;
    status: boolean;
  },
  {
    rejectValue: string;
  }
>("userManagement/updateUserStatus", async (params, { rejectWithValue }) => {
  const response = await updateUserStatusFns(params);

  if (response.success) {
    return response;
  } else {
    return rejectWithValue(response.message);
  }
});

//  DELETE USER THUNK

export const deleteUserThunk = createAsyncThunk<
  {
    success: true;
    message: string;
  },
  string,
  {
    rejectValue: string;
  }
>("userManagement/deleteUser", async (userId, { rejectWithValue }) => {
  const response = await deleteUserFns(userId);

  if (response.success) {
    return response;
  } else {
    return rejectWithValue(response.message);
  }
});

// USER MANAGEMENT SLICE
const userManagementSlice = createSlice({
  name: "userManagement",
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
      .addCase(getAdminUsersThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      // FULFILLED
      .addCase(getAdminUsersThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.adminUsers = action.payload.data;
        state.pagination = action.payload.pagination;
      })

      // REJECTED
      .addCase(getAdminUsersThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload as string;
      })
      .addCase(updateUserRoleThunk.fulfilled, (state, action) => {
        const { userId, role } = action.meta.arg;

        state.adminUsers = state.adminUsers.map((user) =>
          user.$id === userId ? { ...user, role: role } : user,
        );
      })

      // ========  UPDATE STATUS ========
      .addCase(updateUserStatusThunk.fulfilled, (state, action) => {
        const { userId, status } = action.meta.arg;

        state.adminUsers = state.adminUsers.map((user) =>
          user.$id === userId ? { ...user, status: status } : user,
        );
      })

      // ========  DELETE USER ========
      .addCase(deleteUserThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })
      .addCase(deleteUserThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        const userId = action.meta.arg;
        state.isError = null;
        state.adminUsers = state.adminUsers.filter(
          (user) => user.$id !== userId,
        );
        state.pagination.totalItems -= 1;
        state.pagination.totalPages = Math.ceil(
          state.pagination.totalItems / state.pagination.limit,
        );
      })
      .addCase(deleteUserThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload as string;
      });
  },
});

export const { setLimit, setNext, setPrev,setFirstPage } = userManagementSlice.actions;

export default userManagementSlice.reducer;
