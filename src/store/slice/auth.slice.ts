// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// import type { AuthState } from "../../types/interface/auth.interface";
// import type { SignupPayload } from "../../types/interface/signup.interface";
// import type { LoginPayload } from "../../types/interface/login.interface";

// import {
//   loginUserFns,
//   logoutUserFns,
//   registerUserFns,
// } from "../../services/helper/api-functions/auth.function";
// import { account, tabledb } from "../../lib/AppwriteClient";

// import { toPlainUser } from "../../services/helper/api-functions/auth.function";

// // ================= INITIAL STATE =================

// const initialState: AuthState = {
//   authDialog: false,
//   authMode: "LOGIN",
//   isLoading: false,
//   isAuthChecking: true,
//   isError: null,
//   isAuthenticate: false,
//   role: null,
//   user: null,
// };

// // ================= REGISTER THUNK =================

// export const registerUserThunk = createAsyncThunk(
//   "auth/register",
//   async (payload: SignupPayload, { rejectWithValue }) => {
//     try {
//       console.log("========== REGISTER THUNK STARTED ==========");
//       console.log("Register Payload:", {
//         name: payload.name,
//         email: payload.email,
//         phone: payload.phone,
//       });

//       const response = await registerUserFns(payload);

//       console.log("Register API Response:", response);

//       if (response.success) {
//         console.log("Registration Successful!");
//         return response;
//       }

//       console.error("Registration Failed:", response.message);

//       return rejectWithValue(response.message);
//     } catch (error) {
//       console.error("Register Thunk Error:", error);

//       return rejectWithValue(
//         error instanceof Error ? error.message : "Registration Failed",
//       );
//     }
//   },
// );

// // ================= LOGIN THUNK =================

// // export const loginUserThunk = createAsyncThunk(
// //   "auth/login",
// //   async (payload: LoginPayload, { rejectWithValue }) => {
// //     try {
// //       console.log("========== LOGIN THUNK STARTED ==========");
// //       console.log("Login Email:", payload.email);

// //       const response = await loginUserFns(payload);

// //       console.log("Login API Response:", response);

// //       if (response.success) {
// //         console.log("Login Successful!");
// //         console.log("Authenticated User:", response.data);

// //         return response;
// //       }

// //       console.error("Login Failed:", response.message);

// //       return rejectWithValue(response.message);

// //     } catch (error) {
// //       console.error("Login Thunk Error:", error);

// //       return rejectWithValue(
// //         error instanceof Error ? error.message : "Login Failed"
// //       );
// //     }
// //   }
// // );

// export const loginUserThunk = createAsyncThunk(
//   "auth/login",
//   async (payload: LoginPayload, { rejectWithValue }) => {
//     try {
//       console.log("========== LOGIN THUNK STARTED ==========");
//       console.log("Login Email:", payload.email);

//       const response = await loginUserFns(payload);

//       console.log("Login API Response:", response);

//       if (response.success && response.data) {
//         console.log("Login Successful!");
//         console.log("Authenticated User:", response.data);

//         return response;
//       }

//       console.error("Login Failed:", response.message);

//       return rejectWithValue(response.message || "Login Failed");
//     } catch (error) {
//       console.error("Login Thunk Error:", error);

//       return rejectWithValue(
//         error instanceof Error ? error.message : "Login Failed",
//       );
//     }
//   },
// );

// // =========== LOGOUT THUNK =========

// export const logoutUserThunk = createAsyncThunk(
//   "auth/logout",
//   async (_, { rejectWithValue }) => {
//     try {
//       const response = await logoutUserFns();

//       if (response.success) {
//         return response;
//       }

//       return rejectWithValue(response.message);
//     } catch (error: any) {
//       return rejectWithValue(error.message || "Logout Failed");
//     }
//   },
// );

// // Every time the application reloads, isAuthenticate becomes false.

// // Even if an Appwrite session exists, Redux doesn't automatically know about it.

// // We need to restore authentication.

// // export const checkAuthThunk = createAsyncThunk(
// //   "auth/checkAuth",
// //   async (_, { rejectWithValue }) => {
// //     try {
// //       // Get currently logged-in Appwrite user
// //       const authUser = await account.get();

// //       // Get user profile from TableDB
// //       const userProfile = await tabledb.getRow({
// //         databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
// //         tableId: import.meta.env.VITE_APPWRITE_USER_TABLE_ID,
// //         rowId: authUser.$id,
// //       });
// //       // Create a new plain JavaScript object
// //       const userData = {
// //         $id: userProfile.$id,
// //         name: userProfile.name,
// //         email: userProfile.email,
// //         phone: userProfile.phone,
// //         password: userProfile.password,
// //         role: userProfile.role,
// //       };

// //       return userData;

// //     } catch (error: any) {
// //       return rejectWithValue(error?.message || "Authentication Failed");
// //     }
// //   },
// // );

// export const checkAuthThunk = createAsyncThunk(
//   "auth/checkAuth",
//   async (_, { rejectWithValue }) => {
//     try {
//       const authUser = await account.get();

//       const userProfile = await tabledb.getRow({
//         databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
//         tableId: import.meta.env.VITE_APPWRITE_USER_TABLE_ID,
//         rowId: authUser.$id,
//       });

//       return toPlainUser(userProfile);
//     } catch (error: any) {
//       return rejectWithValue(error?.message || "Authentication Failed");
//     }
//   },
// );

// // ================= AUTH SLICE =================

// const authSlice = createSlice({
//   name: "auth",
//   initialState,

//   reducers: {
//     // OPEN AUTH DIALOG
//     handleOpenAuthDialog: (state) => {
//       console.log("Opening Auth Dialog");
//       state.authDialog = true;
//     },

//     // CLOSE AUTH DIALOG
//     handleCloseAuthDialog: (state) => {
//       console.log("Closing Auth Dialog");
//       state.authDialog = false;
//     },

//     // CHANGE AUTH MODE
//     handleAuthModeChange: (state, action) => {
//       console.log("Changing Auth Mode:", action.payload);
//       state.authMode = action.payload;
//     },
//   },

//   extraReducers: (builder) => {
//     builder

//       // ================ REGISTER =================

//       .addCase(registerUserThunk.pending, (state) => {
//         console.log("Register Pending: API Request Started");

//         state.isLoading = true;
//         state.isError = null;
//       })

//       .addCase(registerUserThunk.fulfilled, (state, action) => {
//         console.log("Register Fulfilled:", action.payload);

//         state.isLoading = false;
//         state.isError = null;
//         state.authMode = "LOGIN";

//         console.log("Register State Updated:", state);
//       })

//       .addCase(registerUserThunk.rejected, (state, action) => {
//         console.error("Register Rejected:", action.payload);

//         state.isLoading = false;
//         state.isError = action.payload as string;
//       })

//       // ================= LOGIN =================

//       .addCase(loginUserThunk.pending, (state) => {
//         console.log("Login Pending: API Request Started");

//         state.isLoading = true;
//         state.isError = null;
//       })
//       .addCase(loginUserThunk.fulfilled, (state, action) => {
//         console.log("Login Fulfilled:", action.payload);

//         state.isLoading = false;
//         state.isError = null;
//         state.isAuthChecking = false; // Added
//         state.isAuthenticate = true;

//         state.user = action.payload.data;
//         state.role = action.payload.data.role;

//         state.authDialog = false;
//       })

//       .addCase(loginUserThunk.rejected, (state, action) => {
//         console.error("Login Rejected:", action.payload);

//         state.isLoading = false;
//         state.isError = action.payload as string;
//       })

//       // ========= LOGOUT ==========
//       .addCase(logoutUserThunk.pending, (state) => {
//         state.isLoading = true;
//         state.isError = null;
//       })

//       .addCase(logoutUserThunk.fulfilled, (state, action) => {
//         console.log("Logout function fulfilled", action);

//         state.isLoading = false;
//         state.isError = null;
//         state.isAuthenticate = false;
//         state.user = null;
//         state.role = null;
//       })

//       // .addCase(logoutUserThunk.rejected, (state, action) => {
//       //   console.log("Logout function rejected", action);

//       //   state.isLoading = false;
//       //   state.isError = action.payload as string;
//       // })

//       .addCase(logoutUserThunk.rejected, (state) => {
//   state.isLoading = false;

//   // Clear local authentication state
//   state.isAuthenticate = false;
//   state.user = null;
//   state.role = null;

//   state.isError = null;
// })
//   //====  Redux can restore the authenticated user after a browser refresh. ===

//   .addCase(checkAuthThunk.pending, (state) => {
//   state.isAuthChecking = true;
// })

// .addCase(checkAuthThunk.fulfilled, (state, action) => {
//   state.isAuthChecking = false;
//   state.isAuthenticate = true;
//   state.user = action.payload;
//   state.role = action.payload.role;
// })

// .addCase(checkAuthThunk.rejected, (state) => {
//   state.isAuthChecking = false;
//   state.isAuthenticate = false;
//   state.user = null;
//   state.role = null;
// })
//   },
// });

// // ================= EXPORT ACTIONS =================

// export const {
//   handleOpenAuthDialog,
//   handleCloseAuthDialog,
//   handleAuthModeChange,
// } = authSlice.actions;

// export default authSlice.reducer;

// // // We need to do this ---// Create a new plain JavaScript object
// //       const userData = {
// //         $id: userProfile.$id,
// //         name: userProfile.name,
// //         email: userProfile.email,
// //         phone: userProfile.phone,
// //         password: userProfile.password,
// //         role: userProfile.role,
// //       };

// //       return userData;--------------------As -----------Error was like----
// //    AuthChecker.tsx:14 A non-serializable value was detected in an action, in the path: `payload.toString`. Value: () => JSONbig.stringify(data)
// // Take a look at the logic that dispatched this action:  {type: 'auth/checkAuth/fulfilled', payload: {…}, meta: {…}}meta: {arg: undefined, requestId: 'yXbvmJmm0D3r7tCmQ60OY', requestStatus: 'fulfilled'}payload: {name: 'Super Admin', email: 'admin@gmail.com', password: 'Admin@123', role: 'admin', phone: '9883232741', …}type: "auth/checkAuth/fulfilled"[[Prototype]]: Object
// // (See https://redux.js.org/faq/actions#why-should-type-be-a-string-why-should-my-action-types-be-constants)
// // (To allow non-serializable values see:

import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import type { AuthState } from "../../types/interface/auth.interface";
import type { SignupPayload } from "../../types/interface/signup.interface";
import type { LoginPayload } from "../../types/interface/login.interface";

import {
  loginUserFns,
  logoutUserFns,
  registerUserFns,
  toPlainUser,
} from "../../services/helper/api-functions/auth.function";

import { account, tabledb } from "../../lib/AppwriteClient";

// ================= INITIAL STATE =================

const initialState: AuthState = {
  authDialog: false,
  authMode: "LOGIN",
  isLoading: false,
  isAuthChecking: true,
  isError: null,
  isAuthenticate: false,
  role: null,
  user: null,
};

// ================= REGISTER THUNK =================

export const registerUserThunk = createAsyncThunk(
  "auth/register",
  async (payload: SignupPayload, { rejectWithValue }) => {
    try {
      const response = await registerUserFns(payload);

      if (response.success) {
        return response;
      }

      return rejectWithValue(response.message || "Registration Failed");
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Registration Failed",
      );
    }
  },
);

// ================= LOGIN THUNK =================

export const loginUserThunk = createAsyncThunk(
  "auth/login",
  async (payload: LoginPayload, { rejectWithValue }) => {
    try {
      const response = await loginUserFns(payload);

      if (response.success && response.data) {
        return response;
      }

      return rejectWithValue(response.message || "Login Failed");
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Login Failed",
      );
    }
  },
);

// ================= LOGOUT THUNK =================

export const logoutUserThunk = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      const response = await logoutUserFns();

      if (response.success) {
        return response;
      }

      return rejectWithValue(response.message || "Logout Failed");
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Logout Failed",
      );
    }
  },
);

// ================= CHECK AUTH THUNK =================

export const checkAuthThunk = createAsyncThunk(
  "auth/checkAuth",
  async (_, { rejectWithValue }) => {
    try {
      // 1. Check authenticated user
      const authUser = await account.get();

      // 2. Fetch user profile
      const userProfile = await tabledb.getRow({
        databaseId: import.meta.env.VITE_APPWRITE_TABLEDB_ID,
        tableId: import.meta.env.VITE_APPWRITE_USER_TABLE_ID,
        rowId: authUser.$id,
      });

      // 3. Check account status
      if (userProfile.status === false) {
        await account.deleteSession({
          sessionId: "current",
        });

        return rejectWithValue(
          "Your account has been suspended by the administrator.",
        );
      }

      // 4. Return user profile
      return toPlainUser(userProfile);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "";

      // No active session: normal guest state
      if (
        errorMessage.includes("missing scopes") ||
        errorMessage.includes("guests") ||
        errorMessage.includes("401")
      ) {
        return rejectWithValue("No active session");
      }

      return rejectWithValue(errorMessage || "Authentication Failed");
    }
  },
);

// ================= AUTH SLICE =================

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    // OPEN AUTH DIALOG
    handleOpenAuthDialog: (state) => {
      state.authDialog = true;
    },

    // CLOSE AUTH DIALOG
    handleCloseAuthDialog: (state) => {
      state.authDialog = false;
    },

    // CHANGE AUTH MODE
    handleAuthModeChange: (state, action) => {
      state.authMode = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder

      // ================ REGISTER =================

      .addCase(registerUserThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      .addCase(registerUserThunk.fulfilled, (state) => {
        state.isLoading = false;
        state.isError = null;
        state.authMode = "LOGIN";
      })

      .addCase(registerUserThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload as string;
      })

      // ================= LOGIN =================

      .addCase(loginUserThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      .addCase(loginUserThunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isError = null;
        state.isAuthChecking = false;
        state.isAuthenticate = true;

        state.user = action.payload.data;
        state.role = action.payload.data.role;

        state.authDialog = false;
      })

      .addCase(loginUserThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload as string;
      })

      // ================= LOGOUT =================

      .addCase(logoutUserThunk.pending, (state) => {
        state.isLoading = true;
        state.isError = null;
      })

      .addCase(logoutUserThunk.fulfilled, (state) => {
        state.isLoading = false;
        state.isError = null;
        state.isAuthChecking = false;
        state.isAuthenticate = false;
        state.user = null;
        state.role = null;
      })

      .addCase(logoutUserThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = action.payload as string;
      })

      // ================= CHECK AUTH =================

      .addCase(checkAuthThunk.pending, (state) => {
        state.isAuthChecking = true;
        state.isError = null;
      })

      .addCase(checkAuthThunk.fulfilled, (state, action) => {
        state.isAuthChecking = false;
        state.isAuthenticate = true;

        state.user = action.payload;
        state.role = action.payload.role;
      })

      .addCase(checkAuthThunk.rejected, (state, action) => {
        state.isAuthChecking = false;
        state.isAuthenticate = false;
        state.user = null;
        state.role = null;

        if (action.payload === "No active session") {
          state.isError = null;
        } else {
          state.isError = action.payload as string;
        }
      });
  },
});

// ================= EXPORT ACTIONS =================

export const {
  handleOpenAuthDialog,
  handleCloseAuthDialog,
  handleAuthModeChange,
} = authSlice.actions;

export default authSlice.reducer;
